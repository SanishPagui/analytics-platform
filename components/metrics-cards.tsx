import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Eye } from "lucide-react"
import { LineChart, Line, ResponsiveContainer } from "recharts"

const revenueChartData = [
  { value: 4000 },
  { value: 3000 },
  { value: 5000 },
  { value: 4500 },
  { value: 6000 },
  { value: 5500 },
  { value: 7000 },
]

const usersChartData = [
  { value: 2000 },
  { value: 2100 },
  { value: 2050 },
  { value: 2200 },
  { value: 2300 },
  { value: 2250 },
  { value: 2350 },
]

const salesChartData = [
  { value: 10000 },
  { value: 11000 },
  { value: 10500 },
  { value: 12000 },
  { value: 12500 },
  { value: 12200 },
  { value: 12234 },
]

const viewsChartData = [
  { value: 580000 },
  { value: 570000 },
  { value: 575000 },
  { value: 572000 },
  { value: 568000 },
  { value: 571000 },
  { value: 573291 },
]

const metrics = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    chartData: revenueChartData,
    description: "vs last month",
    target: "$50,000",
    progress: 90.5,
  },
  {
    title: "Active Users",
    value: "2,350",
    change: "+180.1%",
    trend: "up",
    icon: Users,
    chartData: usersChartData,
    description: "vs last month",
    target: "2,500",
    progress: 94.0,
  },
  {
    title: "Sales",
    value: "+12,234",
    change: "+19%",
    trend: "up",
    icon: ShoppingCart,
    chartData: salesChartData,
    description: "vs last month",
    target: "13,000",
    progress: 94.1,
  },
  {
    title: "Page Views",
    value: "573,291",
    change: "-4.3%",
    trend: "down",
    icon: Eye,
    chartData: viewsChartData,
    description: "vs last month",
    target: "600,000",
    progress: 95.5,
  },
]

export function MetricsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown

        return (
          <Card key={metric.title} className="bg-card border-border hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-1 text-xs">
                  <TrendIcon className={`h-3 w-3 ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`} />
                  <span className={`font-medium ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {metric.change}
                  </span>
                  <span className="text-muted-foreground">{metric.description}</span>
                </div>
              </div>

              <div className="mt-3 h-[40px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metric.chartData}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke={metric.trend === "up" ? "#10b981" : "#ef4444"}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress to target</span>
                  <span>{metric.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      metric.trend === "up" ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{ width: `${metric.progress}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">Target: {metric.target}</div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
