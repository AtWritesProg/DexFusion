import { API_KEYS, API_ENDPOINTS } from '../config/constants';

// CoinGecko API service
export const coinGeckoApi = {
  async getTokenPrices(tokenIds: string[]) {
    const response = await fetch(
      `${API_ENDPOINTS.COINGECKO_BASE}/simple/price?ids=${tokenIds.join(',')}&vs_currencies=usd&include_24hr_change=true`,
      {
        headers: {
          'x-cg-demo-api-key': API_KEYS.COINGECKO
        }
      }
    );
    return response.json();
  },

  async getMarketData() {
    const response = await fetch(
      `${API_ENDPOINTS.COINGECKO_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1`,
      {
        headers: {
          'x-cg-demo-api-key': API_KEYS.COINGECKO
        }
      }
    );
    return response.json();
  }
};

// Etherscan API service
export const etherscanApi = {
  async getTokenBalance(address: string, contractAddress: string) {
    const response = await fetch(
      `${API_ENDPOINTS.ETHERSCAN_BASE}?module=account&action=tokenbalance&contractaddress=${contractAddress}&address=${address}&tag=latest&apikey=${API_KEYS.ETHERSCAN}`
    );
    return response.json();
  },

  async getEthBalance(address: string) {
    const response = await fetch(
      `${API_ENDPOINTS.ETHERSCAN_BASE}?module=account&action=balance&address=${address}&tag=latest&apikey=${API_KEYS.ETHERSCAN}`
    );
    return response.json();
  }
};

// Mock DEX aggregation service (would integrate with actual DEX APIs)
export const dexAggregatorApi = {
  async getBestRoute(fromToken: string, toToken: string, amount: string) {
    // This would integrate with actual DEX aggregators like 1inch, Paraswap, etc.
    return {
      bestRoute: {
        dex: 'Uniswap V3',
        rate: '1852.34',
        estimatedGas: '150000',
        impact: '0.02%'
      },
      alternatives: [
        { dex: 'SushiSwap', rate: '1851.20', estimatedGas: '180000', impact: '0.03%' },
        { dex: 'Curve', rate: '1850.85', estimatedGas: '120000', impact: '0.01%' }
      ]
    };
  }
};