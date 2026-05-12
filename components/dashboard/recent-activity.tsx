"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { GitMerge, GitPullRequest, MessageSquare, Check } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "merged",
    user: { name: "Sarah Chen", avatar: "" },
    pr: "Feature/auth-improvements",
    repo: "frontend-app",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "opened",
    user: { name: "Mike Johnson", avatar: "" },
    pr: "Fix/login-validation",
    repo: "api-service",
    time: "15 min ago",
  },
  {
    id: 3,
    type: "reviewed",
    user: { name: "Emily Davis", avatar: "" },
    pr: "Feature/dashboard-ui",
    repo: "frontend-app",
    time: "32 min ago",
  },
  {
    id: 4,
    type: "approved",
    user: { name: "Alex Kim", avatar: "" },
    pr: "Chore/update-deps",
    repo: "shared-utils",
    time: "1 hour ago",
  },
  {
    id: 5,
    type: "merged",
    user: { name: "Chris Wang", avatar: "" },
    pr: "Feature/notifications",
    repo: "backend-service",
    time: "2 hours ago",
  },
]

const activityIcons = {
  merged: { icon: GitMerge, color: "text-success bg-success/10" },
  opened: { icon: GitPullRequest, color: "text-primary bg-primary/10" },
  reviewed: { icon: MessageSquare, color: "text-warning bg-warning/10" },
  approved: { icon: Check, color: "text-success bg-success/10" },
}

export function RecentActivity() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const { icon: Icon, color } = activityIcons[activity.type as keyof typeof activityIcons]
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`flex items-center justify-center h-8 w-8 rounded-full ${color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={activity.user.avatar} />
                      <AvatarFallback className="text-[10px] bg-secondary">
                        {activity.user.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium truncate">
                      {activity.user.name}
                    </span>
                    <Badge variant="secondary" className="text-[10px] px-1.5">
                      {activity.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {activity.pr} in {activity.repo}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {activity.time}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
