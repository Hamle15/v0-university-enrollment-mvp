"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { auth, applicationService, type Application } from "@/lib/auth"
import { useRouter } from "next/navigation"
import {
  GraduationCap,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  Upload,
  Bell,
  Mail,
  Star,
} from "lucide-react"

const statusConfig = {
  "pending-review": { label: "Pending Review", color: "bg-yellow-500", icon: Clock, progress: 20 },
  "needs-correction": { label: "Needs Correction", color: "bg-orange-500", icon: AlertCircle, progress: 10 },
  "approved-by-admissions": { label: "Approved by Admissions", color: "bg-blue-500", icon: CheckCircle, progress: 60 },
  "sent-to-coordinator": { label: "Sent to Coordinator", color: "bg-purple-500", icon: FileText, progress: 70 },
  "interview-scheduled": { label: "Interview Scheduled", color: "bg-indigo-500", icon: Calendar, progress: 80 },
  rejected: { label: "Rejected", color: "bg-red-500", icon: XCircle, progress: 100 },
  accepted: { label: "Accepted", color: "bg-green-500", icon: CheckCircle, progress: 100 },
}

export default function ApplicantDashboard() {
  const [application, setApplication] = useState<Application | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (!currentUser || currentUser.role !== "applicant") {
      router.push("/applicant/login")
      return
    }

    const userApplications = applicationService.getUserApplications(currentUser.id)
    if (userApplications.length > 0) {
      setApplication(userApplications[0])
    }
    setIsLoading(false)
  }, [router])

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

  if (!application) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader className="text-center">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <CardTitle>No Application Found</CardTitle>
            <CardDescription>You haven't submitted an application yet</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/applicant/apply")} className="w-full">
              Start New Application
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusInfo = statusConfig[application.status]
  const StatusIcon = statusInfo.icon

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Application Dashboard</h1>
            </div>
            <Button variant="outline" onClick={() => auth.logout() || router.push("/")}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Application Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <StatusIcon className="w-5 h-5" />
                  <span>Application Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className={`${statusInfo.color} text-white`}>{statusInfo.label}</Badge>
                  <span className="text-sm text-muted-foreground">
                    Submitted: {new Date(application.submissionDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{statusInfo.progress}%</span>
                  </div>
                  <Progress value={statusInfo.progress} className="h-2" />
                </div>
                {application.rejectionReason && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                    <h4 className="font-semibold text-destructive mb-2">Rejection Reason</h4>
                    <p className="text-sm text-destructive">{application.rejectionReason}</p>
                  </div>
                )}
                {application.interviewDate && application.interviewTime && (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-semibold text-primary mb-2">Interview Scheduled</h4>
                    <p className="text-sm text-foreground">
                      Date: {application.interviewDate} at {application.interviewTime}
                    </p>
                    <Button className="mt-3" size="sm">
                      Join Interview
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Documents</span>
                </CardTitle>
                <CardDescription>Upload and manage your application documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {application.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{doc.name}</p>
                          <p className="text-sm text-muted-foreground capitalize">{doc.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge
                          variant={
                            doc.status === "approved"
                              ? "default"
                              : doc.status === "rejected"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {doc.status}
                        </Badge>
                        {doc.status === "rejected" && (
                          <Button size="sm" variant="outline">
                            Re-upload
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Additional Documents
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Notifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {application.status === "needs-correction" && (
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <p className="text-sm font-medium text-orange-800">Documents need correction</p>
                      <p className="text-xs text-orange-600 mt-1">Please review and re-upload required documents</p>
                    </div>
                  )}
                  {application.status === "interview-scheduled" && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-medium text-blue-800">Interview scheduled</p>
                      <p className="text-xs text-blue-600 mt-1">Check your email for meeting details</p>
                    </div>
                  )}
                  {application.status === "accepted" && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm font-medium text-green-800">Congratulations!</p>
                      <p className="text-xs text-green-600 mt-1">Your application has been accepted</p>
                    </div>
                  )}
                  {application.status === "rejected" && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm font-medium text-red-800">Application not accepted</p>
                      <p className="text-xs text-red-600 mt-1">Thank you for your interest</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Application
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => router.push("/survey")}
                >
                  <Star className="w-4 h-4 mr-2" />
                  Satisfaction Survey
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
