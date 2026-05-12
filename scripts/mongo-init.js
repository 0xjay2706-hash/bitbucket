// MongoDB Initialization Script for Pratah DevOps Platform
// This script runs when the MongoDB container is first created

print('Starting Pratah database initialization...');

// Switch to pratah database
db = db.getSiblingDB('pratah');

// Create collections with validation schemas
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'name', 'role', 'createdAt'],
      properties: {
        email: {
          bsonType: 'string',
          description: 'User email address - required'
        },
        name: {
          bsonType: 'string',
          description: 'User full name - required'
        },
        password: {
          bsonType: 'string',
          description: 'Hashed password'
        },
        role: {
          enum: ['admin', 'manager', 'developer', 'viewer'],
          description: 'User role - required'
        },
        status: {
          enum: ['active', 'inactive', 'pending'],
          description: 'User status'
        },
        avatar: {
          bsonType: 'string',
          description: 'Avatar URL'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp - required'
        },
        updatedAt: {
          bsonType: 'date',
          description: 'Last update timestamp'
        }
      }
    }
  }
});

db.createCollection('workspaces', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'slug', 'createdAt'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'Workspace name - required'
        },
        slug: {
          bsonType: 'string',
          description: 'URL-friendly slug - required'
        },
        description: {
          bsonType: 'string',
          description: 'Workspace description'
        },
        bitbucketWorkspace: {
          bsonType: 'string',
          description: 'BitBucket workspace ID'
        },
        repositories: {
          bsonType: 'array',
          description: 'Array of repository slugs'
        },
        members: {
          bsonType: 'array',
          description: 'Array of user IDs with roles'
        },
        settings: {
          bsonType: 'object',
          description: 'Workspace settings'
        },
        status: {
          enum: ['active', 'inactive', 'syncing'],
          description: 'Workspace status'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp - required'
        },
        updatedAt: {
          bsonType: 'date',
          description: 'Last update timestamp'
        }
      }
    }
  }
});

db.createCollection('pullRequests', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['title', 'workspaceId', 'repository', 'prNumber', 'status'],
      properties: {
        title: {
          bsonType: 'string',
          description: 'PR title - required'
        },
        description: {
          bsonType: 'string',
          description: 'PR description'
        },
        workspaceId: {
          bsonType: 'objectId',
          description: 'Reference to workspace - required'
        },
        repository: {
          bsonType: 'string',
          description: 'Repository slug - required'
        },
        prNumber: {
          bsonType: 'int',
          description: 'PR number from BitBucket - required'
        },
        bitbucketId: {
          bsonType: 'string',
          description: 'BitBucket PR ID'
        },
        status: {
          enum: ['open', 'merged', 'declined', 'superseded'],
          description: 'PR status - required'
        },
        author: {
          bsonType: 'object',
          description: 'PR author details'
        },
        reviewers: {
          bsonType: 'array',
          description: 'Array of reviewer objects'
        },
        sourceBranch: {
          bsonType: 'string',
          description: 'Source branch name'
        },
        targetBranch: {
          bsonType: 'string',
          description: 'Target branch name'
        },
        approvals: {
          bsonType: 'int',
          description: 'Number of approvals'
        },
        comments: {
          bsonType: 'int',
          description: 'Number of comments'
        },
        additions: {
          bsonType: 'int',
          description: 'Lines added'
        },
        deletions: {
          bsonType: 'int',
          description: 'Lines deleted'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp'
        },
        updatedAt: {
          bsonType: 'date',
          description: 'Last update timestamp'
        },
        mergedAt: {
          bsonType: 'date',
          description: 'Merge timestamp'
        }
      }
    }
  }
});

db.createCollection('activityLogs', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['action', 'userId', 'timestamp'],
      properties: {
        action: {
          bsonType: 'string',
          description: 'Action performed - required'
        },
        userId: {
          bsonType: 'objectId',
          description: 'User who performed action - required'
        },
        workspaceId: {
          bsonType: 'objectId',
          description: 'Related workspace'
        },
        pullRequestId: {
          bsonType: 'objectId',
          description: 'Related pull request'
        },
        details: {
          bsonType: 'object',
          description: 'Additional action details'
        },
        ipAddress: {
          bsonType: 'string',
          description: 'IP address of user'
        },
        userAgent: {
          bsonType: 'string',
          description: 'User agent string'
        },
        timestamp: {
          bsonType: 'date',
          description: 'Action timestamp - required'
        }
      }
    }
  }
});

db.createCollection('sessions', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'token', 'expiresAt'],
      properties: {
        userId: {
          bsonType: 'objectId',
          description: 'User ID - required'
        },
        token: {
          bsonType: 'string',
          description: 'Session token - required'
        },
        expiresAt: {
          bsonType: 'date',
          description: 'Expiration timestamp - required'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp'
        }
      }
    }
  }
});

// Create indexes for better query performance
print('Creating indexes...');

// Users indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });
db.users.createIndex({ status: 1 });
db.users.createIndex({ createdAt: -1 });

// Workspaces indexes
db.workspaces.createIndex({ slug: 1 }, { unique: true });
db.workspaces.createIndex({ 'members.userId': 1 });
db.workspaces.createIndex({ status: 1 });
db.workspaces.createIndex({ createdAt: -1 });

// Pull Requests indexes
db.pullRequests.createIndex({ workspaceId: 1, prNumber: 1 }, { unique: true });
db.pullRequests.createIndex({ status: 1 });
db.pullRequests.createIndex({ 'author.id': 1 });
db.pullRequests.createIndex({ repository: 1 });
db.pullRequests.createIndex({ createdAt: -1 });
db.pullRequests.createIndex({ updatedAt: -1 });

// Activity Logs indexes
db.activityLogs.createIndex({ userId: 1 });
db.activityLogs.createIndex({ workspaceId: 1 });
db.activityLogs.createIndex({ action: 1 });
db.activityLogs.createIndex({ timestamp: -1 });
// TTL index to auto-delete logs older than 90 days
db.activityLogs.createIndex({ timestamp: 1 }, { expireAfterSeconds: 7776000 });

// Sessions indexes
db.sessions.createIndex({ token: 1 }, { unique: true });
db.sessions.createIndex({ userId: 1 });
// TTL index to auto-delete expired sessions
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Insert default admin user (password: admin123)
print('Creating default admin user...');
db.users.insertOne({
  email: 'admin@pratah.io',
  name: 'System Administrator',
  // bcrypt hash of 'admin123'
  password: '$2a$10$rQnM1F.7rLl5tNQdC5C5z.4j8XmKQ4qB6XL8GK1dF5XMFx3h5B9Hy',
  role: 'admin',
  status: 'active',
  avatar: null,
  createdAt: new Date(),
  updatedAt: new Date()
});

// Insert sample workspace
print('Creating sample workspace...');
db.workspaces.insertOne({
  name: 'Demo Workspace',
  slug: 'demo-workspace',
  description: 'Sample workspace for demonstration purposes',
  bitbucketWorkspace: null,
  repositories: [],
  members: [],
  settings: {
    autoSync: false,
    notifications: true,
    defaultReviewers: []
  },
  status: 'active',
  createdAt: new Date(),
  updatedAt: new Date()
});

print('Pratah database initialization completed successfully!');
