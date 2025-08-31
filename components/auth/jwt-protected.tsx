"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Shield, CheckCircle, XCircle } from "lucide-react"

interface JWTProtectedProps {
  children: React.ReactNode
  redirectTo?: string
}

export function JWTProtected({ children, redirectTo = "/auth/login" }: JWTProtectedProps) {
  const [isVerifying, setIsVerifying] = useState(true)
  const [isValid, setIsValid] = useState(false)
  const [tokenInfo, setTokenInfo] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const response = await fetch("/api/auth/verify-token")
        const data = await response.json()

        if (response.ok && data.valid) {
          setIsValid(true)
          setTokenInfo(data.payload)
        } else {
          setIsValid(false)
          setTimeout(() => router.push(redirectTo), 2000)
        }
      } catch (error) {
        console.error("Token verification failed:", error)
        setIsValid(false)
        setTimeout(() => router.push(redirectTo), 2000)
      } finally {
        setIsVerifying(false)
      }
    }

    verifyToken()
  }, [router, redirectTo])

  if (isVerifying) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
            <CardTitle>Verifying Access</CardTitle>
            <CardDescription>Checking your JWT authentication token...</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  if (!isValid) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <XCircle className="h-6 w-6 text-destructive" />
            </div>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>Invalid or expired JWT token. Redirecting to login...</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* JWT Status Indicator */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">JWT Authentication Active</span>
              </div>
              <p className="text-xs text-green-600">
                Token valid for: {tokenInfo?.email} | Expires: {new Date(tokenInfo?.exp * 1000).toLocaleString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {children}
    </div>
  )
}
