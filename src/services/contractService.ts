import { ethers, formatUnits, parseUnits } from 'ethers';
import { useWeb3 } from '@/contexts/Web3Context';

export interface SwapQuote {
  dexRouter: string;
  amountOut: string;
  gasEstimate: string;
  fee: string;
  dexName: string;
}

export interface SwapParams {
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  amountOutMin: string;
  dexRouter: string;
  swapData: string;
  deadline: number;
  poolFee: number;
}

export interface PoolInfo {
  poolAddress: string;
  token0: string;
  token1: string;
  dexRouter: string;
  dexName: string;
  liquidity: string;
  volume24h: string;
  fees24h: string;
  apr: string;
  lastUpdated: number;
  isActive: boolean;
}

export class ContractService {
  constructor(
    private dexAggregatorContract: ethers.Contract | null,
    private liquidityAnalyticsContract: ethers.Contract | null
  ) {}

  // DexFusionAggregator methods
  async getAllQuotes(tokenIn: string, tokenOut: string, amountIn: string): Promise<SwapQuote[]> {
    if (!this.dexAggregatorContract) {
      throw new Error('DexAggregator contract not initialized');
    }

    try {
      const amountInWei = parseUnits(amountIn, 18);
      const quotes = await this.dexAggregatorContract.getAllQuotes(tokenIn, tokenOut, amountInWei);
      
      return quotes.map((quote: any) => ({
        dexRouter: quote.dexRouter,
        amountOut: formatUnits(quote.amountOut, 18),
        gasEstimate: quote.gasEstimate.toString(),
        fee: formatUnits(quote.fee, 18),
        dexName: quote.dexName,
      }));
    } catch (error) {
      console.error('Error getting quotes:', error);
      throw error;
    }
  }

  async findBestRoute(tokenIn: string, tokenOut: string, amountIn: string): Promise<SwapQuote> {
    if (!this.dexAggregatorContract) {
      throw new Error('DexAggregator contract not initialized');
    }

    try {
      const amountInWei = parseUnits(amountIn, 18);
      const bestQuote = await this.dexAggregatorContract.findBestRoute(tokenIn, tokenOut, amountInWei);
      
      return {
        dexRouter: bestQuote.dexRouter,
        amountOut: formatUnits(bestQuote.amountOut, 18),
        gasEstimate: bestQuote.gasEstimate.toString(),
        fee: formatUnits(bestQuote.fee, 18),
        dexName: bestQuote.dexName,
      };
    } catch (error) {
      console.error('Error finding best route:', error);
      throw error;
    }
  }

  async executeSwap(params: SwapParams): Promise<string> {
    if (!this.dexAggregatorContract) {
      throw new Error('DexAggregator contract not initialized');
    }

    try {
      const swapParams = {
        tokenIn: params.tokenIn,
        tokenOut: params.tokenOut,
        amountIn: parseUnits(params.amountIn, 18),
        amountOutMin: parseUnits(params.amountOutMin, 18),
        dexRouter: params.dexRouter,
        swapData: params.swapData,
        deadline: params.deadline,
        poolFee: params.poolFee,
      };

      const tx = await this.dexAggregatorContract.executeSwap(swapParams);
      return tx.hash;
    } catch (error) {
      console.error('Error executing swap:', error);
      throw error;
    }
  }

  // LiquidityAnalytics methods
  async getTopPoolsByLiquidity(limit: number): Promise<PoolInfo[]> {
    if (!this.liquidityAnalyticsContract) {
      throw new Error('LiquidityAnalytics contract not initialized');
    }

    try {
      const pools = await this.liquidityAnalyticsContract.getTopPoolsByLiquidity(limit);
      
      return pools.map((pool: any) => ({
        poolAddress: pool.poolAddress,
        token0: pool.token0,
        token1: pool.token1,
        dexRouter: pool.dexRouter,
        dexName: pool.dexName,
        liquidity: formatUnits(pool.liquidity, 18),
        volume24h: formatUnits(pool.volume24h, 18),
        fees24h: formatUnits(pool.fees24h, 18),
        apr: formatUnits(pool.apr, 18),
        lastUpdated: pool.lastUpdated.toNumber(),
        isActive: pool.isActive,
      }));
    } catch (error) {
      console.error('Error getting top pools:', error);
      throw error;
    }
  }

  async getPoolsForPair(token0: string, token1: string): Promise<PoolInfo[]> {
    if (!this.liquidityAnalyticsContract) {
      throw new Error('LiquidityAnalytics contract not initialized');
    }

    try {
      const pools = await this.liquidityAnalyticsContract.getPoolsForPair(token0, token1);
      
      return pools.map((pool: any) => ({
        poolAddress: pool.poolAddress,
        token0: pool.token0,
        token1: pool.token1,
        dexRouter: pool.dexRouter,
        dexName: pool.dexName,
        liquidity: formatUnits(pool.liquidity, 18),
        volume24h: formatUnits(pool.volume24h, 18),
        fees24h: formatUnits(pool.fees24h, 18),
        apr: formatUnits(pool.apr, 18),
        lastUpdated: pool.lastUpdated.toNumber(),
        isActive: pool.isActive,
      }));
    } catch (error) {
      console.error('Error getting pools for pair:', error);
      throw error;
    }
  }

  async calculateImpermanentLoss(
    initialPrice0: string,
    initialPrice1: string,
    currentPrice0: string,
    currentPrice1: string,
    amount0: string,
    amount1: string
  ): Promise<string> {
    if (!this.liquidityAnalyticsContract) {
      throw new Error('LiquidityAnalytics contract not initialized');
    }

    try {
      const result = await this.liquidityAnalyticsContract.calculateImpermanentLoss(
        parseUnits(initialPrice0, 18),
        parseUnits(initialPrice1, 18),
        parseUnits(currentPrice0, 18),
        parseUnits(currentPrice1, 18),
        parseUnits(amount0, 18),
        parseUnits(amount1, 18)
      );

      return formatUnits(result, 4); // Result is in basis points (10000 = 100%)
    } catch (error) {
      console.error('Error calculating impermanent loss:', error);
      throw error;
    }
  }

  async getVolumeHistory(poolAddress: string, numHours: number): Promise<any[]> {
    if (!this.liquidityAnalyticsContract) {
      throw new Error('LiquidityAnalytics contract not initialized');
    }

    try {
      const history = await this.liquidityAnalyticsContract.getVolumeHistory(poolAddress, numHours);
      
      return history.map((snapshot: any) => ({
        timestamp: snapshot.timestamp.toNumber(),
        volume: formatUnits(snapshot.volume, 18),
        liquidity: formatUnits(snapshot.liquidity, 18),
        price: formatUnits(snapshot.price, 18),
      }));
    } catch (error) {
      console.error('Error getting volume history:', error);
      throw error;
    }
  }
}

// Hook to use contract service
export function useContractService() {
  const { dexAggregatorContract, liquidityAnalyticsContract } = useWeb3();
  
  return new ContractService(dexAggregatorContract, liquidityAnalyticsContract);
}