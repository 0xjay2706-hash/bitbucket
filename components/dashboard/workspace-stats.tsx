"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const workspaces = [
  {
    name: "acme-corp",
    totalPRs: 124,
    openPRs: 18,
    mergeRate: 85,
    color: "bg-primary",
  },
  {
    name: "startup-io",
    totalPRs: 86,
    openPRs: 9,
    mergeRate: 78,
    color: "bg-success",
  },
  {
    name: "enterprise-dev",
    totalPRs: 38,
    openPRs: 5,
    mergeRate: 92,
    color: "bg-warning",
  },
]

export function WorkspaceStats() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Workspace Statistics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {workspaces.map((workspace) => (
          <div key={workspace.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${workspace.color}`} />
                <span className="text-sm font-medium">{workspace.name}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {workspace.openPRs} open / {workspace.totalPRs} total
              </span>
            </div>
            <Progress value={workspace.mergeRate} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Merge Rate</span>
              <span>{workspace.mergeRate}%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
