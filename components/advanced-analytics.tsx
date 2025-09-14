"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, Target, Zap, AlertTriangle, CheckCircle } from "lucide-react"

// Advanced analytics data
const kpiData = [
  {
    name: "Customer Acquisition Cost",
    value: "$45.20",
    target: "$40.00",
    status: "warning",
    change: "+12.5%",
    trend: "up",
  },
  {
    name: "Customer Lifetime Value",
    value: "$1,250",
    target: "$1,200",
    status: "success",
    change: "+8.3%",
    trend: "up",
  },
  {
    name: "Churn Rate",
    value: "2.1%",
    target: "2.5%",
    status: "success",
    change: "-0.4%",
    trend: "down",
  },
  {
    name: "Monthly Recurring Revenue",
    value: "$125,400",
    target: "$120,000",
    status: "success",
    change: "+15.2%",
    trend: "up",
  },
]

const performanceInsights = [
  {
    title: "Revenue Growth Acceleration",
    description: "Revenue growth has increased by 25% compared to last quarter",
    impact: "high",
    type: "positive",
  },
  {
    title: "User Engagement Decline",
    description: "Average session duration has decreased by 8% this week",
    impact: "medium",
    type: "negative",
  },
  {
    title: "Conversion Rate Optimization",
    description: "Landing page conversion rate improved by 12% after recent changes",
    impact: "high",
    type: "positive",
  },
  {
    title: "Mobile Traffic Surge",
    description: "Mobile traffic increased by 35% following mobile app launch",
    impact: "medium",
    type: "positive",
  },
]

export function AdvancedAnalytics() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "danger":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Target className="h-4 w-4 text-gray-500" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <Zap className="h-5 w-5" />
          Advanced Analytics
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Deep insights and key performance indicators
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="kpis" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="kpis">Key Performance Indicators</TabsTrigger>
            <TabsTrigger value="insights">Performance Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="kpis" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {kpiData.map((kpi) => {
                const TrendIcon = kpi.trend === "up" ? TrendingUp : TrendingDown
                const progress =
                  (Number.parseFloat(kpi.value.replace(/[^0-9.]/g, "")) /
                    Number.parseFloat(kpi.target.replace(/[^0-9.]/g, ""))) *
                  100

                return (
                  <div key={kpi.name} className="p-4 border border-border rounded-lg bg-background">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{kpi.name}</h4>
                      {getStatusIcon(kpi.status)}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-foreground">{kpi.value}</span>
                        <div className="flex items-center space-x-1 text-sm">
                          <TrendIcon className={`h-3 w-3 ${kpi.trend === "up" ? "text-green-500" : "text-red-500"}`} />
                          <span className={`font-medium ${kpi.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                            {kpi.change}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Target: {kpi.target}</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={Math.min(progress, 100)} className="h-2" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <div className="space-y-3">
              {performanceInsights.map((insight, index) => (
                <div key={index} className="p-4 border border-border rounded-lg bg-background">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-foreground">{insight.title}</h4>
                        <Badge className={getImpactColor(insight.impact)}>{insight.impact} impact</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                    <div className="ml-4">
                      {insight.type === "positive" ? (
                        <TrendingUp className="h-5 w-5 text-green-500" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-500" />
                      )}
                    </div>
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
