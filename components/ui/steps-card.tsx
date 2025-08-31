import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Database, Shield, FileText } from "lucide-react"

export function SetupSteps() {
  const steps = [
    {
      title: "Database Setup",
      description: "Run SQL scripts to create tables and seed data",
      icon: Database,
      status: "required",
    },
    {
      title: "Environment Variables",
      description: "Configure Supabase and JWT secrets",
      icon: Shield,
      status: "required",
    },
    {
      title: "Authentication Test",
      description: "Create user account and test JWT flow",
      icon: CheckCircle,
      status: "recommended",
    },
    {
      title: "Documentation Review",
      description: "Read README.md for detailed implementation guide",
      icon: FileText,
      status: "recommended",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Setup Checklist</CardTitle>
        <CardDescription>Complete these steps to get your Isomorphic dashboard running</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <step.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{step.title}</h4>
                  <Badge variant={step.status === "required" ? "default" : "secondary"}>{step.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
