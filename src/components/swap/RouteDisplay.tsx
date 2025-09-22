import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Fuel } from "lucide-react";
import { useContractService } from "@/services/contractService";

interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI: string;
  balance?: string;
}

interface Route {
  dex: string;
  rate: string; // toToken per 1 fromToken
  gasEstimate: string;
  impact: string;
  fee: string;
  amountOut: string;
}

interface RouteDisplayProps {
  fromToken: Token;
  toToken: Token;
  fromAmount: string;
  onRouteUpdate: (amount: string) => void;
}

export function RouteDisplay({ fromToken, toToken, fromAmount, onRouteUpdate }: RouteDisplayProps) {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [bestRoute, setBestRoute] = useState<Route | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const contractService = useContractService();

  useEffect(() => {
    if (fromToken && toToken && fromAmount) {
      fetchRoutes();
    }
  }, [fromToken, toToken, fromAmount]);

  const fetchRoutes = async () => {
    setIsLoading(true);
    try {
      const quotes = await contractService.getAllQuotes(
        fromToken.address,
        toToken.address,
        fromAmount
      );

      const parsedRoutes: Route[] = quotes.map((q) => {
        const amountInNum = Number(fromAmount || "0");
        const amountOutNum = Number(q.amountOut || "0");
        const rate = amountInNum > 0 ? (amountOutNum / amountInNum).toString() : "0";
        return {
          dex: q.dexName,
          rate,
          gasEstimate: q.gasEstimate?.toString?.() ?? "",
          impact: "-",
          fee: q.fee?.toString?.() ?? "",
          amountOut: q.amountOut,
        };
      });

      // Pick best by highest amountOut
      const best = parsedRoutes.reduce<Route | null>((acc, r) => {
        if (!acc) return r;
        return Number(r.amountOut) > Number(acc.amountOut) ? r : acc;
      }, null);

      setRoutes(parsedRoutes);
      setBestRoute(best);

      if (best) {
        onRouteUpdate(Number(best.amountOut).toFixed(6));
      }
    } catch (error) {
      // In case contracts are not initialized or call fails
      setRoutes([]);
      setBestRoute(null);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Card className="glass-card border-white/20 p-4">
        <div className="flex items-center justify-center space-x-2 py-4">
          <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          <span className="text-sm text-muted-foreground">Finding best route...</span>
        </div>
      </Card>
    );
  }

  if (!bestRoute) return null;

  return (
    <div className="space-y-3">
      {/* Best Route */}
      <Card className="glass-card border-primary/30 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="font-semibold text-success">Best Route</span>
            <Badge variant="secondary" className="text-xs">
              Save ${(parseFloat(bestRoute.gasEstimate.slice(1)) - parseFloat(routes[1]?.gasEstimate.slice(1) || "0")).toFixed(2)}
            </Badge>
          </div>
          <span className="text-sm font-medium">{bestRoute.dex}</span>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground flex items-center space-x-1">
              <TrendingUp className="w-3 h-3" />
              <span>Rate</span>
            </div>
            <div className="font-semibold">
              1 {fromToken.symbol} = {bestRoute.rate} {toToken.symbol}
            </div>
          </div>
          
          <div>
            <div className="text-muted-foreground flex items-center space-x-1">
              <Fuel className="w-3 h-3" />
              <span>Gas</span>
            </div>
            <div className="font-semibold">{bestRoute.gasEstimate}</div>
          </div>
          
          <div>
            <div className="text-muted-foreground flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Impact</span>
            </div>
            <div className="font-semibold text-success">{bestRoute.impact}</div>
          </div>
        </div>
      </Card>

      {/* Alternative Routes */}
      {routes.length > 1 && (
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground">Alternative Routes</div>
          {routes.slice(1).map((route, index) => (
            <Card key={index} className="glass-card border-white/10 p-3 hover:border-white/20 transition-colors cursor-pointer">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{route.dex}</span>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>Rate: {route.rate}</span>
                  <span>Gas: {route.gasEstimate}</span>
                  <span>Impact: {route.impact}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}