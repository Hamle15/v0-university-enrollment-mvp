"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { UserRole } from "@/lib/auth"
import { GraduationCap, Users, UserCheck } from "lucide-react"

interface RoleSelectorProps {
  onRoleSelect: (role: UserRole) => void
}

export function RoleSelector({ onRoleSelect }: RoleSelectorProps) {
  const roles = [
    {
      id: "applicant" as UserRole,
      title: "Student Applicant",
      description: "Apply for university admission and track your application status",
      icon: GraduationCap,
      color: "bg-primary",
    },
    {
      id: "admissions" as UserRole,
      title: "Admissions Officer",
      description: "Review applications and make admission recommendations",
      icon: Users,
      color: "bg-secondary",
    },
    {
      id: "coordinator" as UserRole,
      title: "Coordinator",
      description: "Make final admission decisions and schedule interviews",
      icon: UserCheck,
      color: "bg-accent",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">University Enrollment System</h1>
          <p className="text-lg text-muted-foreground">Select your role to continue</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <Card key={role.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${role.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription className="text-sm">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => onRoleSelect(role.id)} className="w-full" variant="default">
                    Continue as {role.title}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
