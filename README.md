# DexFusion - Multi-DEX Aggregator

A decentralized exchange aggregator that routes token swaps across multiple DEXs to find the best rates, with built-in liquidity analytics and portfolio tracking capabilities.

## Features

- **Multi-DEX Aggregation**: Automatically finds best swap rates across Uniswap V2/V3, SushiSwap, PancakeSwap
- **Liquidity Analytics**: Real-time pool metrics, volume tracking, and impermanent loss calculations
- **Gas Optimization**: Efficient routing to minimize transaction costs
- **Portfolio Insights**: Track balances, transaction history, and P&L
- **Cross-Chain Ready**: Supports Ethereum, BSC, Polygon (expandable architecture)

## Architecture

### Smart Contracts

- **`DexFusionAggregator.sol`**: Main aggregation logic and swap execution
- **`LiquidityAnalytics.sol`**: Pool analytics and metrics tracking
- **`TestERC20.sol`**: Test tokens for development

### Key Components

- Route optimization across multiple DEXs
- Slippage protection and deadline enforcement
- Platform fee management (0.3% default)
- Real-time price and liquidity data
- Impermanent loss calculations

## Getting Started

### Prerequisites

- [Foundry](https://getfoundry.sh/) - Ethereum development toolchain
- [Node.js](https://nodejs.org/) - For frontend development
- [Git](https://git-scm.com/) - Version control

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/dexfusion
cd dexfusion