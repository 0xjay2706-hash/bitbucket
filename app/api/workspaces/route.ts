import { NextRequest, NextResponse } from 'next/server';
import { getCollection, Collections, type WorkspaceDocument } from '@/lib/mongodb';
import { getCurrentUser, hasMinimumRole } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';

    const workspacesCollection = await getCollection<WorkspaceDocument>(Collections.WORKSPACES);

    const query: Record<string, unknown> = {};

    // Non-admins can only see workspaces they are members of
    if (!hasMinimumRole(currentUser.role, 'admin')) {
      query['members.userId'] = currentUser._id?.toString();
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) {
      query.status = status;
    }

    const total = await workspacesCollection.countDocuments(query);
    const workspaces = await workspacesCollection
      .find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    return NextResponse.json({
      workspaces,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get workspaces error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!hasMinimumRole(currentUser.role, 'manager')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { name, description, bitbucketWorkspace } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Workspace name is required' },
        { status: 400 }
      );
    }

    const workspacesCollection = await getCollection<WorkspaceDocument>(Collections.WORKSPACES);

    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    // Check for existing slug
    const existingWorkspace = await workspacesCollection.findOne({ slug });

    if (existingWorkspace) {
      return NextResponse.json(
        { error: 'A workspace with this name already exists' },
        { status: 409 }
      );
    }

    const newWorkspace: WorkspaceDocument = {
      name,
      slug,
      description: description || '',
      bitbucketWorkspace: bitbucketWorkspace || null,
      repositories: [],
      members: [
        {
          userId: currentUser._id!.toString(),
          role: 'owner',
          addedAt: new Date(),
        },
      ],
      settings: {
        autoSync: false,
        notifications: true,
        defaultReviewers: [],
      },
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await workspacesCollection.insertOne(newWorkspace as any);

    return NextResponse.json({
      message: 'Workspace created successfully',
      workspace: {
        ...newWorkspace,
        _id: result.insertedId.toString(),
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Create workspace error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
