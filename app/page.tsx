"use client"
import {
  Bell,
  Search,
  Settings,
  User,
  Home,
  BarChart3,
  Users,
  FileText,
  Calendar,
  Mail,
  LogIn,
  UserPlus,
  Triangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeProvider } from "@/components/theme-provider"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { useRouter } from "next/navigation"
import { useState } from "react"

// Sample data for the chart
const chartData = [
  { month: "Jan", users: 400, revenue: 2400 },
  { month: "Feb", users: 300, revenue: 1398 },
  { month: "Mar", users: 200, revenue: 9800 },
  { month: "Apr", users: 278, revenue: 3908 },
  { month: "May", users: 189, revenue: 4800 },
  { month: "Jun", users: 239, revenue: 3800 },
]

const chartConfig = {
  users: {
    label: "Users",
    theme: {
      light: "hsl(220, 70%, 50%)",
      dark: "hsl(220, 80%, 70%)",
    },
  },
  revenue: {
    label: "Revenue",
    theme: {
      light: "hsl(160, 60%, 45%)",
      dark: "hsl(160, 70%, 65%)",
    },
  },
}

function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="h-9 w-9 rounded-lg hover:bg-accent/50 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

function AppSidebar() {
  const router = useRouter()

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
    { icon: Users, label: "Users", href: "/users" },
    { icon: FileText, label: "Reports", href: "/reports" },
    { icon: Calendar, label: "Calendar", href: "/calendar" },
    { icon: Mail, label: "Messages", href: "/messages" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ]

  const handleNavigation = (href: string) => {
    console.log("[v0] Navigating to:", href)
    router.push(href)
  }

  return (
    <Sidebar collapsible="offcanvas" className="border-r border-border/40">
      <SidebarHeader className="border-b border-border/40 bg-card/30">
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
            <Triangle className="h-4 w-4 fill-current" />
          </div>
          <span className="font-semibold text-foreground">Admin Dashboard</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-card/20">
        <SidebarMenu className="px-2 py-2">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                className="rounded-lg hover:bg-accent/60 transition-colors shadow-md shadow-blue-500/10 hover:shadow-blue-500/30"
                onClick={() => handleNavigation(item.href)}
              >
                <div className="flex items-center gap-3 px-3 py-2.5">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t border-border/40 bg-card/30">
        <div className="flex items-center gap-3 p-3">
          <Avatar className="h-8 w-8 ring-2 ring-border/20">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback className="bg-muted text-muted-foreground text-xs font-medium">AD</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-sm">
            <div className="font-medium text-foreground">Admin User</div>
            <div className="text-muted-foreground text-xs">admin@example.com</div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function Header() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = () => {
    console.log("[v0] Searching for:", searchQuery)
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleSignIn = () => {
    console.log("[v0] Sign in clicked")
    router.push("/auth/signin")
  }

  const handleSignUp = () => {
    console.log("[v0] Sign up clicked")
    router.push("/auth/signup")
  }

  return (
    <header className="flex h-16 items-center gap-2 sm:gap-4 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-3 sm:px-6">
      <SidebarTrigger className="md:hidden rounded-lg hover:bg-accent/50 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40" />
      <div className="flex-1 flex items-center gap-2 sm:gap-4 min-w-0">
        <div className="relative flex-1 max-w-md min-w-0">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="pl-10 pr-12 rounded-lg border-border/60 bg-background/50 focus:bg-background transition-colors shadow-md shadow-blue-500/10 focus:shadow-blue-500/30 text-sm"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSearch}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-md hover:bg-accent/60 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
          >
            <Search className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleSignIn}
          className="gap-2 bg-background/50 border-border/60 hover:bg-accent/50 rounded-lg transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hidden sm:flex"
        >
          <LogIn className="h-4 w-4" />
          Sign In
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={handleSignIn}
          className="bg-background/50 border-border/60 hover:bg-accent/50 rounded-lg transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 sm:hidden"
        >
          <LogIn className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          onClick={handleSignUp}
          className="gap-2 bg-foreground text-background hover:bg-foreground/90 rounded-lg transition-colors shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hidden sm:flex"
        >
          <UserPlus className="h-4 w-4" />
          Sign Up
        </Button>
        <Button
          size="icon"
          onClick={handleSignUp}
          className="bg-foreground text-background hover:bg-foreground/90 rounded-lg transition-colors shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 sm:hidden"
        >
          <UserPlus className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border/60 mx-1" />
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-lg hover:bg-accent/50 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-primary text-primary-foreground">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-lg border-border/60">
            <DropdownMenuItem className="rounded-md" onClick={() => router.push("/announcements")}>
              View Announcements
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-md" onClick={() => console.log("[v0] Mark all as read")}>
              Mark all as read
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-lg hover:bg-accent/50 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
            >
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-lg border-border/60">
            <DropdownMenuItem className="rounded-md" onClick={() => router.push("/profile")}>
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-md" onClick={() => router.push("/settings")}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-md" onClick={() => console.log("[v0] Logout clicked")}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

function DashboardContent() {
  return (
    <div className="flex-1 space-y-6 sm:space-y-8 p-4 sm:p-8 bg-background/30">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Welcome to your admin dashboard. Here's what's happening today.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-xl border-blue-200 bg-blue-50/80 dark:bg-blue-950/30 dark:border-blue-800/50 backdrop-blur-sm hover:bg-blue-100/80 dark:hover:bg-blue-900/40 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Users</CardTitle>
            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">2,350</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-blue-200 bg-blue-50/80 dark:bg-blue-950/30 dark:border-blue-800/50 backdrop-blur-sm hover:bg-blue-100/80 dark:hover:bg-blue-900/40 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Revenue</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">$45,231</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-blue-200 bg-blue-50/80 dark:bg-blue-950/30 dark:border-blue-800/50 backdrop-blur-sm hover:bg-blue-100/80 dark:hover:bg-blue-900/40 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Active Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">573</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">+8.2% from last hour</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-blue-200 bg-blue-50/80 dark:bg-blue-950/30 dark:border-blue-800/50 backdrop-blur-sm hover:bg-blue-100/80 dark:hover:bg-blue-900/40 transition-colors shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Messages</CardTitle>
            <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">12</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">+3 new messages</p>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-xl border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-800/50 backdrop-blur-sm shadow-lg shadow-blue-500/20">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl font-semibold text-blue-900 dark:text-blue-100">
            Analytics Overview
          </CardTitle>
          <CardDescription className="text-blue-600 dark:text-blue-400 text-sm">
            Monthly user growth and revenue trends
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <ChartContainer config={chartConfig} className="h-[250px] sm:h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 10,
                  left: 10,
                  bottom: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.2} />
                <XAxis
                  dataKey="month"
                  tick={{
                    fill: "hsl(var(--muted-foreground))",
                    fontSize: 11,
                  }}
                  axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.3 }}
                  tickLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.3 }}
                />
                <YAxis
                  tick={{
                    fill: "hsl(var(--muted-foreground))",
                    fontSize: 11,
                  }}
                  axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.3 }}
                  tickLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.3 }}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  cursor={{
                    stroke: "hsl(var(--muted-foreground))",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                    opacity: 0.3,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="var(--color-users)"
                  strokeWidth={2}
                  dot={{
                    fill: "var(--color-users)",
                    strokeWidth: 2,
                    r: 4,
                    stroke: "hsl(var(--background))",
                  }}
                  activeDot={{
                    r: 6,
                    stroke: "var(--color-users)",
                    strokeWidth: 2,
                    fill: "hsl(var(--background))",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={{
                    fill: "var(--color-revenue)",
                    strokeWidth: 2,
                    r: 4,
                    stroke: "hsl(var(--background))",
                  }}
                  activeDot={{
                    r: 6,
                    stroke: "var(--color-revenue)",
                    strokeWidth: 2,
                    fill: "hsl(var(--background))",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SidebarProvider defaultOpen={false}>
        <div className="flex min-h-screen w-full bg-background">
          <AppSidebar />
          <SidebarInset className="flex flex-col flex-1">
            <Header />
            <DashboardContent />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  )
}
