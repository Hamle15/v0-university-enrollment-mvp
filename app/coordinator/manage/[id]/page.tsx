"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { auth, applicationService, type Application } from "@/lib/auth"
import { useRouter, useParams } from "next/navigation"
import {
  UserCheck,
  ArrowLeft,
  FileText,
  CheckCircle,
  XCircle,
  Calendar,
  Mail,
  Phone,
  Globe,
  User,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function ApplicationManagePage() {
  const [application, setApplication] = useState<Application | null>(null)
  const [interviewDate, setInterviewDate] = useState("")
  const [interviewTime, setInterviewTime] = useState("")
  const [rejectionReason, setRejectionReason] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState("")
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (!currentUser || currentUser.role !== "coordinator") {
      router.push("/coordinator/login")
      return
    }

    const app = applicationService.getApplicationById(params.id as string)
    if (app) {
      setApplication(app)
      // Pre-fill existing interview details if available
      if (app.interviewDate) setInterviewDate(app.interviewDate)
      if (app.interviewTime) setInterviewTime(app.interviewTime)
    }
    setIsLoading(false)
  }, [router, params.id])

  const handleScheduleInterview = async () => {
    if (!application || !interviewDate || !interviewTime) return
    setActionLoading("interview")

    applicationService.updateApplicationStatus(application.id, "interview-scheduled", {
      interviewDate,
      interviewTime,
    })
    setTimeout(() => {
      setActionLoading("")
      router.push("/coordinator")
    }, 1000)
  }

  const handleAccept = async () => {
    if (!application) return
    setActionLoading("accept")

    applicationService.updateApplicationStatus(application.id, "accepted")
    setTimeout(() => {
      setActionLoading("")
      router.push("/coordinator")
    }, 1000)
  }

  const handleReject = async () => {
    if (!application || !rejectionReason.trim()) return
    setActionLoading("reject")

    applicationService.updateApplicationStatus(application.id, "rejected", {
      rejectionReason: rejectionReason.trim(),
    })
    setTimeout(() => {
      setActionLoading("")
      router.push("/coordinator")
    }, 1000)
  }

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
            <CardTitle>Application Not Found</CardTitle>
            <CardDescription>The requested application could not be found</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/coordinator")} className="w-full">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Link href="/coordinator" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <UserCheck className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Application Management</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Applicant Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Applicant Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Full Name</Label>
                      <p className="text-foreground font-medium">{application.applicantName}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{application.email}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Phone</Label>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{application.phone}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{application.dateOfBirth}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Nationality</Label>
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{application.nationality}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Submission Date</Label>
                      <p className="text-foreground">{new Date(application.submissionDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Application Documents</span>
                </CardTitle>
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
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Current Interview Details */}
            {application.interviewDate && application.interviewTime && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Scheduled Interview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <p className="font-medium text-foreground">
                      Date: {application.interviewDate} at {application.interviewTime}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      The applicant has been notified of the interview schedule
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-6">
            {/* Current Status */}
            <Card>
              <CardHeader>
                <CardTitle>Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary" className="w-full justify-center py-2">
                  {application.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </Badge>
              </CardContent>
            </Card>

            {/* Final Decision Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Final Decision</CardTitle>
                <CardDescription>Make the final admission decision</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Accept Application */}
                <Button onClick={handleAccept} className="w-full" disabled={actionLoading !== ""} variant="default">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {actionLoading === "accept" ? "Accepting..." : "Accept Application"}
                </Button>

                {/* Reject Application */}
                <div className="space-y-2">
                  <Textarea
                    placeholder="Provide reason for rejection..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows={3}
                  />
                  <Button
                    onClick={handleReject}
                    className="w-full"
                    disabled={actionLoading !== "" || !rejectionReason.trim()}
                    variant="destructive"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    {actionLoading === "reject" ? "Rejecting..." : "Reject Application"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Interview Scheduling */}
            <Card>
              <CardHeader>
                <CardTitle>Schedule Interview</CardTitle>
                <CardDescription>Set up an interview with the applicant</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="interviewDate">Interview Date</Label>
                  <Input
                    id="interviewDate"
                    type="date"
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interviewTime">Interview Time</Label>
                  <Input
                    id="interviewTime"
                    type="time"
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                  />
                </div>
                <Button
                  onClick={handleScheduleInterview}
                  className="w-full bg-transparent"
                  disabled={actionLoading !== "" || !interviewDate || !interviewTime}
                  variant="outline"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  {actionLoading === "interview" ? "Scheduling..." : "Schedule Interview"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
