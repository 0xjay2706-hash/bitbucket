"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  GitMerge,
  GitPullRequest,
  UserPlus,
  Settings,
  FolderPlus,
  Check,
  X,
  Download,
} from "lucide-react"

const activityTypes = {
  pr_created: { icon: GitPullRequest, color: "text-primary bg-primary/10", label: "PR Created" },
  pr_merged: { icon: GitMerge, color: "text-success bg-success/10", label: "PR Merged" },
  pr_approved: { icon: Check, color: "text-success bg-success/10", label: "PR Approved" },
  pr_declined: { icon: X, color: "text-destructive bg-destructive/10", label: "PR Declined" },
  user_added: { icon: UserPlus, color: "text-primary bg-primary/10", label: "User Added" },
  workspace_added: { icon: FolderPlus, color: "text-warning bg-warning/10", label: "Workspace Added" },
  settings_changed: { icon: Settings, color: "text-muted-foreground bg-muted", label: "Settings Changed" },
}

const mockActivities = [
  {
    id: "1",
    type: "pr_merged" as const,
    user: { name: "Sarah Chen", avatar: "" },
    description: "Merged PR #142 in frontend-app",
    details: "Feature/user-authentication-flow → main",
    timestamp: "2 minutes ago",
    workspace: "acme-corp",
  },
  {
    id: "2",
    type: "pr_created" as const,
    user: { name: "Mike Johnson", avatar: "" },
    description: "Created PR #143 in api-service",
    details: "Fix/rate-limiting-issue → develop",
    timestamp: "15 minutes ago",
    workspace: "acme-corp",
  },
  {
    id: "3",
    type: "pr_approved" as const,
    user: { name: "Emily Davis", avatar: "" },
    description: "Approved PR #141 in frontend-app",
    details: "Fix/login-validation → main",
    timestamp: "32 minutes ago",
    workspace: "startup-io",
  },
  {
    id: "4",
    type: "user_added" as const,
    user: { name: "Alex Kim", avatar: "" },
    description: "Added new user Chris Wang",
    details: "Assigned to enterprise-dev workspace",
    timestamp: "1 hour ago",
    workspace: "enterprise-dev",
  },
  {
    id: "5",
    type: "workspace_added" as const,
    user: { name: "Sarah Chen", avatar: "" },
    description: "Added new workspace",
    details: "enterprise-dev connected successfully",
    timestamp: "2 hours ago",
    workspace: "enterprise-dev",
  },
  {
    id: "6",
    type: "pr_declined" as const,
    user: { name: "Mike Johnson", avatar: "" },
    description: "Declined PR #137 in api-service",
    details: "Fix/memory-leak-issue → main",
    timestamp: "3 hours ago",
    workspace: "acme-corp",
  },
  {
    id: "7",
    type: "settings_changed" as const,
    user: { name: "Alex Kim", avatar: "" },
    description: "Updated workspace settings",
    details: "Changed sync interval to 5 minutes",
    timestamp: "4 hours ago",
    workspace: "startup-io",
  },
  {
    id: "8",
    type: "pr_merged" as const,
    user: { name: "Chris Wang", avatar: "" },
    description: "Merged PR #139 in backend-service",
    details: "Feature/notification-system → main",
    timestamp: "5 hours ago",
    workspace: "enterprise-dev",
  },
]

export default function ActivityPage() {
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    workspace: "all",
  })

  const filteredActivities = mockActivities.filter((activity) => {
    if (
      filters.search &&
      !activity.description.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false
    }
    if (filters.type !== "all" && activity.type !== filters.type) return false
    if (filters.workspace !== "all" && activity.workspace !== filters.workspace)
      return false
    return true
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Activity Logs</h1>
            <p className="text-muted-foreground">
              Track all activities across your workspaces
            </p>
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="pl-9 bg-secondary border-border"
            />
          </div>

          <Select
            value={filters.type}
            onValueChange={(value) => setFilters({ ...filters, type: value })}
          >
            <SelectTrigger className="w-44 bg-secondary border-border">
              <SelectValue placeholder="Activity Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Activities</SelectItem>
              <SelectItem value="pr_created">PR Created</SelectItem>
              <SelectItem value="pr_merged">PR Merged</SelectItem>
              <SelectItem value="pr_approved">PR Approved</SelectItem>
              <SelectItem value="pr_declined">PR Declined</SelectItem>
              <SelectItem value="user_added">User Added</SelectItem>
              <SelectItem value="workspace_added">Workspace Added</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.workspace}
            onValueChange={(value) =>
              setFilters({ ...filters, workspace: value })
            }
          >
            <SelectTrigger className="w-40 bg-secondary border-border">
              <SelectValue placeholder="Workspace" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Workspaces</SelectItem>
              <SelectItem value="acme-corp">acme-corp</SelectItem>
              <SelectItem value="startup-io">startup-io</SelectItem>
              <SelectItem value="enterprise-dev">enterprise-dev</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Activity List */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {filteredActivities.map((activity, index) => {
                const config = activityTypes[activity.type]
                const Icon = config.icon
                return (
                  <div
                    key={activity.id}
                    className={`flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors ${
                      index !== filteredActivities.length - 1
                        ? "border-b border-border"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center h-9 w-9 rounded-full shrink-0 ${config.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={activity.user.avatar} />
                          <AvatarFallback className="text-[10px] bg-secondary">
                            {activity.user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">
                          {activity.user.name}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {config.label}
                        </Badge>
                      </div>
                      <p className="text-sm mt-1">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                        {activity.details}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-muted-foreground">
                        {activity.timestamp}
                      </p>
                      <Badge
                        variant="secondary"
                        className="text-[10px] mt-1 font-mono"
                      >
                        {activity.workspace}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredActivities.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">No activities found</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Try adjusting your filters
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
