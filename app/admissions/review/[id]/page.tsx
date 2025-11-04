"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { auth, applicationService, type Application } from "@/lib/auth"
import { useRouter, useParams } from "next/navigation"
import {
  Users,
  ArrowLeft,
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  Mail,
  Phone,
  Globe,
  User,
} from "lucide-react"
import Link from "next/link"

export default function ApplicationReviewPage() {
  const [application, setApplication] = useState<Application | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")
  const [correctionReason, setCorrectionReason] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState("")
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (!currentUser || currentUser.role !== "admissions") {
      router.push("/admissions/login")
      return
    }

    const app = applicationService.getApplicationById(params.id as string)
    if (app) {
      setApplication(app)
    }
    setIsLoading(false)
  }, [router, params.id])

  const handleApprove = async () => {
    if (!application) return
    setActionLoading("approve")

    applicationService.updateApplicationStatus(application.id, "approved-by-admissions")
    setTimeout(() => {
      setActionLoading("")
      router.push("/admissions")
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
      router.push("/admissions")
    }, 1000)
  }

  const handleNeedsCorrection = async () => {
    if (!application || !correctionReason.trim()) return
    setActionLoading("correction")

    applicationService.updateApplicationStatus(application.id, "needs-correction", {
      rejectionReason: correctionReason.trim(),
    })
    setTimeout(() => {
      setActionLoading("")
      router.push("/admissions")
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
            <Button onClick={() => router.push("/admissions")} className="w-full">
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
            <Link href="/admissions" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <Users className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Application Review</h1>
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
                  <span>Uploaded Documents</span>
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

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Review Actions</CardTitle>
                <CardDescription>Choose an action for this application</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Approve */}
                <Button onClick={handleApprove} className="w-full" disabled={actionLoading !== ""} variant="default">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {actionLoading === "approve" ? "Approving..." : "Approve Application"}
                </Button>

                {/* Needs Correction */}
                <div className="space-y-2">
                  <Textarea
                    placeholder="Specify what needs to be corrected..."
                    value={correctionReason}
                    onChange={(e) => setCorrectionReason(e.target.value)}
                    rows={3}
                  />
                  <Button
                    onClick={handleNeedsCorrection}
                    className="w-full bg-transparent"
                    disabled={actionLoading !== "" || !correctionReason.trim()}
                    variant="outline"
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    {actionLoading === "correction" ? "Requesting..." : "Request Correction"}
                  </Button>
                </div>

                {/* Reject */}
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
          </div>
        </div>
      </main>
    </div>
  )
}
