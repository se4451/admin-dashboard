"use client"
import { useState } from "react"
import type React from "react"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Triangle, ArrowLeft, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    console.log("[v0] Sign up attempt:", { name: formData.name, email: formData.email })

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!")
      setIsLoading(false)
      return
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      router.push("/")
    }, 1000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Triangle className="h-6 w-6 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
            <span className="font-semibold text-blue-900 dark:text-blue-100">Admin Dashboard</span>
          </div>
        </div>

        <Card className="rounded-xl border-blue-200 bg-blue-50/80 dark:bg-blue-950/30 dark:border-blue-800/50 backdrop-blur-sm shadow-xl shadow-blue-500/20">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold text-blue-900 dark:text-blue-100">Sign Up</CardTitle>
            <CardDescription className="text-blue-600 dark:text-blue-400">
              Create your account to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-blue-700 dark:text-blue-300">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  className="rounded-lg border-blue-200 bg-white/50 dark:bg-blue-900/20 dark:border-blue-700 focus:border-blue-500 focus:ring-blue-500 shadow-md shadow-blue-500/10 focus:shadow-blue-500/30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-blue-700 dark:text-blue-300">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="rounded-lg border-blue-200 bg-white/50 dark:bg-blue-900/20 dark:border-blue-700 focus:border-blue-500 focus:ring-blue-500 shadow-md shadow-blue-500/10 focus:shadow-blue-500/30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-blue-700 dark:text-blue-300">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                    className="rounded-lg border-blue-200 bg-white/50 dark:bg-blue-900/20 dark:border-blue-700 focus:border-blue-500 focus:ring-blue-500 shadow-md shadow-blue-500/10 focus:shadow-blue-500/30 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-md hover:bg-blue-100 dark:hover:bg-blue-800 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-blue-700 dark:text-blue-300">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                    className="rounded-lg border-blue-200 bg-white/50 dark:bg-blue-900/20 dark:border-blue-700 focus:border-blue-500 focus:ring-blue-500 shadow-md shadow-blue-500/10 focus:shadow-blue-500/30 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-md hover:bg-blue-100 dark:hover:bg-blue-800 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all"
              >
                {isLoading ? "Creating Account..." : "Sign Up"}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Already have an account?{" "}
                <Link
                  href="/auth/signin"
                  className="font-medium text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200 underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
