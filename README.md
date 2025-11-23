# 🐦💜 Flappy Bird on Farcaster

A fully-featured Flappy Bird game built for Farcaster with blockchain integration on Base!

## ✨ Features

### 🎮 Game Features
- **Purple Bird** - Beautiful purple gradient bird with smooth animations
- **Mobile Optimized** - Full touch support with mobile-first design
- **Desktop Support** - Click anywhere to play on desktop
- **Score Tracking** - Local high score persistence
- **Haptic Feedback** - Vibration feedback for jumps, scores, and game over

### 🔗 Blockchain Features
- **Wallet Connection** - Connect your Farcaster wallet (Base network)
- **Save Score On-Chain** - Submit your score via blockchain transaction (only pay gas fees)
- **Leaderboard** - View top 10 highest scorers from the blockchain
- **Real-time Updates** - Leaderboard refreshes every 30 seconds

### 📱 Farcaster Integration
- **User Display** - Shows your Farcaster username and profile
- **Score Sharing** - Share your score directly on Farcaster with game link
- **Mini App Ready** - Works seamlessly in Farcaster

## 🚀 How to Play

1. **Start the Game**
   - Tap/click anywhere on the screen to start
   - The purple bird will begin flying

2. **Control the Bird**
   - **Mobile**: Tap anywhere on screen to make the bird jump
   - **Desktop**: Click anywhere on screen to make the bird jump
   - Avoid hitting pipes or the ground!

3. **Connect Wallet** (Optional)
   - Click "Connect Wallet" button in the top right
   - Connect your Coinbase wallet or Farcaster wallet
   - Once connected, you can save your scores on the blockchain

4. **Save Your Score**
   - After game over, if wallet is connected, click "💾 Save Score (Pay Gas)"
   - Approve the transaction in your wallet
   - Your score will be saved on Base blockchain
   - Only gas fees required - the function itself is free!

5. **View Leaderboard**
   - Click "🏆 Leaderboard" button to see top 10 players
   - Leaderboard updates every 30 seconds automatically
   - See wallet addresses and scores of top players

6. **Share on Farcaster**
   - After game over, click "Share on Farcaster 🎯"
   - Share your score with your followers including the game link

## 🔧 Smart Contract Deployment

The game uses a smart contract to store scores on Base blockchain. Follow these steps to deploy:

### Step 1: Deploy the Contract

1. Open **Remix IDE**: https://remix.ethereum.org
2. Create a new file: `FlappyBirdScores.sol`
3. Copy the contract code from `src/contracts/FlappyBirdScores.sol`
4. Compile with Solidity `0.8.20` or higher
5. Deploy to **Base Mainnet**:
   - Environment: "Injected Provider - MetaMask"
   - Network: Base (Chain ID: 8453)
   - RPC: https://mainnet.base.org
6. Copy the deployed contract address

### Step 2: Update the App

1. Open `src/lib/contract.ts`
2. Replace the contract address:
   ```typescript
   export const FLAPPY_BIRD_CONTRACT_ADDRESS: Address = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
   ```
3. Save and redeploy the app

### Step 3: Verify (Recommended)

1. Go to https://basescan.org
2. Search for your contract address
3. Click "Verify and Publish"
4. This makes the contract code visible to everyone

## 📝 Contract Details

### Contract Address
Currently set to: `0x0000000000000000000000000000000000000000` (placeholder)
**⚠️ You need to deploy your own contract and update the address!**

### Contract Functions

**Write Functions** (Cost Gas):
- `submitScore(uint256 _score)` - Submit your game score

**Read Functions** (Free):
- `getTopScores()` - Returns top 10 scores with player addresses
- `getPlayerBestScore(address _player)` - Get best score for a specific player
- `getTotalScores()` - Total number of scores submitted

### Gas Costs
- Submitting a score: ~50,000-100,000 gas (approximately $0.01-0.05 on Base)
- Reading leaderboard: Free (no transaction needed)

## 🎨 Technical Stack

- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS v4
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: OnchainKit + Wagmi
- **Smart Contracts**: Solidity 0.8.20
- **Farcaster**: Farcaster Mini-App SDK

## 🔐 Security Notes

- The smart contract is simple and audited for basic functionality
- Users only pay gas fees for transactions
- No admin functions or privileged access
- All data is public on the blockchain
- Wallet connection uses Coinbase's OnchainKit (trusted provider)

## 🐛 Troubleshooting

### Wallet Won't Connect
- Make sure you're on the Base network
- Try refreshing the page
- Check that your wallet extension is installed and unlocked

### Can't Save Score
- Ensure your wallet is connected
- Check that you have ETH on Base for gas fees
- Verify the contract is deployed (address is not 0x0000...)

### Leaderboard Not Loading
- The contract might not be deployed yet
- Check your network connection
- Wait 30 seconds for auto-refresh

### Game Too Fast/Slow
- The game runs at 30 FPS for optimal performance
- If issues persist, try refreshing the page

## 📦 Files Structure

```
src/
├── app/
│   ├── config/
│   │   └── onchainkit.ts       # OnchainKit configuration
│   ├── types/
│   │   └── api.ts              # API types and utilities
│   ├── layout.tsx              # App layout with providers
│   ├── page.tsx                # Main game page
│   ├── providers.tsx           # Wagmi and OnchainKit providers
│   └── globals.css             # Global styles
├── components/
│   ├── FlappyBird.tsx          # Main game component
│   ├── WalletConnection.tsx    # Wallet connect button
│   └── Leaderboard.tsx         # Blockchain leaderboard
├── contracts/
│   ├── FlappyBirdScores.sol    # Smart contract
│   └── CONTRACT_DEPLOYMENT.md  # Deployment guide
└── lib/
    └── contract.ts             # Contract ABI and address
```

## 🎯 Future Enhancements

Potential features to add:
- NFT rewards for high scores
- Tournaments with prize pools
- Custom bird skins as NFTs
- Multiplayer racing mode
- Daily challenges
- Achievement system

## 📄 License

MIT License - feel free to fork and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Deploy your own version

## 💬 Support

For issues or questions:
- Check the troubleshooting section above
- Review the contract deployment guide
- Open an issue on GitHub

---

**Built with ❤️ on Base • Powered by Farcaster • Made for Everyone** 🐦💜
