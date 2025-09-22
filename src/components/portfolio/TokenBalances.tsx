import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useState, useEffect } from "react";
import { coinGeckoApi } from "../../services/api";

export function TokenBalances() {
  const mockBalances = [
    {
      token: "ETH",
      name: "Ethereum",
      balance: "2.4567",
      price: "$1,856.42",
      value: "$4,560.23",
      change: "+5.2%",
      trend: "up",
      logo: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
    },
    {
      token: "USDC",
      name: "USD Coin",
      balance: "1,250.00",
      price: "$1.00",
      value: "$1,250.00",
      change: "0.0%",
      trend: "neutral",
      logo: "https://assets.coingecko.com/coins/images/6319/small/USD_Coin_icon.png",
    },
    {
      token: "WBTC",
      name: "Wrapped Bitcoin",
      balance: "0.0523",
      price: "$27,345.67",
      value: "$1,430.18",
      change: "+3.8%",
      trend: "up",
      logo: "https://assets.coingecko.com/coins/images/7598/small/wrapped_bitcoin_wbtc.png",
    },
    {
      token: "DAI",
      name: "Dai Stablecoin",
      balance: "500.50",
      price: "$1.00",
      value: "$500.50",
      change: "-0.1%",
      trend: "down",
      logo: "https://assets.coingecko.com/coins/images/9956/small/4943.png",
    },
    {
      token: "UNI",
      name: "Uniswap",
      balance: "45.23",
      price: "$6.78",
      value: "$306.66",
      change: "-2.4%",
      trend: "down",
      logo: "https://assets.coingecko.com/coins/images/12504/small/uniswap-uni.png",
    },
  ];

  const [balances, setBalances] = useState(mockBalances);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTokenPrices = async () => {
      try {
        const prices = await coinGeckoApi.getTokenPrices(['ethereum', 'usd-coin', 'wrapped-bitcoin', 'dai', 'uniswap']);
        
        // Update token prices with real data
        const updatedBalances = mockBalances.map(balance => {
          let priceKey = 'ethereum';
          if (balance.token === 'USDC') priceKey = 'usd-coin';
          if (balance.token === 'WBTC') priceKey = 'wrapped-bitcoin';
          if (balance.token === 'DAI') priceKey = 'dai';
          if (balance.token === 'UNI') priceKey = 'uniswap';
          
          const priceData = prices[priceKey];
          if (priceData) {
            const numBalance = parseFloat(balance.balance.replace(',', ''));
            const newValue = numBalance * priceData.usd;
            return {
              ...balance,
              price: `$${priceData.usd.toLocaleString()}`,
              value: `$${newValue.toFixed(2)}`,
              change: `${priceData.usd_24h_change > 0 ? '+' : ''}${priceData.usd_24h_change.toFixed(1)}%`,
              trend: priceData.usd_24h_change > 0 ? 'up' : priceData.usd_24h_change < 0 ? 'down' : 'neutral'
            };
          }
          return balance;
        });
        setBalances(updatedBalances);
      } catch (error) {
        console.error('Error fetching token prices:', error);
        setBalances(mockBalances);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTokenPrices();
  }, []);

  const totalValue = balances.reduce((sum, balance) => {
    return sum + parseFloat(balance.value.replace("$", "").replace(",", ""));
  }, 0);

  return (
    <div className="space-y-4">
      {/* Total Value */}
      <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
          <p className="text-3xl font-bold text-primary">${totalValue.toLocaleString()}</p>
        </div>
      </div>

      {/* Balances Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-muted-foreground">Asset</TableHead>
              <TableHead className="text-muted-foreground">Balance</TableHead>
              <TableHead className="text-muted-foreground">Price</TableHead>
              <TableHead className="text-muted-foreground">Value</TableHead>
              <TableHead className="text-muted-foreground">24h Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {balances.map((balance, index) => (
              <TableRow 
                key={index} 
                className="border-white/10 hover:bg-white/5 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <img
                      src={balance.logo}
                      alt={balance.token}
                      className="w-8 h-8 rounded-full"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/32/8b5cf6/FFFFFF?text=${balance.token[0]}`;
                      }}
                    />
                    <div>
                      <div className="font-semibold">{balance.token}</div>
                      <div className="text-sm text-muted-foreground">{balance.name}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-medium">{balance.balance}</TableCell>
                <TableCell>{balance.price}</TableCell>
                <TableCell className="font-semibold">{balance.value}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    {balance.trend === "up" && <TrendingUp className="w-4 h-4 text-success" />}
                    {balance.trend === "down" && <TrendingDown className="w-4 h-4 text-destructive" />}
                    <span className={
                      balance.trend === "up" ? "text-success" : 
                      balance.trend === "down" ? "text-destructive" : 
                      "text-muted-foreground"
                    }>
                      {balance.change}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}