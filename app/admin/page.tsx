"use client"

import { DatabaseStatus } from "@/components/database-status"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { applicationService, surveyService } from "@/lib/auth"
import { Settings, Users, FileText, BarChart3, Star } from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  const applications = applicationService.getApplications()
  const totalApplications = applications.length
  const pendingReview = applications.filter((app) => app.status === "pending-review").length
  const approved = applications.filter((app) => app.status === "approved-by-admissions").length
  const accepted = applications.filter((app) => app.status === "accepted").length

  const surveyStats = surveyService.getSurveyStats()
  const surveyResponses = surveyService.getSurveyResponses()

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Settings className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">System Administration</h1>
            </div>
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* System Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>System Overview</span>
                </CardTitle>
                <CardDescription>Current enrollment system statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-foreground">{totalApplications}</div>
                    <div className="text-sm text-muted-foreground">Total Applications</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{pendingReview}</div>
                    <div className="text-sm text-muted-foreground">Pending Review</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{approved}</div>
                    <div className="text-sm text-muted-foreground">Approved</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{accepted}</div>
                    <div className="text-sm text-muted-foreground">Accepted</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Survey Responses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-5 h-5" />
                  <span>Survey Responses</span>
                </CardTitle>
                <CardDescription>Student satisfaction feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-foreground">{surveyStats.total}</div>
                    <div className="text-sm text-muted-foreground">Total Responses</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{surveyStats.averageRating}</div>
                    <div className="text-sm text-muted-foreground">Average Rating</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{surveyStats.recommendationRate}%</div>
                    <div className="text-sm text-muted-foreground">Would Recommend</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">Recent Feedback</h4>
                  {surveyResponses.slice(0, 3).map((response) => (
                    <div key={response.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground">{response.applicantName}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-muted-foreground">
                            {response.responses.overallSatisfaction}/5
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(response.submissionDate).toLocaleDateString()}
                      </p>
                      {response.responses.additionalComments && (
                        <p className="text-sm text-foreground italic">"{response.responses.additionalComments}"</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Role Access */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Role Access</span>
                </CardTitle>
                <CardDescription>Quick access to different user interfaces</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/applicant/login">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4 text-center">
                        <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
                        <h3 className="font-semibold">Applicant Portal</h3>
                        <p className="text-sm text-muted-foreground">Student application interface</p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/admissions/login">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4 text-center">
                        <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                        <h3 className="font-semibold">Admissions Dashboard</h3>
                        <p className="text-sm text-muted-foreground">Review applications</p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/coordinator/login">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4 text-center">
                        <Settings className="w-8 h-8 text-primary mx-auto mb-2" />
                        <h3 className="font-semibold">Coordinator Interface</h3>
                        <p className="text-sm text-muted-foreground">Final decisions</p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Database Integration */}
            <DatabaseStatus />

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Authentication</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Application Processing</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Document Management</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Email Notifications</span>
                  <Badge variant="secondary">Simulated</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
