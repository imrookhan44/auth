import { createClient } from "@/lib/supabase/server"
import { SitesTable } from "@/components/sites/sites-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Activity, AlertTriangle, DollarSign } from "lucide-react"

export default async function SitesPage() {
  const supabase = await createClient()

  // Fetch sites data
  const { data: sites, error } = await supabase.from("sites").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching sites:", error)
  }

  // Calculate stats
  const totalSites = sites?.length || 0
  const activeSites = sites?.filter((site) => site.status === "active").length || 0
  const maintenanceSites = sites?.filter((site) => site.status === "maintenance").length || 0
  const totalRevenue = sites?.reduce((sum, site) => sum + Number.parseFloat(site.revenue || "0"), 0) || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sites Management</h1>
        <p className="text-muted-foreground">Manage and monitor all your sites</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sites</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSites}</div>
            <p className="text-xs text-muted-foreground">All registered sites</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sites</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeSites}</div>
            <p className="text-xs text-muted-foreground">Currently operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{maintenanceSites}</div>
            <p className="text-xs text-muted-foreground">Under maintenance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Combined revenue</p>
          </CardContent>
        </Card>
      </div>

      {/* Sites Table */}
      <Card>
        <CardHeader>
          <CardTitle>Sites Overview</CardTitle>
          <CardDescription>A comprehensive view of all your sites and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <SitesTable sites={sites || []} />
        </CardContent>
      </Card>
    </div>
  )
}
