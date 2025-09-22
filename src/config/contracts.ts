// Contract addresses and configuration
export const CONTRACT_ADDRESSES = {
  // Sepolia testnet addresses from deployment
  DEX_FUSION_AGGREGATOR: "0x73a61b847b030a2f84cb6dd59c6a6dc59adcb6f4",
  LIQUIDITY_ANALYTICS: "0xfb45bcc417a72ad5c6877c6359869f5c9d21c2dd",
} as const;

export const CHAIN_CONFIG = {
  SEPOLIA: {
    chainId: 11155111,
    name: "Sepolia",
    rpcUrl: "https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161",
    blockExplorer: "https://sepolia.etherscan.io",
  },
} as const;

export const DEFAULT_CHAIN = CHAIN_CONFIG.SEPOLIA;