# 🚀 Flappy Bird Smart Contract Deployment Guide

This guide will help you deploy your Flappy Bird smart contract to **Base Sepolia** (testnet) or **Base Mainnet**.

---

## 📋 Prerequisites

Before you begin, you'll need:
1. **A wallet** (MetaMask, Coinbase Wallet, etc.)
2. **Test ETH on Base Sepolia** (for testnet) OR **Real ETH on Base** (for mainnet)
3. **Remix IDE** (browser-based, no installation needed)

---

## 🎯 Quick Start - Deploy to Base Sepolia (Recommended for Testing)

### Step 1: Get Free Test ETH

1. Go to **Base Sepolia Faucet**: https://www.alchemy.com/faucets/base-sepolia
2. Or use **Superchain Faucet**: https://app.optimism.io/faucet?utm_source=basedocs
3. Connect your wallet and request test ETH (it's free!)

### Step 2: Open Remix IDE

1. Go to https://remix.ethereum.org
2. In the file explorer, create a new file: `FlappyBirdScores.sol`
3. Copy the contract code from `src/contracts/FlappyBirdScores.sol` and paste it into Remix

### Step 3: Compile the Contract

1. Click the **"Solidity Compiler"** tab (left sidebar, looks like 📝)
2. Select compiler version **0.8.20** or higher
3. Click **"Compile FlappyBirdScores.sol"**
4. You should see a green checkmark ✅

### Step 4: Deploy to Base Sepolia

1. Click the **"Deploy & Run Transactions"** tab (left sidebar, looks like 🚀)
2. In **ENVIRONMENT**, select **"Injected Provider - MetaMask"**
3. Your wallet will pop up - **connect it**
4. In the network dropdown in your wallet, switch to **Base Sepolia**
   - Network Name: Base Sepolia
   - RPC URL: https://sepolia.base.org
   - Chain ID: 84532
   - Currency Symbol: ETH
   - Block Explorer: https://sepolia.basescan.org
5. Back in Remix, click **"Deploy"**
6. Confirm the transaction in your wallet
7. Wait for the transaction to confirm (usually 2-5 seconds)

### Step 5: Copy the Contract Address

1. After deployment, you'll see the contract under **"Deployed Contracts"**
2. Click the copy icon next to the contract address
3. It should look like: `0xABCDEF1234567890...`

### Step 6: Update Your Code

1. Open `src/lib/contract.ts` in your project
2. Find this line:
   ```typescript
   export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
   ```
3. Replace it with your deployed contract address:
   ```typescript
   export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = '0xYourNewContractAddress';
   ```
4. Make sure `USE_MAINNET` is set to `false` for testnet:
   ```typescript
   export const USE_MAINNET: boolean = false;
   ```

### Step 7: Test It!

1. Play the game and get a score
2. Click **"💾 Save Score (Pay Gas)"**
3. Your Farcaster wallet will pop up asking you to confirm
4. Confirm the transaction (you'll pay a small gas fee in test ETH)
5. After 1 second, the leaderboard will automatically appear!
6. Your score is now on the blockchain! 🎉

---

## 🌐 Deploy to Base Mainnet (Production)

⚠️ **Warning**: Mainnet uses real ETH. Make sure you have real ETH on Base network.

### Step 1: Get Real ETH on Base

You have two options:

**Option A: Bridge from Ethereum Mainnet**
1. Go to https://bridge.base.org
2. Connect your wallet
3. Bridge ETH from Ethereum to Base (takes ~5-10 minutes)

**Option B: Buy on Base Directly**
1. Use Coinbase to buy ETH
2. Transfer to Base network

### Step 2: Deploy (Same as Testnet)

Follow steps 2-5 from the testnet guide above, but:
- In step 4, switch your wallet to **Base Mainnet** instead of Base Sepolia
  - Network Name: Base
  - RPC URL: https://mainnet.base.org
  - Chain ID: 8453
  - Currency Symbol: ETH
  - Block Explorer: https://basescan.org

### Step 3: Update Your Code for Mainnet

1. Open `src/lib/contract.ts`
2. Update the contract address with your mainnet deployment
3. **Set `USE_MAINNET` to `true`**:
   ```typescript
   export const USE_MAINNET: boolean = true;
   ```

---

## 🔍 Verify Your Contract (Optional but Recommended)

Verifying your contract makes it transparent and trustworthy:

1. Go to https://sepolia.basescan.org (or https://basescan.org for mainnet)
2. Search for your contract address
3. Click **"Contract"** tab
4. Click **"Verify and Publish"**
5. Select:
   - Compiler Type: Solidity (Single file)
   - Compiler Version: 0.8.20 (or whatever you used)
   - Open Source License Type: MIT
6. Paste your contract code
7. Click **"Verify and Publish"**

---

## 📊 Test the Contract in Remix

You can test the contract functions directly in Remix:

1. In the "Deployed Contracts" section, expand your contract
2. Try these functions:
   - **submitScore**: Enter a score (e.g., 100) and click the button
   - **getTopScores**: Click to see the top 10 scores
   - **getPlayerBestScore**: Enter a wallet address to see their best score
   - **getTotalScores**: See how many scores have been submitted

---

## ❓ Troubleshooting

### "Insufficient funds for gas"
- Make sure you have test ETH in your wallet (for testnet)
- Request more from the faucet

### "Transaction failed"
- Check that you're on the correct network (Base Sepolia for testnet)
- Make sure the gas limit is set appropriately (usually auto-calculated)

### "Contract not found" in the game
- Double-check that you copied the correct contract address
- Make sure `USE_MAINNET` matches your deployment network
- The address should be 42 characters starting with `0x`

### Wallet not connecting in game
- Refresh the page
- Make sure your wallet is on the correct network
- Try disconnecting and reconnecting

---

## 🎮 What Happens After Deployment?

Once your contract is deployed and the address is updated:

1. **Save Score Button Works**: Players can save their scores on the blockchain
2. **Leaderboard Updates**: After saving a score, the leaderboard refreshes automatically
3. **Gas Fees**: Players pay only gas fees (typically $0.01-0.05 on Base)
4. **Permanent Scores**: All scores are stored permanently on the blockchain
5. **Transparent**: Anyone can verify scores on the blockchain

---

## 📝 Contract Functions

Your deployed contract has these functions:

- `submitScore(uint256 _score)` - Save a score to the blockchain
- `getTopScores()` - Get the top 10 highest scores
- `getPlayerBestScore(address _player)` - Get a player's best score
- `getTotalScores()` - Get the total number of scores submitted

---

## 🔒 Security Notes

- The contract is immutable once deployed (can't be changed)
- Only the player can submit their own scores
- All scores are public and verifiable on the blockchain
- The contract has no admin functions or ownership

---

## 💡 Tips

- **Start with testnet**: Always test on Base Sepolia first before deploying to mainnet
- **Gas optimization**: The contract is already optimized for low gas costs
- **Leaderboard**: Automatically shows top 10 scores sorted by highest first
- **Multiple chains**: You can deploy the same contract to multiple networks

---

## 🎉 You're Done!

Your Flappy Bird game is now blockchain-enabled! Players can:
- Save scores on Base blockchain
- Compete on a transparent leaderboard
- Share achievements on Farcaster
- Verify scores on-chain

Happy gaming! 🐦💜
