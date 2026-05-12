"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { PRFilters } from "@/components/pull-requests/pr-filters"
import { PRTable } from "@/components/pull-requests/pr-table"
import { MergePRDialog } from "@/components/pull-requests/merge-pr-dialog"
import { PRDetailsSheet } from "@/components/pull-requests/pr-details-sheet"

export interface PullRequest {
  id: string
  prNumber: number
  title: string
  repository: string
  author: {
    name: string
    avatar: string
  }
  reviewers: {
    name: string
    avatar: string
    status: "pending" | "approved" | "changes_requested"
  }[]
  sourceBranch: string
  targetBranch: string
  status: "open" | "merged" | "declined"
  updatedAt: string
  createdAt: string
  description?: string
  commits?: number
  comments?: number
}

const mockPullRequests: PullRequest[] = [
  {
    id: "1",
    prNumber: 142,
    title: "Feature/user-authentication-flow",
    repository: "frontend-app",
    author: { name: "Sarah Chen", avatar: "" },
    reviewers: [
      { name: "Mike Johnson", avatar: "", status: "approved" },
      { name: "Emily Davis", avatar: "", status: "pending" },
    ],
    sourceBranch: "feature/user-auth",
    targetBranch: "main",
    status: "open",
    updatedAt: "2 hours ago",
    createdAt: "3 days ago",
    description: "Implement new user authentication flow with improved security measures and better UX.",
    commits: 12,
    comments: 5,
  },
  {
    id: "2",
    prNumber: 141,
    title: "Fix/login-validation-error",
    repository: "api-service",
    author: { name: "Mike Johnson", avatar: "" },
    reviewers: [
      { name: "Sarah Chen", avatar: "", status: "approved" },
    ],
    sourceBranch: "fix/login-validation",
    targetBranch: "develop",
    status: "open",
    updatedAt: "4 hours ago",
    createdAt: "1 day ago",
    description: "Fix validation error on login form when special characters are used.",
    commits: 3,
    comments: 2,
  },
  {
    id: "3",
    prNumber: 140,
    title: "Chore/update-dependencies",
    repository: "shared-utils",
    author: { name: "Alex Kim", avatar: "" },
    reviewers: [
      { name: "Chris Wang", avatar: "", status: "pending" },
    ],
    sourceBranch: "chore/deps-update",
    targetBranch: "main",
    status: "open",
    updatedAt: "1 day ago",
    createdAt: "2 days ago",
    description: "Update all dependencies to their latest versions.",
    commits: 1,
    comments: 0,
  },
  {
    id: "4",
    prNumber: 139,
    title: "Feature/dashboard-analytics",
    repository: "frontend-app",
    author: { name: "Emily Davis", avatar: "" },
    reviewers: [
      { name: "Sarah Chen", avatar: "", status: "approved" },
      { name: "Mike Johnson", avatar: "", status: "approved" },
    ],
    sourceBranch: "feature/analytics",
    targetBranch: "main",
    status: "merged",
    updatedAt: "2 days ago",
    createdAt: "1 week ago",
    description: "Add analytics dashboard with charts and metrics.",
    commits: 24,
    comments: 15,
  },
  {
    id: "5",
    prNumber: 138,
    title: "Feature/notification-system",
    repository: "backend-service",
    author: { name: "Chris Wang", avatar: "" },
    reviewers: [
      { name: "Alex Kim", avatar: "", status: "approved" },
    ],
    sourceBranch: "feature/notifications",
    targetBranch: "main",
    status: "merged",
    updatedAt: "3 days ago",
    createdAt: "2 weeks ago",
    description: "Implement real-time notification system using WebSockets.",
    commits: 18,
    comments: 8,
  },
  {
    id: "6",
    prNumber: 137,
    title: "Fix/memory-leak-issue",
    repository: "api-service",
    author: { name: "Mike Johnson", avatar: "" },
    reviewers: [
      { name: "Emily Davis", avatar: "", status: "changes_requested" },
    ],
    sourceBranch: "fix/memory-leak",
    targetBranch: "main",
    status: "declined",
    updatedAt: "1 week ago",
    createdAt: "2 weeks ago",
    description: "Attempt to fix memory leak in connection pool.",
    commits: 5,
    comments: 12,
  },
]

export default function PullRequestsPage() {
  const [pullRequests, setPullRequests] = useState(mockPullRequests)
  const [selectedPR, setSelectedPR] = useState<PullRequest | null>(null)
  const [mergePR, setMergePR] = useState<PullRequest | null>(null)
  const [filters, setFilters] = useState({
    repository: "all",
    status: "open",
    targetBranch: "all",
    reviewer: "all",
    search: "",
    dateRange: "all",
  })

  const filteredPRs = pullRequests.filter((pr) => {
    if (filters.repository !== "all" && pr.repository !== filters.repository) return false
    if (filters.status !== "all" && pr.status !== filters.status) return false
    if (filters.targetBranch !== "all" && pr.targetBranch !== filters.targetBranch) return false
    if (filters.search && !pr.title.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })

  const handleApprovePR = (pr: PullRequest) => {
    // Simulate approval
    console.log("Approving PR:", pr.id)
  }

  const handleMergePR = (pr: PullRequest) => {
    setMergePR(pr)
  }

  const handleViewPR = (pr: PullRequest) => {
    setSelectedPR(pr)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Pull Requests</h1>
          <p className="text-muted-foreground">
            Manage and review pull requests across all workspaces
          </p>
        </div>

        {/* Filters */}
        <PRFilters filters={filters} onFilterChange={setFilters} />

        {/* Table */}
        <PRTable
          pullRequests={filteredPRs}
          onView={handleViewPR}
          onApprove={handleApprovePR}
          onMerge={handleMergePR}
        />
      </div>

      {/* PR Details Sheet */}
      <PRDetailsSheet
        pr={selectedPR}
        open={!!selectedPR}
        onOpenChange={(open) => !open && setSelectedPR(null)}
        onApprove={handleApprovePR}
        onMerge={handleMergePR}
      />

      {/* Merge Dialog */}
      <MergePRDialog
        pr={mergePR}
        open={!!mergePR}
        onOpenChange={(open) => !open && setMergePR(null)}
      />
    </DashboardLayout>
  )
}
