import { NextResponse } from 'next/server';
import { getCollection, Collections } from '@/lib/mongodb';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [usersCollection, workspacesCollection, prCollection, activityCollection] =
      await Promise.all([
        getCollection(Collections.USERS),
        getCollection(Collections.WORKSPACES),
        getCollection(Collections.PULL_REQUESTS),
        getCollection(Collections.ACTIVITY_LOGS),
      ]);

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [
      totalUsers,
      activeUsers,
      totalWorkspaces,
      totalPRs,
      openPRs,
      mergedPRsThisMonth,
      recentActivity,
    ] = await Promise.all([
      usersCollection.countDocuments({}),
      usersCollection.countDocuments({ status: 'active' }),
      workspacesCollection.countDocuments({}),
      prCollection.countDocuments({}),
      prCollection.countDocuments({ status: 'open' }),
      prCollection.countDocuments({
        status: 'merged',
        mergedAt: { $gte: thirtyDaysAgo },
      }),
      activityCollection.countDocuments({
        timestamp: { $gte: sevenDaysAgo },
      }),
    ]);

    // Get PR activity for chart (last 7 days)
    const prActivityPipeline = [
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ];

    const prActivity = await prCollection.aggregate(prActivityPipeline).toArray();

    // Get workspace stats
    const workspaceStats = await workspacesCollection
      .find({})
      .project({ name: 1, status: 1, repositories: 1 })
      .limit(5)
      .toArray();

    return NextResponse.json({
      stats: {
        totalUsers,
        activeUsers,
        totalWorkspaces,
        totalPRs,
        openPRs,
        mergedPRsThisMonth,
        recentActivity,
      },
      prActivity,
      workspaceStats,
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
