# SpacetimeDB Leaderboard Setup

Your Flappy Bird game now uses **SpacetimeDB** for a real-time, globally shared leaderboard! 🎉

## What Changed

✅ **Global Leaderboard**: All players can see each other's scores in real-time
✅ **Automatic Updates**: Leaderboard refreshes instantly when anyone saves a score
✅ **Score Confirmation**: Players get a clear confirmation message after saving
✅ **Real-time Sync**: Powered by SpacetimeDB for instant data synchronization

## How It Works

1. **Player saves score**: After paying gas fees via transaction
2. **Score saved to database**: Stored in SpacetimeDB backend
3. **Leaderboard updates**: All connected players see the new score instantly
4. **Top 10 displayed**: Shows the highest scores from all players

## Database Structure

The SpacetimeDB backend includes:
- **Leaderboard Table**: Stores player wallet addresses, scores, and timestamps
- **Add Score Reducer**: Function to submit new scores to the database
- **Real-time Subscriptions**: Automatic updates when new scores are added

## SpacetimeDB Server

The SpacetimeDB server runs alongside your app and handles:
- Score storage and retrieval
- Real-time data synchronization
- Automatic leaderboard updates

**Important**: The SpacetimeDB server is automatically managed by the platform. When you publish your app, the database server will be running and accessible at the configured port (3001 by default).

## Testing

1. **Play the game** and achieve a score
2. **Connect your Farcaster wallet**
3. **Click "Save Score"** and pay the gas fee
4. **Wait for transaction confirmation**
5. **See your score** appear on the global leaderboard
6. **Check in real-time**: Other players will see your score instantly!

## Environment Variables

The following are already configured:
- `NEXT_PUBLIC_SPACETIME_PORT`: 3001
- `NEXT_PUBLIC_SPACETIME_MODULE_ADDRESS`: flappy-bird-leaderboard

## Features

✨ **Global Competition**: Everyone competes on the same leaderboard
✨ **Real-time Updates**: No page refresh needed
✨ **Top 10 Display**: See the best players
✨ **Wallet-based Identity**: Scores tied to player wallet addresses
✨ **Automatic Sorting**: Top scores always displayed first

Enjoy your global leaderboard! 🚀
