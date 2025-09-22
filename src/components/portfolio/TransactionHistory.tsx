import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ExternalLink, ArrowRight } from "lucide-react";

export function TransactionHistory() {
  const transactions = [
    {
      hash: "0x1234...5678",
      type: "Swap",
      from: "ETH",
      to: "USDC",
      fromAmount: "1.0",
      toAmount: "1,856.42",
      dex: "Uniswap V3",
      gasUsed: "$12.50",
      timestamp: "2 hours ago",
      status: "Completed",
    },
    {
      hash: "0xabcd...efgh",
      type: "Swap",
      from: "USDC",
      to: "WBTC",
      fromAmount: "500.00",
      toAmount: "0.0183",
      dex: "SushiSwap",
      gasUsed: "$8.75",
      timestamp: "5 hours ago",
      status: "Completed",
    },
    {
      hash: "0x9876...5432",
      type: "Swap",
      from: "DAI",
      to: "ETH",
      fromAmount: "200.00",
      toAmount: "0.1078",
      dex: "Uniswap V2",
      gasUsed: "$15.30",
      timestamp: "1 day ago",
      status: "Completed",
    },
    {
      hash: "0xfedd...1234",
      type: "Swap",
      from: "ETH",
      to: "UNI",
      fromAmount: "0.5",
      toAmount: "137.45",
      dex: "Uniswap V3",
      gasUsed: "$18.90",
      timestamp: "2 days ago",
      status: "Failed",
    },
    {
      hash: "0x5678...abcd",
      type: "Swap",
      from: "USDT",
      to: "DAI",
      fromAmount: "300.00",
      toAmount: "299.95",
      dex: "Curve",
      gasUsed: "$4.20",
      timestamp: "3 days ago",
      status: "Completed",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-success/20 text-success border-success/30">Completed</Badge>;
      case "Failed":
        return <Badge variant="destructive">Failed</Badge>;
      case "Pending":
        return <Badge className="bg-warning/20 text-warning border-warning/30">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-transparent">
            <TableHead className="text-muted-foreground">Transaction</TableHead>
            <TableHead className="text-muted-foreground">Type</TableHead>
            <TableHead className="text-muted-foreground">Assets</TableHead>
            <TableHead className="text-muted-foreground">DEX</TableHead>
            <TableHead className="text-muted-foreground">Gas</TableHead>
            <TableHead className="text-muted-foreground">Time</TableHead>
            <TableHead className="text-muted-foreground">Status</TableHead>
            <TableHead className="text-muted-foreground">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx, index) => (
            <TableRow 
              key={index} 
              className="border-white/10 hover:bg-white/5 transition-colors"
            >
              <TableCell>
                <div className="font-mono text-sm">
                  {tx.hash}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <ArrowUpDown className="w-4 h-4" />
                  <span>{tx.type}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <div className="text-sm">
                    <span className="font-medium">{tx.fromAmount} {tx.from}</span>
                    <ArrowRight className="w-3 h-3 mx-2 inline" />
                    <span className="font-medium">{tx.toAmount} {tx.to}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="glass-button">
                  {tx.dex}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{tx.gasUsed}</TableCell>
              <TableCell className="text-muted-foreground">{tx.timestamp}</TableCell>
              <TableCell>{getStatusBadge(tx.status)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" className="glass-button p-2">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}