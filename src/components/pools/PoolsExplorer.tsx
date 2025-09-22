import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Plus, Minus, TrendingUp, TrendingDown } from "lucide-react";
// import { TopPoolsTable } from "@/components/analytics/TopPoolsTable";

export function PoolsExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDex, setSelectedDex] = useState("all");

  const dexOptions = [
    { value: "all", label: "All DEXs" },
    { value: "uniswap-v3", label: "Uniswap V3" },
    { value: "uniswap-v2", label: "Uniswap V2" },
    { value: "sushiswap", label: "SushiSwap" },
    { value: "curve", label: "Curve" },
  ];

  const pools = [
    {
      pair: "ETH/USDC",
      dex: "Uniswap V3",
      fee: "0.3%",
      liquidity: "$145.2M",
      volume24h: "$28.4M",
      fees24h: "$85.2K",
      apr: "12.5%",
      change: "+5.2%",
      trend: "up",
      myLiquidity: "$2,450.00",
      isLiquidityProvider: true,
    },
    {
      pair: "WBTC/ETH",
      dex: "Uniswap V3",
      fee: "0.3%",
      liquidity: "$98.7M",
      volume24h: "$18.9M",
      fees24h: "$56.7K",
      apr: "8.9%",
      change: "+2.1%",
      trend: "up",
      myLiquidity: null,
      isLiquidityProvider: false,
    },
    {
      pair: "USDC/USDT",
      dex: "Curve",
      fee: "0.04%",
      liquidity: "$234.1M",
      volume24h: "$45.6M",
      fees24h: "$18.2K",
      apr: "3.2%",
      change: "-0.5%",
      trend: "down",
      myLiquidity: "$890.50",
      isLiquidityProvider: true,
    },
    {
      pair: "DAI/USDC",
      dex: "Uniswap V2",
      fee: "0.3%",
      liquidity: "$67.3M",
      volume24h: "$12.1M",
      fees24h: "$36.3K",
      apr: "15.8%",
      change: "+8.7%",
      trend: "up",
      myLiquidity: null,
      isLiquidityProvider: false,
    },
    {
      pair: "ETH/DAI",
      dex: "SushiSwap",
      fee: "0.25%",
      liquidity: "$89.4M",
      volume24h: "$16.2M",
      fees24h: "$40.5K",
      apr: "11.2%",
      change: "+3.4%",
      trend: "up",
      myLiquidity: null,
      isLiquidityProvider: false,
    },
  ];

  const filteredPools = pools.filter((pool) => {
    const matchesSearch = pool.pair.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDex = selectedDex === "all" || pool.dex.toLowerCase().includes(selectedDex.replace("-", " "));
    return matchesSearch && matchesDex;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Liquidity Pools</h2>
          <p className="text-muted-foreground">Explore and manage liquidity positions across multiple DEXs</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="glass-button">
            {filteredPools.length} Pools
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card className="glass-card border-white/20 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search pools by token pair..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 glass-card border-white/20"
            />
          </div>

          {/* DEX Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex space-x-1">
              {dexOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={selectedDex === option.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDex(option.value)}
                  className="glass-button text-xs"
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Pools Table */}
      <Card className="glass-card border-white/20 p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-muted-foreground">Pool</TableHead>
                <TableHead className="text-muted-foreground">DEX</TableHead>
                <TableHead className="text-muted-foreground">Fee</TableHead>
                <TableHead className="text-muted-foreground">Liquidity</TableHead>
                <TableHead className="text-muted-foreground">Volume 24h</TableHead>
                <TableHead className="text-muted-foreground">Fees 24h</TableHead>
                <TableHead className="text-muted-foreground">APR</TableHead>
                <TableHead className="text-muted-foreground">My Liquidity</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPools.map((pool, index) => (
                <TableRow 
                  key={index} 
                  className="border-white/10 hover:bg-white/5 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="flex -space-x-1">
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold">
                          {pool.pair.split('/')[0][0]}
                        </div>
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-xs font-bold">
                          {pool.pair.split('/')[1][0]}
                        </div>
                      </div>
                      <span className="font-semibold">{pool.pair}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="glass-button">
                      {pool.dex}
                    </Badge>
                  </TableCell>
                  <TableCell>{pool.fee}</TableCell>
                  <TableCell className="font-semibold">{pool.liquidity}</TableCell>
                  <TableCell>{pool.volume24h}</TableCell>
                  <TableCell className="text-success">{pool.fees24h}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {pool.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-success" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-destructive" />
                      )}
                      <span className="font-semibold text-success">{pool.apr}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {pool.isLiquidityProvider ? (
                      <span className="font-semibold text-primary">{pool.myLiquidity}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {pool.isLiquidityProvider ? (
                        <>
                          <Button variant="ghost" size="sm" className="glass-button p-2">
                            <Plus className="w-4 h-4 text-success" />
                          </Button>
                          <Button variant="ghost" size="sm" className="glass-button p-2">
                            <Minus className="w-4 h-4 text-destructive" />
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" className="glass-button">
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Top Pools by Liquidity removed per request */}

      {filteredPools.length === 0 && (
        <Card className="glass-card border-white/20 p-12">
          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2">No pools found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or DEX filter
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}