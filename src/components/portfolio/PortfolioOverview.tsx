import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Wallet, History, Calculator, Eye } from "lucide-react";
import { TokenBalances } from "./TokenBalances";
import { TransactionHistory } from "./TransactionHistory";
import { ImpermanentLossCalculator } from "./ImpermanentLossCalculator";

export function PortfolioOverview() {
  const portfolioStats = [
    {
      title: "Total Portfolio Value",
      value: "$12,458.32",
      change: "+$1,245.67 (11.2%)",
      trend: "up",
      icon: Wallet,
    },
    {
      title: "24h P&L",
      value: "+$234.56",
      change: "+2.1%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "Total Swaps",
      value: "147",
      change: "This month",
      trend: "neutral",
      icon: History,
    },
    {
      title: "Gas Fees Paid",
      value: "$567.89",
      change: "This month",
      trend: "neutral",
      icon: Calculator,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {portfolioStats.map((stat, index) => (
          <Card key={index} className="glass-card border-white/20 p-6 animate-slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <div className="flex items-center space-x-1 mt-2">
                  {stat.trend === "up" && <TrendingUp className="w-4 h-4 text-success" />}
                  {stat.trend === "down" && <TrendingDown className="w-4 h-4 text-destructive" />}
                  {stat.trend === "neutral" && <Eye className="w-4 h-4 text-muted-foreground" />}
                  <span className={`text-xs ${
                    stat.trend === "up" ? "text-success" : 
                    stat.trend === "down" ? "text-destructive" : 
                    "text-muted-foreground"
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/20 glow-primary">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Balances */}
        <div className="lg:col-span-2">
          <Card className="glass-card border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Token Balances</h3>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="glass-button">
                  Live Prices
                </Badge>
                <Button variant="ghost" size="sm" className="glass-button">
                  <Eye className="w-4 h-4 mr-2" />
                  Hide Small Balances
                </Button>
              </div>
            </div>
            <TokenBalances />
          </Card>
        </div>

        {/* Impermanent Loss Calculator */}
        <div>
          <Card className="glass-card border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">IL Calculator</h3>
              <Calculator className="w-5 h-5 text-primary" />
            </div>
            <ImpermanentLossCalculator />
          </Card>
        </div>
      </div>

      {/* Transaction History */}
      <Card className="glass-card border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Recent Transactions</h3>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="glass-button">
              Last 30 days
            </Badge>
            <Button variant="ghost" size="sm" className="glass-button">
              Export CSV
            </Button>
          </div>
        </div>
        <TransactionHistory />
      </Card>
    </div>
  );
}