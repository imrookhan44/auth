"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface Site {
  id: string
  zone: string
  status: "active" | "inactive" | "maintenance"
  revenue: string
  created_at: string
  updated_at: string
}

interface ExecutiveTableProps {
  sites: Site[]
}

export function ExecutiveTable({ sites }: ExecutiveTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
      case "maintenance":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Maintenance</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPerformanceIndicator = (revenue: number) => {
    if (revenue > 150000) {
      return <TrendingUp className="h-4 w-4 text-green-600" />
    } else if (revenue < 50000) {
      return <TrendingDown className="h-4 w-4 text-red-600" />
    }
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  // Sort sites by revenue (highest first)
  const sortedSites = [...sites].sort((a, b) => Number.parseFloat(b.revenue) - Number.parseFloat(a.revenue))

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Rank</TableHead>
            <TableHead>Site ID</TableHead>
            <TableHead>Zone</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Revenue</TableHead>
            <TableHead>Performance</TableHead>
            <TableHead>Last Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedSites.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center">
                No sites data available.
              </TableCell>
            </TableRow>
          ) : (
            sortedSites.map((site, index) => {
              const revenue = Number.parseFloat(site.revenue)
              return (
                <TableRow key={site.id}>
                  <TableCell className="font-medium">#{index + 1}</TableCell>
                  <TableCell className="font-mono text-sm">{site.id.slice(0, 8)}...</TableCell>
                  <TableCell className="font-medium">{site.zone}</TableCell>
                  <TableCell>{getStatusBadge(site.status)}</TableCell>
                  <TableCell className="text-right font-mono font-semibold">${revenue.toLocaleString()}</TableCell>
                  <TableCell>{getPerformanceIndicator(revenue)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(site.updated_at).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
