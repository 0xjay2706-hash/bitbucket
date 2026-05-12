import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { PRActivityChart } from "@/components/dashboard/pr-activity-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { WorkspaceStats } from "@/components/dashboard/workspace-stats"
import { PendingReviews } from "@/components/dashboard/pending-reviews"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your pull request activity
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <PRActivityChart />
          <WorkspaceStats />
        </div>

        {/* Activity & Reviews Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RecentActivity />
          <PendingReviews />
        </div>
      </div>
    </DashboardLayout>
  )
}
