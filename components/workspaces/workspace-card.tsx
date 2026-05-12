"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FolderGit2,
  GitPullRequest,
  Users,
  RefreshCw,
  MoreVertical,
  Settings,
  Trash2,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

interface WorkspaceCardProps {
  workspace: {
    id: string
    name: string
    username: string
    totalRepos: number
    totalPRs: number
    openPRs: number
    members: number
    lastSync: string
    status: "connected" | "disconnected" | "syncing"
  }
  view: "grid" | "list"
}

export function WorkspaceCard({ workspace, view }: WorkspaceCardProps) {
  const statusColors = {
    connected: "bg-success/10 text-success",
    disconnected: "bg-destructive/10 text-destructive",
    syncing: "bg-warning/10 text-warning",
  }

  if (view === "list") {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
                <FolderGit2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{workspace.name}</h3>
                  <Badge className={`text-xs ${statusColors[workspace.status]}`}>
                    {workspace.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  @{workspace.username} · Last sync: {workspace.lastSync}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <FolderGit2 className="h-4 w-4" />
                  <span>{workspace.totalRepos}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <GitPullRequest className="h-4 w-4" />
                  <span>{workspace.openPRs} open</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{workspace.members}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/pull-requests?workspace=${workspace.id}`}>
                    View PRs
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Sync Now
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
              <FolderGit2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-medium">{workspace.name}</h3>
              <p className="text-xs text-muted-foreground">
                @{workspace.username}
              </p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync Now
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-2 rounded-md bg-secondary/50">
            <p className="text-lg font-semibold">{workspace.totalRepos}</p>
            <p className="text-xs text-muted-foreground">Repos</p>
          </div>
          <div className="text-center p-2 rounded-md bg-secondary/50">
            <p className="text-lg font-semibold">{workspace.openPRs}</p>
            <p className="text-xs text-muted-foreground">Open PRs</p>
          </div>
          <div className="text-center p-2 rounded-md bg-secondary/50">
            <p className="text-lg font-semibold">{workspace.members}</p>
            <p className="text-xs text-muted-foreground">Members</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className={`text-xs ${statusColors[workspace.status]}`}>
              {workspace.status}
            </Badge>
            <span className="text-xs text-muted-foreground">
              Synced {workspace.lastSync}
            </span>
          </div>
        </div>

        <Button variant="outline" className="w-full mt-4" asChild>
          <Link href={`/pull-requests?workspace=${workspace.id}`}>
            View Pull Requests
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
