import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TokenSelector } from "./TokenSelector";
import { RouteDisplay } from "./RouteDisplay";
import { SwapSettings } from "./SwapSettings";
import { ArrowUpDown, Settings, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI: string;
  balance?: string;
}

export function SwapInterface() {
  const [fromToken, setFromToken] = useState<Token | null>(null);
  const [toToken, setToToken] = useState<Token | null>(null);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { toast } = useToast();

  const handleFlipTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleMaxClick = () => {
    if (fromToken?.balance) {
      setFromAmount(fromToken.balance);
    }
  };

  const handleSwap = async () => {
    if (!fromToken || !toToken || !fromAmount) {
      toast({
        title: "Invalid Swap",
        description: "Please select tokens and enter an amount",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate swap execution
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Swap Successful",
        description: `Swapped ${fromAmount} ${fromToken.symbol} for ${toAmount} ${toToken.symbol}`,
      });
      
      // Reset form
      setFromAmount("");
      setToAmount("");
    } catch (error) {
      toast({
        title: "Swap Failed",
        description: "Transaction failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      <Card className="glass-card border-white/20 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Swap Tokens</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSettings(!showSettings)}
            className="glass-button p-2"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>

        {/* Settings */}
        {showSettings && (
          <div className="mb-6">
            <SwapSettings />
          </div>
        )}

        {/* From Token */}
        <div className="space-y-2 mb-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">From</span>
            {fromToken?.balance && (
              <span className="text-muted-foreground">
                Balance: {fromToken.balance}
              </span>
            )}
          </div>
          <div className="glass-card border border-white/10 rounded-lg p-4">
            <div className="flex items-center justify-between gap-2">
              <input
                type="number"
                placeholder="0.00"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent text-2xl font-semibold outline-none flex-1 min-w-0"
              />
              <div className="flex items-center space-x-2 shrink-0">
                {fromToken?.balance && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleMaxClick}
                    className="text-primary hover:text-primary/80 h-6 px-2 text-xs"
                  >
                    MAX
                  </Button>
                )}
                <TokenSelector
                  selectedToken={fromToken}
                  onTokenSelect={setFromToken}
                  otherToken={toToken}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Flip Button */}
        <div className="flex justify-center my-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFlipTokens}
            className="glass-button rounded-full p-2 hover:rotate-180 transition-transform duration-300"
          >
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>

        {/* To Token */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">To</span>
            {toToken?.balance && (
              <span className="text-muted-foreground">
                Balance: {toToken.balance}
              </span>
            )}
          </div>
          <div className="glass-card border border-white/10 rounded-lg p-4">
            <div className="flex items-center justify-between gap-2">
              <input
                type="number"
                placeholder="0.00"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                className="bg-transparent text-2xl font-semibold outline-none flex-1 min-w-0"
                readOnly
              />
              <div className="shrink-0">
                <TokenSelector
                  selectedToken={toToken}
                  onTokenSelect={setToToken}
                  otherToken={fromToken}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Route Display */}
        {fromToken && toToken && fromAmount && (
          <div className="mb-6">
            <RouteDisplay
              fromToken={fromToken}
              toToken={toToken}
              fromAmount={fromAmount}
              onRouteUpdate={setToAmount}
            />
          </div>
        )}

        {/* Swap Button */}
        <Button
          onClick={handleSwap}
          disabled={!fromToken || !toToken || !fromAmount || isLoading}
          className={cn(
            "w-full h-12 text-lg font-semibold transition-all duration-200",
            "glow-hover",
            isLoading && "animate-pulse-glow"
          )}
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Swapping...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Swap</span>
            </div>
          )}
        </Button>
      </Card>
    </div>
  );
}