import { NextRequest, NextResponse } from 'next/server';
import { getCollection, Collections, type ActivityLogDocument } from '@/lib/mongodb';
import { getCurrentUser, hasMinimumRole } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const action = searchParams.get('action') || '';
    const userId = searchParams.get('userId') || '';

    const activityCollection = await getCollection<ActivityLogDocument>(Collections.ACTIVITY_LOGS);

    const query: Record<string, unknown> = {};

    // Non-admins can only see their own activity
    if (!hasMinimumRole(currentUser.role, 'admin')) {
      query.userId = currentUser._id?.toString();
    } else if (userId) {
      query.userId = userId;
    }

    if (action) {
      query.action = { $regex: action, $options: 'i' };
    }

    const total = await activityCollection.countDocuments(query);
    const activities = await activityCollection
      .find(query)
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    return NextResponse.json({
      activities,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get activity error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
