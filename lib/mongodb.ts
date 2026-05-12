import { MongoClient, Db, Collection } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pratah';

interface MongoClientCache {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: MongoClientCache | undefined;
}

const cached: MongoClientCache = global._mongoClientPromise || {
  client: null,
  promise: null,
};

if (!global._mongoClientPromise) {
  global._mongoClientPromise = cached;
}

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cached.client) {
    return { client: cached.client, db: cached.client.db() };
  }

  if (!cached.promise) {
    const options = {
      maxPoolSize: 10,
      minPoolSize: 5,
      maxIdleTimeMS: 60000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    cached.promise = MongoClient.connect(MONGODB_URI, options);
  }

  cached.client = await cached.promise;
  return { client: cached.client, db: cached.client.db() };
}

export async function getCollection<T extends Document>(
  collectionName: string
): Promise<Collection<T>> {
  const { db } = await connectToDatabase();
  return db.collection<T>(collectionName);
}

// Collection names
export const Collections = {
  USERS: 'users',
  WORKSPACES: 'workspaces',
  PULL_REQUESTS: 'pullRequests',
  ACTIVITY_LOGS: 'activityLogs',
  SESSIONS: 'sessions',
} as const;

// Type definitions for documents
export interface UserDocument {
  _id?: string;
  email: string;
  name: string;
  password?: string;
  role: 'admin' | 'manager' | 'developer' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  avatar?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceDocument {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  bitbucketWorkspace?: string | null;
  repositories: string[];
  members: {
    userId: string;
    role: 'owner' | 'admin' | 'member';
    addedAt: Date;
  }[];
  settings: {
    autoSync: boolean;
    notifications: boolean;
    defaultReviewers: string[];
  };
  status: 'active' | 'inactive' | 'syncing';
  createdAt: Date;
  updatedAt: Date;
}

export interface PullRequestDocument {
  _id?: string;
  title: string;
  description?: string;
  workspaceId: string;
  repository: string;
  prNumber: number;
  bitbucketId?: string;
  status: 'open' | 'merged' | 'declined' | 'superseded';
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  reviewers: {
    id: string;
    name: string;
    avatar?: string;
    status: 'pending' | 'approved' | 'changes_requested';
  }[];
  sourceBranch: string;
  targetBranch: string;
  approvals: number;
  comments: number;
  additions: number;
  deletions: number;
  createdAt: Date;
  updatedAt: Date;
  mergedAt?: Date;
}

export interface ActivityLogDocument {
  _id?: string;
  action: string;
  userId: string;
  workspaceId?: string;
  pullRequestId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

export interface SessionDocument {
  _id?: string;
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
}
