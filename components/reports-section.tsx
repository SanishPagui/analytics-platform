"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Download,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  Plus,
  Eye,
  Share,
} from "lucide-react"

// Sample reports data
const recentReports = [
  {
    id: 1,
    title: "Monthly Revenue Analysis",
    description: "Comprehensive revenue breakdown and trends",
    status: "completed",
    createdAt: "2024-01-15",
    type: "revenue",
    progress: 100,
  },
  {
    id: 2,
    title: "User Engagement Report",
    description: "User behavior and engagement metrics",
    status: "in-progress",
    createdAt: "2024-01-14",
    type: "users",
    progress: 75,
  },
  {
    id: 3,
    title: "Q4 Performance Summary",
    description: "Quarterly performance overview",
    status: "scheduled",
    createdAt: "2024-01-13",
    type: "performance",
    progress: 0,
  },
]

const reportTemplates = [
  {
    id: 1,
    name: "Revenue Dashboard",
    description: "Track revenue metrics and trends",
    icon: DollarSign,
    category: "Financial",
  },
  {
    id: 2,
    name: "User Analytics",
    description: "Monitor user behavior and engagement",
    icon: Users,
    category: "User Insights",
  },
  {
    id: 3,
    name: "Performance Overview",
    description: "Overall business performance metrics",
    icon: TrendingUp,
    category: "Performance",
  },
  {
    id: 4,
    name: "Traffic Analysis",
    description: "Website traffic and conversion data",
    icon: BarChart3,
    category: "Marketing",
  },
]

const scheduledReports = [
  {
    id: 1,
    name: "Weekly Sales Report",
    frequency: "Weekly",
    nextRun: "2024-01-22",
    recipients: 5,
  },
  {
    id: 2,
    name: "Monthly User Growth",
    frequency: "Monthly",
    nextRun: "2024-02-01",
    recipients: 3,
  },
  {
    id: 3,
    name: "Daily Performance Metrics",
    frequency: "Daily",
    nextRun: "2024-01-16",
    recipients: 8,
  },
]

export function ReportsSection() {
  const [activeTab, setActiveTab] = useState("recent")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "scheduled":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <FileText className="h-5 w-5" />
              Reports & Analytics
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Generate, schedule, and manage your business reports
            </CardDescription>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="recent">Recent Reports</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="space-y-4">
            <div className="grid gap-4">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-background"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{report.title}</h4>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center">
                          <Calendar className="mr-1 h-3 w-3" />
                          {report.createdAt}
                        </span>
                      </div>
                      {report.status === "in-progress" && (
                        <div className="mt-2">
                          <Progress value={report.progress} className="w-32" />
                          <span className="text-xs text-muted-foreground">{report.progress}% complete</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {reportTemplates.map((template) => {
                const Icon = template.icon
                return (
                  <div
                    key={template.id}
                    className="p-4 border border-border rounded-lg bg-background hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{template.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                        <Badge variant="secondary" className="mt-2">
                          {template.category}
                        </Badge>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-transparent" variant="outline">
                      Use Template
                    </Button>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="scheduled" className="space-y-4">
            <div className="grid gap-4">
              {scheduledReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-background"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{report.name}</h4>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-sm text-muted-foreground">Frequency: {report.frequency}</span>
                        <span className="text-sm text-muted-foreground">Next run: {report.nextRun}</span>
                        <span className="text-sm text-muted-foreground">Recipients: {report.recipients}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      Run Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
