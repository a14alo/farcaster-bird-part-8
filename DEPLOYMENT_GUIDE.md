# 🚀 Flappy Bird Smart Contract Deployment Guide

## Why You're Seeing "High Risk Transaction" Error

The error appears because the contract address is currently set to `0x0000000000000000000000000000000000000000` (the zero address), which wallets flag as malicious. You need to deploy the actual smart contract first!

## Quick Start: Deploy in 5 Minutes

### Step 1: Get Free Test ETH (Base Sepolia)

1. Go to [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)
2. Connect your wallet
3. Get free test ETH for Base Sepolia

### Step 2: Deploy the Contract

1. **Open Remix IDE**: https://remix.ethereum.org

2. **Create New File**: 
   - Click "contracts" folder
   - Create new file: `FlappyBirdScores.sol`

3. **Copy Contract Code**:
   - Open `src/contracts/FlappyBirdScores.sol` in your project
   - Copy all the code
   - Paste into Remix

4. **Compile**:
   - Click "Solidity Compiler" tab (left sidebar)
   - Select compiler version: `0.8.20` or higher
   - Click "Compile FlappyBirdScores.sol"

5. **Deploy**:
   - Click "Deploy & Run Transactions" tab
   - Environment: Select "Injected Provider - MetaMask"
   - Your wallet will prompt to connect - approve it
   - Make sure you're connected to **Base Sepolia** network (Chain ID: 84532)
   - Click "Deploy" button
   - Confirm the transaction in your wallet

6. **Copy Contract Address**:
   - After deployment, you'll see your contract under "Deployed Contracts"
   - Click the copy icon next to the contract address
   - It will look like: `0xABC123...`

### Step 3: Update Your Game

1. **Open `src/lib/contract.ts`** in your project

2. **Replace the contract address**:
   ```typescript
   // Change this line:
   export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = '0x0000000000000000000000000000000000000000';
   
   // To your deployed address:
   export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = '0xYOUR_DEPLOYED_ADDRESS_HERE';
   ```

3. **Save the file**

4. **The game will automatically rebuild and the leaderboard will activate!**

## Testing Your Deployment

1. **Play the game** and get a score
2. **Connect your wallet** (the button at the top right)
3. After game over, click **"💾 Save Score (Pay Gas)"**
4. Your wallet will prompt for approval - this should now work without the "high risk" error!
5. Check the **🏆 Leaderboard** to see your score

## Network Options

### Base Sepolia (Testnet - Recommended for Testing)
- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Block Explorer**: https://sepolia.basescan.org
- **Faucet**: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet
- **Cost**: FREE (use test ETH)

### Base Mainnet (Production - Real Money)
- **Chain ID**: 8453
- **RPC URL**: https://mainnet.base.org
- **Block Explorer**: https://basescan.org
- **Cost**: Real ETH required for gas

To switch to mainnet:
1. Deploy to Base mainnet instead of Base Sepolia
2. Update `USE_MAINNET: true` in `src/lib/contract.ts`

## Troubleshooting

### "High Risk Transaction" Error
- **Cause**: Contract address is `0x0000...0000` or invalid
- **Fix**: Deploy the contract and update the address

### "Network Mismatch" Error
- **Cause**: Your wallet is on the wrong network
- **Fix**: Switch to Base Sepolia (or Base mainnet if deployed there)

### "Insufficient Funds" Error
- **Cause**: Not enough ETH for gas
- **Fix**: Get test ETH from the faucet (for Sepolia) or add real ETH (for mainnet)

### Contract Not Loading in Leaderboard
- **Cause**: Wrong contract address or network
- **Fix**: Double-check the address and make sure USE_MAINNET matches your deployment

## Contract Functions

Your deployed contract has these functions:

- **submitScore(uint256 _score)**: Save your score on-chain
- **getTopScores()**: Get the top 10 highest scores
- **getPlayerBestScore(address _player)**: Get a player's best score
- **getTotalScores()**: Get total number of scores submitted

## Need Help?

- Check Remix console for deployment errors
- Verify your wallet has enough test ETH
- Make sure you're on the correct network
- Check the block explorer to see if your contract deployed successfully

## Cost Estimate

- **Base Sepolia**: FREE (uses test ETH)
- **Base Mainnet**: ~$0.05-0.20 USD per score submission (varies with gas prices)

---

🎮 Happy gaming! Once deployed, your players can compete on the blockchain leaderboard!
