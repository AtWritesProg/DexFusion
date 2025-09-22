import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ConnectWallet } from "@/components/wallet/ConnectWallet";
import { Wallet, Activity, BarChart3, Folder, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ currentTab, onTabChange }: HeaderProps) {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress] = useState("0x1234...5678");
  const [ethBalance] = useState("2.45");

  const navItems = [
    { id: "swap", label: "Swap", icon: Activity },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "portfolio", label: "Portfolio", icon: Folder },
    { id: "pools", label: "Pools", icon: Settings },
  ];

  return (
    <header className="glass-card border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-primary glow-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold gradient-text">DexFusion</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200",
                  currentTab === item.id
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "hover:bg-white/5 text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            ))}
          </nav>

          {/* Wallet Section */}
          <div className="flex items-center space-x-3">
            {isWalletConnected ? (
              <div className="flex items-center space-x-3">
                <div className="text-right text-sm">
                  <div className="text-muted-foreground">ETH Balance</div>
                  <div className="font-semibold">{ethBalance} ETH</div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-button flex items-center space-x-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="hidden sm:inline">{walletAddress}</span>
                </Button>
              </div>
            ) : (
              <ConnectWallet
                onConnect={() => setIsWalletConnected(true)}
                onDisconnect={() => setIsWalletConnected(false)}
              />
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center space-y-1 px-2 py-2 rounded-lg",
                currentTab === item.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}