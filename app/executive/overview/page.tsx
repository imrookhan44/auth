import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { StatusChart } from "@/components/charts/status-chart"
import { ExecutiveTable } from "@/components/executive/executive-table"
import { JWTProtected } from "@/components/auth/jwt-protected"
import { TrendingUp, Building2, DollarSign, Activity } from "lucide-react"

export default async function ExecutiveOverviewPage() {
  const supabase = await createClient()

  // Fetch sites data
  const { data: sites, error } = await supabase.from("sites").select("*").order("revenue", { ascending: false })

  if (error) {
    console.error("Error fetching sites:", error)
  }

  // Calculate executive metrics
  const totalSites = sites?.length || 0
  const activeSites = sites?.filter((site) => site.status === "active").length || 0
  const totalRevenue = sites?.reduce((sum, site) => sum + Number.parseFloat(site.revenue || "0"), 0) || 0
  const avgRevenue = totalSites > 0 ? totalRevenue / totalSites : 0

  // Prepare chart data
  const revenueByZone =
    sites?.map((site) => ({
      zone: site.zone,
      revenue: Number.parseFloat(site.revenue || "0"),
      status: site.status,
    })) || []

  const statusDistribution =
    sites?.reduce(
      (acc, site) => {
        acc[site.status] = (acc[site.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    ) || {}

  const statusChartData = Object.entries(statusDistribution).map(([status, count]) => ({
    status: status.charAt(0).toUpperCase() + status.slice(1),
    count,
    fill: status === "active" ? "#22c55e" : status === "maintenance" ? "#f59e0b" : "#6b7280",
  }))

  return (
    <JWTProtected>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Executive Overview</h1>
          <p className="text-muted-foreground">High-level insights and performance metrics (JWT Protected)</p>
        </div>

        {/* Executive KPIs */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sites</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSites}</div>
              <p className="text-xs text-muted-foreground">Across all zones</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Sites</CardTitle>
              <Activity className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeSites}</div>
              <p className="text-xs text-muted-foreground">
                {totalSites > 0 ? Math.round((activeSites / totalSites) * 100) : 0}% operational
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Combined across all sites</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${avgRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Per site average</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Zone</CardTitle>
              <CardDescription>Revenue distribution across different zones</CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart data={revenueByZone} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Site Status Distribution</CardTitle>
              <CardDescription>Current operational status of all sites</CardDescription>
            </CardHeader>
            <CardContent>
              <StatusChart data={statusChartData} />
            </CardContent>
          </Card>
        </div>

        {/* Executive Sites Table */}
        <Card>
          <CardHeader>
            <CardTitle>Sites Performance Overview</CardTitle>
            <CardDescription>Detailed view of all sites with key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <ExecutiveTable sites={sites || []} />
          </CardContent>
        </Card>
      </div>
    </JWTProtected>
  )
}
