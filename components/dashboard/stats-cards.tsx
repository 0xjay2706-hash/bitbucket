"use client"

import { Card, CardContent } from "@/components/ui/card"
import { 
  GitPullRequest, 
  GitPullRequestDraft, 
  GitMerge, 
  Clock, 
  FolderGit2,
  TrendingUp,
  TrendingDown 
} from "lucide-react"

const stats = [
  {
    name: "Total PRs",
    value: "248",
    change: "+12%",
    changeType: "positive" as const,
    icon: GitPullRequest,
  },
  {
    name: "Open PRs",
    value: "32",
    change: "+8%",
    changeType: "positive" as const,
    icon: GitPullRequestDraft,
  },
  {
    name: "Merged PRs",
    value: "186",
    change: "+23%",
    changeType: "positive" as const,
    icon: GitMerge,
  },
  {
    name: "Pending Reviews",
    value: "14",
    change: "-5%",
    changeType: "negative" as const,
    icon: Clock,
  },
  {
    name: "Active Workspaces",
    value: "3",
    change: "0%",
    changeType: "neutral" as const,
    icon: FolderGit2,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <Card key={stat.name} className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex items-center gap-1 text-xs">
                {stat.changeType === "positive" && (
                  <TrendingUp className="h-3 w-3 text-success" />
                )}
                {stat.changeType === "negative" && (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span
                  className={
                    stat.changeType === "positive"
                      ? "text-success"
                      : stat.changeType === "negative"
                      ? "text-destructive"
                      : "text-muted-foreground"
                  }
                >
                  {stat.change}
                </span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.name}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
