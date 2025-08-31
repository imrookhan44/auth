"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

interface AuthContextType {
  user: User | null
  jwtToken: string | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => Promise<void>
  error: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [jwtToken, setJwtToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  let supabase: any

  try {
    supabase = createClient()
  } catch (err) {
    console.error("[v0] Failed to create Supabase client:", err)
    setError("Failed to initialize authentication")
    setLoading(false)
  }

  useEffect(() => {
    if (!supabase || error) {
      setLoading(false)
      return
    }

    const getInitialSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()
        setUser(session?.user || null)

        const storedToken = localStorage.getItem("jwt-token")
        setJwtToken(storedToken)
      } catch (err) {
        console.error("[v0] Error getting initial session:", err)
        setError("Authentication service unavailable")
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user || null)

      if (event === "SIGNED_OUT") {
        setJwtToken(null)
        localStorage.removeItem("jwt-token")
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, error])

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        // Generate custom JWT token
        const response = await fetch("/api/auth/generate-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: data.user.id,
            email: data.user.email,
          }),
        })

        if (response.ok) {
          const { token } = await response.json()
          setJwtToken(token)
          localStorage.setItem("jwt-token", token)
        }
      }

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "An error occurred",
      }
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setJwtToken(null)
    localStorage.removeItem("jwt-token")

    // Clear server-side JWT cookie
    await fetch("/api/auth/signout", { method: "POST" })
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Authentication Error</h2>
          <p className="text-gray-600">{error}</p>
          <p className="text-sm text-gray-500 mt-2">Please check your Supabase configuration.</p>
        </div>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, jwtToken, loading, signIn, signOut, error }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
