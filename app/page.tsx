import { DashboardLayout } from "@/components/dashboard-layout"
import { MetricsCards } from "@/components/metrics-cards"
import { ChartsGrid } from "@/components/charts-grid"
import { ReportsSection } from "@/components/reports-section"
import { DataFilters } from "@/components/data-filters"
import { DataTable } from "@/components/data-table"
import { AdvancedAnalytics } from "@/components/advanced-analytics"

export default function AnalyticsDashboard() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-balance">Analytics Dashboard</h1>
          <div className="flex items-center space-x-2">
            <select className="px-3 py-2 border border-border rounded-md bg-background text-foreground">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last year</option>
            </select>
          </div>
        </div>

        <MetricsCards />
        <DataFilters />
        <ChartsGrid />

        <AdvancedAnalytics />

        <DataTable />
        <ReportsSection />
      </div>
    </DashboardLayout>
  )
}
