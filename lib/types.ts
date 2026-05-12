// Pratah DevOps Platform - Type Definitions

export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'developer' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  avatar?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Workspace {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  bitbucketWorkspace?: string | null;
  repositories: string[];
  members: WorkspaceMember[];
  settings: WorkspaceSettings;
  status: 'active' | 'inactive' | 'syncing';
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  userId: string;
  role: 'owner' | 'admin' | 'member';
  addedAt: Date;
}

export interface WorkspaceSettings {
  autoSync: boolean;
  notifications: boolean;
  defaultReviewers: string[];
}

export interface PullRequest {
  _id: string;
  title: string;
  description?: string;
  workspaceId: string;
  repository: string;
  prNumber: number;
  bitbucketId?: string;
  status: 'open' | 'merged' | 'declined' | 'superseded';
  author: PRAuthor;
  reviewers: PRReviewer[];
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

export interface PRAuthor {
  id: string;
  name: string;
  avatar?: string;
}

export interface PRReviewer {
  id: string;
  name: string;
  avatar?: string;
  status: 'pending' | 'approved' | 'changes_requested';
}

export interface ActivityLog {
  _id: string;
  action: string;
  userId: string;
  workspaceId?: string;
  pullRequestId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalWorkspaces: number;
  totalPRs: number;
  openPRs: number;
  mergedPRsThisMonth: number;
  recentActivity: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// BitBucket Integration types
export interface BitBucketWorkspace {
  uuid: string;
  slug: string;
  name: string;
  links: {
    avatar: { href: string };
    html: { href: string };
  };
}

export interface BitBucketRepository {
  uuid: string;
  slug: string;
  name: string;
  full_name: string;
  description: string;
  is_private: boolean;
  mainbranch?: {
    name: string;
    type: string;
  };
}

export interface BitBucketPullRequest {
  id: number;
  title: string;
  description: string;
  state: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED';
  author: {
    uuid: string;
    display_name: string;
    links: {
      avatar: { href: string };
    };
  };
  source: {
    branch: { name: string };
    commit: { hash: string };
  };
  destination: {
    branch: { name: string };
    commit: { hash: string };
  };
  reviewers: Array<{
    uuid: string;
    display_name: string;
    links: {
      avatar: { href: string };
    };
  }>;
  participants: Array<{
    user: {
      uuid: string;
      display_name: string;
    };
    approved: boolean;
  }>;
  comment_count: number;
  created_on: string;
  updated_on: string;
  merge_commit?: {
    hash: string;
  };
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface CreateUserForm {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'manager' | 'developer' | 'viewer';
  status?: 'active' | 'inactive' | 'pending';
}

export interface CreateWorkspaceForm {
  name: string;
  description?: string;
  bitbucketWorkspace?: string;
}

// Filter types
export interface PRFilters {
  search?: string;
  status?: 'all' | 'open' | 'merged' | 'declined';
  workspaceId?: string;
  repository?: string;
  author?: string;
  dateRange?: {
    from: Date;
    to: Date;
  };
}

export interface UserFilters {
  search?: string;
  role?: string;
  status?: string;
}
