import { NextRequest, NextResponse } from 'next/server';
import { getCollection, Collections, type PullRequestDocument } from '@/lib/mongodb';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const workspaceId = searchParams.get('workspaceId') || '';
    const repository = searchParams.get('repository') || '';
    const author = searchParams.get('author') || '';

    const prCollection = await getCollection<PullRequestDocument>(Collections.PULL_REQUESTS);

    const query: Record<string, unknown> = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (workspaceId) {
      query.workspaceId = workspaceId;
    }

    if (repository) {
      query.repository = repository;
    }

    if (author) {
      query['author.name'] = { $regex: author, $options: 'i' };
    }

    const total = await prCollection.countDocuments(query);
    const pullRequests = await prCollection
      .find(query)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    return NextResponse.json({
      pullRequests,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get pull requests error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
