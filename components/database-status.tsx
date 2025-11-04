"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Database, AlertCircle, Play } from "lucide-react"

export function DatabaseStatus() {
  const handleRunScript = (scriptName: string) => {
    // In a real implementation, this would execute the SQL script
    console.log(`Running script: ${scriptName}`)
    alert(`Script ${scriptName} would be executed in a real database environment`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Database className="w-5 h-5" />
          <span>Database Integration</span>
        </CardTitle>
        <CardDescription>
          Current system uses mock data. SQL scripts are available for production setup.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Current Mode</span>
          <Badge variant="secondary">Mock Data</Badge>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Available Database Scripts</h4>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="text-sm font-medium">01-create-tables.sql</p>
                <p className="text-xs text-muted-foreground">Creates database schema</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => handleRunScript("01-create-tables.sql")}>
                <Play className="w-3 h-3 mr-1" />
                Run
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="text-sm font-medium">02-seed-data.sql</p>
                <p className="text-xs text-muted-foreground">Populates sample data</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => handleRunScript("02-seed-data.sql")}>
                <Play className="w-3 h-3 mr-1" />
                Run
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Production Setup</p>
              <p className="text-xs text-muted-foreground">
                For production deployment, connect a PostgreSQL database and run the provided SQL scripts.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
