import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ethers, BrowserProvider, Contract } from 'ethers';
import { CONTRACT_ADDRESSES, DEFAULT_CHAIN } from '@/config/contracts';
import DexFusionAggregatorABI from '@/contracts/DexFusionAggregator.json';
import LiquidityAnalyticsABI from '@/contracts/LiquidityAnalytics.json';
import { useToast } from '@/hooks/use-toast';

interface Web3ContextType {
  provider: BrowserProvider | null;
  signer: ethers.Signer | null;
  account: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  dexAggregatorContract: Contract | null;
  liquidityAnalyticsContract: Contract | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToSepolia: () => Promise<void>;
  chainId: number | null;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export function Web3Provider({ children }: { children: ReactNode }) {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainId, setChainId] = useState<number | null>(null);
  const [dexAggregatorContract, setDexAggregatorContract] = useState<Contract | null>(null);
  const [liquidityAnalyticsContract, setLiquidityAnalyticsContract] = useState<Contract | null>(null);
  const { toast } = useToast();

  // Initialize contracts when signer is available
  useEffect(() => {
    if (signer) {
      const dexContract = new Contract(
        CONTRACT_ADDRESSES.DEX_FUSION_AGGREGATOR,
        DexFusionAggregatorABI.abi,
        signer
      );
      
      const analyticsContract = new Contract(
        CONTRACT_ADDRESSES.LIQUIDITY_ANALYTICS,
        LiquidityAnalyticsABI.abi,
        signer
      );

      setDexAggregatorContract(dexContract);
      setLiquidityAnalyticsContract(analyticsContract);
    } else {
      setDexAggregatorContract(null);
      setLiquidityAnalyticsContract(null);
    }
  }, [signer]);

  // Check if wallet is already connected on page load
  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const provider = new BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const network = await provider.getNetwork();
          
          setProvider(provider);
          setSigner(signer);
          setAccount(accounts[0].address);
          setChainId(Number(network.chainId));
          setIsConnected(true);
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast({
        title: "Wallet Not Found",
        description: "Please install MetaMask or another Ethereum wallet",
        variant: "destructive",
      });
      return;
    }

    setIsConnecting(true);
    
    try {
      const provider = new BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();
      
      setProvider(provider);
      setSigner(signer);
      setAccount(address);
      setChainId(Number(network.chainId));
      setIsConnected(true);

      // Check if connected to correct network
      if (Number(network.chainId) !== DEFAULT_CHAIN.chainId) {
        toast({
          title: "Wrong Network",
          description: "Please switch to Sepolia testnet",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Wallet Connected",
          description: `Connected to ${address.slice(0, 6)}...${address.slice(-4)}`,
        });
      }
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setProvider(null);
    setSigner(null);
    setAccount(null);
    setChainId(null);
    setIsConnected(false);
    setDexAggregatorContract(null);
    setLiquidityAnalyticsContract(null);
    
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  const switchToSepolia = async () => {
    if (!window.ethereum || !provider) return;

    try {
      await provider.send("wallet_switchEthereumChain", [
        { chainId: `0x${DEFAULT_CHAIN.chainId.toString(16)}` }
      ]);
    } catch (error: any) {
      // Chain doesn't exist, add it
      if (error.code === 4902) {
        try {
          await provider.send("wallet_addEthereumChain", [
            {
              chainId: `0x${DEFAULT_CHAIN.chainId.toString(16)}`,
              chainName: DEFAULT_CHAIN.name,
              rpcUrls: [DEFAULT_CHAIN.rpcUrl],
              blockExplorerUrls: [DEFAULT_CHAIN.blockExplorer],
            }
          ]);
        } catch (addError) {
          console.error('Error adding network:', addError);
        }
      }
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          setAccount(accounts[0]);
        }
      };

      const handleChainChanged = (chainId: string) => {
        setChainId(parseInt(chainId, 16));
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  const value: Web3ContextType = {
    provider,
    signer,
    account,
    isConnected,
    isConnecting,
    dexAggregatorContract,
    liquidityAnalyticsContract,
    connectWallet,
    disconnectWallet,
    switchToSepolia,
    chainId,
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
}

// Declare ethereum on window
declare global {
  interface Window {
    ethereum?: any;
  }
}