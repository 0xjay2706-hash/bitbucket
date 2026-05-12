"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { WorkspaceCard } from "@/components/workspaces/workspace-card"
import { AddWorkspaceDialog } from "@/components/workspaces/add-workspace-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Grid3X3, List } from "lucide-react"

const mockWorkspaces = [
  {
    id: "1",
    name: "acme-corp",
    username: "acme-admin",
    totalRepos: 24,
    totalPRs: 124,
    openPRs: 18,
    members: 12,
    lastSync: "2 min ago",
    status: "connected" as const,
  },
  {
    id: "2",
    name: "startup-io",
    username: "startup-dev",
    totalRepos: 15,
    totalPRs: 86,
    openPRs: 9,
    members: 6,
    lastSync: "5 min ago",
    status: "connected" as const,
  },
  {
    id: "3",
    name: "enterprise-dev",
    username: "enterprise-admin",
    totalRepos: 8,
    totalPRs: 38,
    openPRs: 5,
    members: 4,
    lastSync: "15 min ago",
    status: "connected" as const,
  },
]

export default function WorkspacesPage() {
  const [view, setView] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddDialog, setShowAddDialog] = useState(false)

  const filteredWorkspaces = mockWorkspaces.filter((workspace) =>
    workspace.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Workspaces</h1>
            <p className="text-muted-foreground">
              Manage your BitBucket workspaces
            </p>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Workspace
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search workspaces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-secondary border-border"
            />
          </div>
          <div className="flex items-center gap-1 bg-secondary rounded-md p-1">
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="icon-sm"
              onClick={() => setView("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "list" ? "default" : "ghost"}
              size="icon-sm"
              onClick={() => setView("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div
          className={
            view === "grid"
              ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "space-y-4"
          }
        >
          {filteredWorkspaces.map((workspace) => (
            <WorkspaceCard key={workspace.id} workspace={workspace} view={view} />
          ))}
        </div>

        {filteredWorkspaces.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">No workspaces found</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Try adjusting your search or add a new workspace
            </p>
          </div>
        )}
      </div>

      <AddWorkspaceDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </DashboardLayout>
  )
}
