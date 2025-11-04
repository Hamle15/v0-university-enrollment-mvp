"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { auth, applicationService } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { GraduationCap, FileText, Clock } from "lucide-react";
import MyChatBot from "@/components/my-chatbot";

export default function ApplicantLandingPage() {
  const [hasExistingApplication, setHasExistingApplication] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    auth.initializeAuth();
    const currentUser = auth.getCurrentUser();

    if (!currentUser || currentUser.role !== "applicant") {
      router.push("/applicant/login");
      return;
    }

    // Check if user has existing applications
    const userApplications = applicationService.getUserApplications(
      currentUser.id
    );
    setHasExistingApplication(userApplications.length > 0);
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MyChatBot />

      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">
                University Enrollment
              </h1>
            </div>
            <Button
              variant="outline"
              onClick={() => auth.logout() || router.push("/")}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Welcome to Your Application Portal
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start your journey to higher education. Apply for admission or
            continue your existing application.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">Start New Application</CardTitle>
              <CardDescription>
                Begin your university admission application process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push("/applicant/apply")}
                className="w-full"
                size="lg"
              >
                Start New Application
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-secondary-foreground" />
              </div>
              <CardTitle className="text-xl">Continue Application</CardTitle>
              <CardDescription>
                {hasExistingApplication
                  ? "Continue working on your existing application"
                  : "Access your application dashboard"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push("/applicant/dashboard")}
                className="w-full"
                size="lg"
                variant="secondary"
              >
                {hasExistingApplication
                  ? "Continue Application"
                  : "View Dashboard"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 bg-muted rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Application Process
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">1</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">
                Submit Application
              </h4>
              <p className="text-sm text-muted-foreground">
                Complete your personal information and upload required documents
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">2</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">
                Review Process
              </h4>
              <p className="text-sm text-muted-foreground">
                Our admissions team will review your application and documents
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">3</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">
                Final Decision
              </h4>
              <p className="text-sm text-muted-foreground">
                Receive your admission decision and next steps
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
