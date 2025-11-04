"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { auth, surveyService } from "@/lib/auth"
import { Star, CheckCircle, GraduationCap } from "lucide-react"

const questions = [
  { key: "overallSatisfaction", label: "Overall satisfaction with the enrollment process" },
  { key: "applicationProcess", label: "Ease of completing the application" },
  { key: "websiteUsability", label: "Website usability and navigation" },
  { key: "communicationClarity", label: "Clarity of communication and instructions" },
  { key: "documentUpload", label: "Document upload process" },
  { key: "timeToComplete", label: "Time required to complete application" },
  { key: "wouldRecommend", label: "Likelihood to recommend this process to others" },
]

export default function SurveyPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [comments, setComments] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (!currentUser || currentUser.role !== "applicant") {
      router.push("/applicant/login")
      return
    }

    // Check if user already submitted survey
    const existingSurvey = surveyService.getUserSurveyResponse(currentUser.id)
    if (existingSurvey) {
      setIsSubmitted(true)
    }

    setIsLoading(false)
  }, [router])

  const handleRatingChange = (questionKey: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [questionKey]: rating }))
  }

  const handleSubmit = () => {
    const currentUser = auth.getCurrentUser()
    if (!currentUser) return

    const surveyData = {
      applicantId: currentUser.id,
      applicantName: currentUser.name,
      responses: {
        ...ratings,
        additionalComments: comments,
      } as any,
    }

    surveyService.createSurveyResponse(surveyData)
    setIsSubmitted(true)
  }

  const isComplete = questions.every((q) => ratings[q.key] > 0)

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

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">Satisfaction Survey</h1>
              </div>
              <Button variant="outline" onClick={() => router.push("/applicant/dashboard")}>
                Back to Dashboard
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="text-center">
            <CardContent className="pt-8">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">Thank You!</h2>
              <p className="text-muted-foreground mb-6">
                Your feedback has been submitted successfully. We appreciate you taking the time to help us improve our
                enrollment process.
              </p>
              <Button onClick={() => router.push("/applicant/dashboard")}>Return to Dashboard</Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Satisfaction Survey</h1>
            </div>
            <Button variant="outline" onClick={() => router.push("/applicant/dashboard")}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Help Us Improve</CardTitle>
            <CardDescription>
              Please rate your experience with our enrollment process. Your feedback helps us provide better service to
              future applicants.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {questions.map((question) => (
              <div key={question.key} className="space-y-3">
                <Label className="text-base font-medium">{question.label}</Label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRatingChange(question.key, rating)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          ratings[question.key] >= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-4 text-sm text-muted-foreground">
                    {ratings[question.key] ? `${ratings[question.key]}/5` : "Not rated"}
                  </span>
                </div>
              </div>
            ))}

            <div className="space-y-3">
              <Label htmlFor="comments" className="text-base font-medium">
                Additional Comments (Optional)
              </Label>
              <Textarea
                id="comments"
                placeholder="Please share any additional feedback or suggestions..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleSubmit} disabled={!isComplete} className="px-8">
                Submit Survey
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
