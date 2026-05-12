"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GitBranch, Clock, ExternalLink } from "lucide-react"
import Link from "next/link"

const pendingReviews = [
  {
    id: 1,
    title: "Feature/user-profile-settings",
    repo: "frontend-app",
    author: { name: "Sarah Chen", avatar: "" },
    sourceBranch: "feature/user-profile",
    targetBranch: "main",
    createdAt: "2 hours ago",
    priority: "high",
  },
  {
    id: 2,
    title: "Fix/api-rate-limiting",
    repo: "api-service",
    author: { name: "Mike Johnson", avatar: "" },
    sourceBranch: "fix/rate-limit",
    targetBranch: "develop",
    createdAt: "4 hours ago",
    priority: "medium",
  },
  {
    id: 3,
    title: "Chore/dependency-updates",
    repo: "shared-utils",
    author: { name: "Alex Kim", avatar: "" },
    sourceBranch: "chore/deps",
    targetBranch: "main",
    createdAt: "1 day ago",
    priority: "low",
  },
]

const priorityColors = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
}

export function PendingReviews() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">Pending Reviews</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/pull-requests?filter=pending">
            View all
            <ExternalLink className="ml-1 h-3 w-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pendingReviews.map((pr) => (
            <div
              key={pr.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <Avatar className="h-8 w-8 mt-0.5">
                <AvatarImage src={pr.author.avatar} />
                <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                  {pr.author.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium truncate">{pr.title}</span>
                  <Badge
                    className={`text-[10px] px-1.5 ${priorityColors[pr.priority as keyof typeof priorityColors]}`}
                  >
                    {pr.priority}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{pr.repo}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <GitBranch className="h-3 w-3" />
                    <span className="truncate max-w-[100px]">{pr.sourceBranch}</span>
                    <span>→</span>
                    <span>{pr.targetBranch}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span className="whitespace-nowrap">{pr.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
