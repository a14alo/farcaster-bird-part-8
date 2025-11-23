# 🚀 Smart Contract Deployment Guide

This guide will help you deploy the Flappy Bird scoring contract to Base blockchain.

## 📋 Quick Setup

### Option 1: Deploy to Base Sepolia (Testnet - Recommended for Testing)

**Why Base Sepolia?**
- Free testnet ETH for testing
- Test your game without spending real money
- Perfect for development and testing

**Steps:**

1. **Get Base Sepolia Testnet ETH**
   - Visit https://www.coinbase.com/faucets/base-ethereum-goerli-faucet
   - Or use https://sepoliafaucet.com/
   - Get some free testnet ETH for deployment

2. **Deploy using Remix IDE**
   - Go to https://remix.ethereum.org
   - Create a new file called `FlappyBirdScores.sol`
   - Copy the contract code from `src/contracts/FlappyBirdScores.sol`
   - Compile with Solidity 0.8.20+
   - In Deploy tab:
     - Select "Injected Provider - MetaMask"
     - Make sure you're connected to Base Sepolia (Chain ID: 84532)
     - Click "Deploy"
   - Copy the deployed contract address

3. **Update Your App**
   - Open `src/lib/contract.ts`
   - Replace the `FLAPPY_BIRD_CONTRACT_ADDRESS` with your deployed address
   - Keep `USE_MAINNET` as `false`

### Option 2: Deploy to Base Mainnet (Production)

**When to use Base Mainnet?**
- When you're ready for production
- When you want real scores on the blockchain
- Requires real ETH for gas fees

**Steps:**

1. **Get Base ETH**
   - Bridge ETH to Base using https://bridge.base.org
   - Or buy on an exchange that supports Base

2. **Deploy using Remix IDE**
   - Go to https://remix.ethereum.org
   - Create a new file called `FlappyBirdScores.sol`
   - Copy the contract code from `src/contracts/FlappyBirdScores.sol`
   - Compile with Solidity 0.8.20+
   - In Deploy tab:
     - Select "Injected Provider - MetaMask"
     - Make sure you're connected to Base Mainnet (Chain ID: 8453)
     - Click "Deploy"
   - Copy the deployed contract address

3. **Update Your App**
   - Open `src/lib/contract.ts`
   - Replace the `FLAPPY_BIRD_CONTRACT_ADDRESS` with your deployed address
   - Set `USE_MAINNET` to `true`

## 🔧 Configuration Files

**After deployment, update:**

`src/lib/contract.ts`:
```typescript
// Replace with your deployed contract address
export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = '0xYourContractAddressHere';

// Set to true for mainnet, false for Base Sepolia
export const USE_MAINNET: boolean = false; // or true for mainnet
```

## ✅ Verify Deployment

After deploying:

1. Click the "🏆 Leaderboard" button in your game
2. You should see "No scores yet!" instead of an error
3. Play the game and click "💾 Save Score (Pay Gas)"
4. Check your wallet for the transaction
5. After confirmation, your score should appear on the leaderboard!

## 📊 Contract Features

- **submitScore(uint256 _score)**: Save a player's score
- **getTopScores()**: Get the top 10 scores
- **getPlayerBestScore(address _player)**: Get a player's best score
- **getTotalScores()**: Get total number of scores submitted

## 🛠️ Troubleshooting

**"Unable to load leaderboard"**
- Contract might not be deployed yet
- Check if contract address is correct
- Make sure you're on the right network (Base Sepolia or Base Mainnet)

**"Please connect your wallet first!"**
- Click the wallet connection button
- Make sure you're on the correct network

**Transaction Failed**
- Make sure you have enough ETH for gas
- Check that you're on the correct network
- Try increasing gas limit

## 🌐 Network Details

**Base Sepolia (Testnet)**
- Chain ID: 84532
- RPC URL: https://sepolia.base.org
- Block Explorer: https://sepolia.basescan.org

**Base Mainnet**
- Chain ID: 8453
- RPC URL: https://mainnet.base.org
- Block Explorer: https://basescan.org

## 💡 Tips

- Start with Base Sepolia for testing
- Test all features before deploying to mainnet
- Keep your contract address safe
- Share your game URL on Farcaster!

---

Need help? Check the Base documentation: https://docs.base.org
