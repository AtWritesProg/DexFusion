import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Wallet, ChevronRight } from "lucide-react";
import { useWeb3 } from "@/contexts/Web3Context";

interface ConnectWalletProps {
  onConnect?: () => void;
  onDisconnect?: () => void;
}

export function ConnectWallet({ onConnect, onDisconnect }: ConnectWalletProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { connectWallet, isConnecting, isConnected, account, disconnectWallet } = useWeb3();

  const walletOptions = [
    {
      name: "MetaMask",
      icon: "🦊",
      description: "Connect using browser wallet",
      available: typeof window !== "undefined" && !!(window as any).ethereum,
    },
    {
      name: "WalletConnect",
      icon: "🔗",
      description: "Connect using WalletConnect",
      available: true,
    },
    {
      name: "Coinbase Wallet",
      icon: "🔵",
      description: "Connect using Coinbase Wallet",
      available: true,
    },
  ];

  const handleWalletConnect = async (walletName: string) => {
    try {
      await connectWallet();
      onConnect?.();
      setIsOpen(false);
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    onDisconnect?.();
  };

  if (isConnected && account) {
    return (
      <Button 
        onClick={handleDisconnect}
        className="glass-button glow-hover font-semibold"
        size="sm"
      >
        <Wallet className="w-4 h-4 mr-2" />
        {`${account.slice(0, 6)}...${account.slice(-4)}`}
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          className="glass-button glow-hover font-semibold"
          size="sm"
        >
          <Wallet className="w-4 h-4 mr-2" />
          Connect Wallet
        </Button>
      </DialogTrigger>
      
      <DialogContent className="glass-card border-white/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">
            Connect Wallet
          </DialogTitle>
          <p className="text-muted-foreground text-center text-sm">
            Choose your preferred wallet to connect to DexFusion
          </p>
        </DialogHeader>

        <div className="space-y-3 mt-6">
          {walletOptions.map((wallet) => (
            <button
              key={wallet.name}
              onClick={() => handleWalletConnect(wallet.name)}
              disabled={!wallet.available || isConnecting}
              className="w-full p-4 rounded-lg glass-card border border-white/10 hover:border-primary/30 transition-all duration-200 group disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{wallet.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold">{wallet.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {wallet.description}
                    </div>
                  </div>
                </div>
                
                {wallet.available && (
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                )}
              </div>
              
              {!wallet.available && (
                <div className="text-xs text-muted-foreground mt-2">
                  Not available
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-muted">
          <p className="text-xs text-muted-foreground text-center">
            By connecting a wallet, you agree to DexFusion's Terms of Service and
            acknowledge that you have read and understand the protocol risks.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}