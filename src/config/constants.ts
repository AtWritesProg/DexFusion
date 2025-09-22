// API Configuration
export const API_KEYS = {
  THE_GRAPH: 'e1f10930f75136d14f2d21041c569ecd',
  COINGECKO: 'CG-YH5WierMoVx6AEcG3D5ctEmr',
  ETHERSCAN: 'VZFDUWB3YGQ1YCDKTCU1D6DDSS'
};

// API Endpoints
export const API_ENDPOINTS = {
  COINGECKO_BASE: 'https://api.coingecko.com/api/v3',
  ETHERSCAN_BASE: 'https://api.etherscan.io/api',
  THE_GRAPH_BASE: 'https://api.thegraph.com/subgraphs/name'
};

// Popular tokens for DEX aggregation
export const POPULAR_TOKENS = [
  {
    address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    symbol: 'WETH',
    name: 'Wrapped Ether',
    decimals: 18,
    logoURI: 'https://tokens.1inch.io/0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2.png'
  },
  {
    address: '0xA0b86a33E6441b8435b662763c41fcb6954EC5FF',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    logoURI: 'https://tokens.1inch.io/0xa0b86a33e6441b8435b662763c41fcb6954ec5ff.png'
  },
  {
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
    logoURI: 'https://tokens.1inch.io/0xdac17f958d2ee523a2206206994597c13d831ec7.png'
  }
];