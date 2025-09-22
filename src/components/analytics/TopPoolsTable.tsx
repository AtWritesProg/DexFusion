import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useMemo } from "react";

export function TopPoolsTable() {
  const pools = useMemo(() => [
    {
      token0: "ETH",
      token1: "USDC",
      dexName: "Uniswap V3",
      liquidity: "145200000",
      volume24h: "28400000",
      fees24h: "85200",
      apr: "12.5",
      isActive: true,
    },
    {
      token0: "WBTC",
      token1: "ETH",
      dexName: "Uniswap V3",
      liquidity: "98700000",
      volume24h: "18900000",
      fees24h: "56700",
      apr: "8.9",
      isActive: true,
    },
    {
      token0: "USDC",
      token1: "USDT",
      dexName: "Curve",
      liquidity: "234100000",
      volume24h: "45600000",
      fees24h: "13700",
      apr: "3.2",
      isActive: true,
    },
    {
      token0: "DAI",
      token1: "USDC",
      dexName: "Uniswap V2",
      liquidity: "67300000",
      volume24h: "12100000",
      fees24h: "36300",
      apr: "15.8",
      isActive: true,
    },
    {
      token0: "ETH",
      token1: "DAI",
      dexName: "SushiSwap",
      liquidity: "89400000",
      volume24h: "16200000",
      fees24h: "48900",
      apr: "11.2",
      isActive: true,
    },
  ], []);

  const formatUsd = (value: string) => {
    const num = Number(value);
    if (isNaN(num)) return value;
    if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(1)}B`;
    if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `$${(num / 1_000).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-transparent">
            <TableHead className="text-muted-foreground">Pool</TableHead>
            <TableHead className="text-muted-foreground">DEX</TableHead>
            <TableHead className="text-muted-foreground">Liquidity</TableHead>
            <TableHead className="text-muted-foreground">Volume 24h</TableHead>
            <TableHead className="text-muted-foreground">Fees 24h</TableHead>
            <TableHead className="text-muted-foreground">APR</TableHead>
            <TableHead className="text-muted-foreground">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pools.map((pool, index) => (
            <TableRow 
              key={index} 
              className="border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <TableCell>
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold">
                      {pool.token0[0]}
                    </div>
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-xs font-bold">
                      {pool.token1[0]}
                    </div>
                  </div>
                  <span className="font-semibold">{pool.token0}/{pool.token1}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="glass-button">
                  {pool.dexName}
                </Badge>
              </TableCell>
              <TableCell className="font-semibold">{formatUsd(pool.liquidity)}</TableCell>
              <TableCell>{formatUsd(pool.volume24h)}</TableCell>
              <TableCell className="text-success">{formatUsd(pool.fees24h)}</TableCell>
              <TableCell className="font-semibold text-success">{Number(pool.apr).toFixed(2)}%</TableCell>
              <TableCell>
                <div className="flex items-center space-x-1">
                  {pool.isActive ? (
                    <TrendingUp className="w-4 h-4 text-success" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-destructive" />
                  )}
                  <span className={pool.isActive ? "text-success" : "text-destructive"}>
                    {pool.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}