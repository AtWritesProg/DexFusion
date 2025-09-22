import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ChevronDown, Search, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI: string;
  balance?: string;
}

interface TokenSelectorProps {
  selectedToken: Token | null;
  onTokenSelect: (token: Token) => void;
  otherToken?: Token | null;
}

export function TokenSelector({ selectedToken, onTokenSelect, otherToken }: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock popular tokens
  const popularTokens: Token[] = [
    {
      address: "0x...",
      symbol: "ETH",
      name: "Ethereum",
      decimals: 18,
      logoURI: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
      balance: "2.45"
    },
    {
      address: "0x...",
      symbol: "USDC",
      name: "USD Coin",
      decimals: 6,
      logoURI: "https://assets.coingecko.com/coins/images/6319/small/USD_Coin_icon.png",
      balance: "1,250.00"
    },
    {
      address: "0x...",
      symbol: "USDT",
      name: "Tether",
      decimals: 6,
      logoURI: "https://assets.coingecko.com/coins/images/325/small/Tether.png",
      balance: "0.00"
    },
    {
      address: "0x...",
      symbol: "DAI",
      name: "Dai Stablecoin",
      decimals: 18,
      logoURI: "https://assets.coingecko.com/coins/images/9956/small/4943.png",
      balance: "500.50"
    },
    {
      address: "0x...",
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      decimals: 8,
      logoURI: "https://assets.coingecko.com/coins/images/7598/small/wrapped_bitcoin_wbtc.png",
      balance: "0.05"
    }
  ];

  const filteredTokens = popularTokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTokenSelect = (token: Token) => {
    onTokenSelect(token);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "glass-button flex items-center space-x-2 px-3 py-2 h-auto",
            selectedToken ? "min-w-24" : "min-w-32"
          )}
        >
          {selectedToken ? (
            <>
              <img
                src={selectedToken.logoURI}
                alt={selectedToken.symbol}
                className="w-5 h-5 rounded-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://via.placeholder.com/20/8b5cf6/FFFFFF?text=${selectedToken.symbol[0]}`;
                }}
              />
              <span className="font-semibold">{selectedToken.symbol}</span>
            </>
          ) : (
            <span>Select Token</span>
          )}
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="glass-card border-white/20 max-w-md z-[60]">
        <DialogHeader>
          <DialogTitle>Select Token</DialogTitle>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or symbol"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass-card border-white/20"
          />
        </div>

        {/* Popular Tokens */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">Popular Tokens</span>
          </div>
          
          <div className="space-y-1 max-h-64 overflow-y-auto">
            {filteredTokens.map((token) => (
              <button
                key={token.address}
                onClick={() => handleTokenSelect(token)}
                disabled={otherToken?.address === token.address}
                className={cn(
                  "w-full p-3 rounded-lg glass-card border border-white/10 hover:border-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                  "flex items-center justify-between"
                )}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={token.logoURI}
                    alt={token.symbol}
                    className="w-8 h-8 rounded-full"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/32/8b5cf6/FFFFFF?text=${token.symbol[0]}`;
                    }}
                  />
                  <div className="text-left">
                    <div className="font-semibold">{token.symbol}</div>
                    <div className="text-sm text-muted-foreground">{token.name}</div>
                  </div>
                </div>
                
                {token.balance && (
                  <div className="text-right">
                    <div className="text-sm">{token.balance}</div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {filteredTokens.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No tokens found matching "{searchQuery}"
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}