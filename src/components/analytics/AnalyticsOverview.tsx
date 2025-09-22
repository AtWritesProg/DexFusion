import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3, Users } from "lucide-react";
import { VolumeChart } from "./VolumeChart";
import { TopPoolsTable } from "./TopPoolsTable";

export function AnalyticsOverview() {
  const metrics = [
    {
      title: "Total Volume (24h)",
      value: "$145.2M",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Total Liquidity",
      value: "$2.8B",
      change: "+5.8%",
      trend: "up",
      icon: Activity,
    },
    {
      title: "Active Pools",
      value: "1,247",
      change: "+23",
      trend: "up",
      icon: BarChart3,
    },
    {
      title: "Unique Users (24h)",
      value: "15,632",
      change: "-2.1%",
      trend: "down",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="glass-card border-white/20 p-6 animate-slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{metric.title}</p>
                <p className="text-2xl font-bold mt-1">{metric.value}</p>
                <div className="flex items-center space-x-1 mt-2">
                  {metric.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-success" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-destructive" />
                  )}
                  <Badge
                    variant={metric.trend === "up" ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {metric.change}
                  </Badge>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/20 glow-primary">
                <metric.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume Chart */}
        <Card className="glass-card border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">24h Volume Trend</h3>
            <Badge variant="outline" className="glass-button">
              Last 24 hours
            </Badge>
          </div>
          <VolumeChart />
        </Card>

        {/* Liquidity Chart */}
        <Card className="glass-card border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Liquidity Distribution</h3>
            <Badge variant="outline" className="glass-button">
              All Pools
            </Badge>
          </div>
          <div className="space-y-4">
            {[
              { dex: "Uniswap V3", percentage: 45, value: "$1.26B", color: "bg-primary" },
              { dex: "Uniswap V2", percentage: 28, value: "$784M", color: "bg-accent" },
              { dex: "SushiSwap", percentage: 15, value: "$420M", color: "bg-success" },
              { dex: "Curve", percentage: 8, value: "$224M", color: "bg-warning" },
              { dex: "Others", percentage: 4, value: "$112M", color: "bg-muted" },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.dex}</span>
                  <span className="text-muted-foreground">{item.value} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${item.color} transition-all duration-1000`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Pools Table */}
      <Card className="glass-card border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Top Pools by Liquidity</h3>
          <Badge variant="outline" className="glass-button">
            Live Data
          </Badge>
        </div>
        <TopPoolsTable />
      </Card>
    </div>
  );
}