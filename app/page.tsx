"use client"

import { useEffect, useState } from "react"
import { RoleSelector } from "@/components/role-selector"
import { auth, type UserRole } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.initializeAuth()
    const currentUser = auth.getCurrentUser()

    if (currentUser) {
      // Redirect to appropriate dashboard based on role
      router.push(`/${currentUser.role}`)
    } else {
      setIsLoading(false)
    }
  }, [router])

  const handleRoleSelect = (role: UserRole) => {
    router.push(`/${role}/login`)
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

  return (
    <div className="relative">
      <RoleSelector onRoleSelect={handleRoleSelect} />
      <div className="absolute top-4 right-4">
        <Link href="/admin">
          <Button variant="outline" size="sm">
            Admin Panel
          </Button>
        </Link>
      </div>
    </div>
  )
}
