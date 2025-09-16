"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Bell, Clock, Users, AlertCircle, CheckCircle, Info } from "lucide-react"
import Link from "next/link"

const announcements = [
  {
    id: 1,
    title: "System Maintenance Scheduled",
    content:
      "We will be performing scheduled maintenance on our servers this weekend from 2:00 AM to 6:00 AM EST. During this time, some services may be temporarily unavailable.",
    type: "warning",
    author: "System Admin",
    date: "2024-01-15",
    time: "10:30 AM",
    priority: "high",
    read: false,
  },
  {
    id: 2,
    title: "New Feature Release: Advanced Analytics",
    content:
      "We are excited to announce the release of our new Advanced Analytics dashboard. This feature provides deeper insights into your data with customizable reports and real-time metrics.",
    type: "success",
    author: "Product Team",
    date: "2024-01-14",
    time: "2:15 PM",
    priority: "medium",
    read: true,
  },
  {
    id: 3,
    title: "Security Update Available",
    content:
      "A new security update is available for all users. Please update your passwords and enable two-factor authentication if you haven't already done so.",
    type: "info",
    author: "Security Team",
    date: "2024-01-13",
    time: "9:45 AM",
    priority: "high",
    read: false,
  },
  {
    id: 4,
    title: "Welcome New Team Members",
    content:
      "Please join us in welcoming our new team members who joined this month. They bring valuable experience and will be working on exciting new projects.",
    type: "success",
    author: "HR Team",
    date: "2024-01-12",
    time: "11:20 AM",
    priority: "low",
    read: true,
  },
]

function getTypeIcon(type: string) {
  switch (type) {
    case "warning":
      return <AlertCircle className="h-4 w-4" />
    case "success":
      return <CheckCircle className="h-4 w-4" />
    case "info":
      return <Info className="h-4 w-4" />
    default:
      return <Bell className="h-4 w-4" />
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case "warning":
      return "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20"
    case "success":
      return "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20"
    case "info":
      return "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20"
    default:
      return "text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20"
  }
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case "high":
      return "destructive"
    case "medium":
      return "secondary"
    case "low":
      return "outline"
    default:
      return "secondary"
  }
}

export default function AnnouncementsPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
            <p className="text-muted-foreground">Stay updated with the latest news and updates</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Mark All Read
            </Button>
            <Button size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Subscribe
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{announcements.length}</div>
              <p className="text-xs text-muted-foreground">All announcements</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{announcements.filter((a) => !a.read).length}</div>
              <p className="text-xs text-muted-foreground">Need attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{announcements.filter((a) => a.priority === "high").length}</div>
              <p className="text-xs text-muted-foreground">Important updates</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {announcements.filter((a) => new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
              </div>
              <p className="text-xs text-muted-foreground">Recent posts</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement.id} className={`${!announcement.read ? "border-l-4 border-l-primary" : ""}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${getTypeColor(announcement.type)}`}>
                      {getTypeIcon(announcement.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{announcement.title}</CardTitle>
                        {!announcement.read && (
                          <Badge variant="secondary" className="text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Avatar className="h-4 w-4">
                            <AvatarFallback className="text-xs">
                              {announcement.author
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span>{announcement.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>
                            {announcement.date} at {announcement.time}
                          </span>
                        </div>
                        <Badge variant={getPriorityColor(announcement.priority) as any} className="text-xs">
                          {announcement.priority} priority
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    {announcement.read ? "Mark Unread" : "Mark Read"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{announcement.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
