"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { auth, applicationService, type Application } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { UserCheck, Search, FileText, Clock, CheckCircle, Calendar, Eye } from "lucide-react"

const statusConfig = {
  "approved-by-admissions": { label: "Ready for Review", variant: "secondary" as const, icon: Clock },
  "sent-to-coordinator": { label: "Under Review", variant: "outline" as const, icon: FileText },
  "interview-scheduled": { label: "Interview Scheduled", variant: "default" as const, icon: Calendar },
  rejected: { label: "Rejected", variant: "destructive" as const, icon: Clock },
  accepted: { label: "Accepted", variant: "default" as const, icon: CheckCircle },
}

export default function CoordinatorDashboard() {
  const [applications, setApplications] = useState<Application[]>([])
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (!currentUser || currentUser.role !== "coordinator") {
      router.push("/coordinator/login")
      return
    }

    // Get applications that are approved by admissions or already with coordinator
    const coordinatorApplications = applicationService
      .getApplications()
      .filter((app) =>
        ["approved-by-admissions", "sent-to-coordinator", "interview-scheduled", "rejected", "accepted"].includes(
          app.status,
        ),
      )

    setApplications(coordinatorApplications)
    setFilteredApplications(coordinatorApplications)
    setIsLoading(false)
  }, [router])

  useEffect(() => {
    const filtered = applications.filter(
      (app) =>
        app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.nationality.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredApplications(filtered)
  }, [searchTerm, applications])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const readyForReviewCount = applications.filter((app) => app.status === "approved-by-admissions").length
  const interviewScheduledCount = applications.filter((app) => app.status === "interview-scheduled").length
  const acceptedCount = applications.filter((app) => app.status === "accepted").length
  const rejectedCount = applications.filter((app) => app.status === "rejected").length

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <UserCheck className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Coordinator Dashboard</h1>
            </div>
            <Button variant="outline" onClick={() => auth.logout() || router.push("/")}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Ready for Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{readyForReviewCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Interviews Scheduled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{interviewScheduledCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Accepted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{acceptedCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Applications for Final Review</CardTitle>
                <CardDescription>Make final admission decisions and schedule interviews</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search applications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Applicant</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Nationality</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Approved Date</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application) => {
                    const statusInfo = statusConfig[application.status as keyof typeof statusConfig]
                    const StatusIcon = statusInfo?.icon || Clock
                    return (
                      <tr key={application.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-4 px-4">
                          <div className="font-medium text-foreground">{application.applicantName}</div>
                        </td>
                        <td className="py-4 px-4 text-muted-foreground">{application.email}</td>
                        <td className="py-4 px-4 text-muted-foreground">{application.nationality}</td>
                        <td className="py-4 px-4 text-muted-foreground">
                          {new Date(application.submissionDate).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4">
                          <Badge
                            variant={statusInfo?.variant || "secondary"}
                            className="flex items-center space-x-1 w-fit"
                          >
                            <StatusIcon className="w-3 h-3" />
                            <span>{statusInfo?.label || "Unknown"}</span>
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => router.push(`/coordinator/manage/${application.id}`)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Manage
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filteredApplications.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {searchTerm ? "No applications match your search" : "No applications ready for review"}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
