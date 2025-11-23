import { http, createConfig } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';
import { farcasterConnector } from './farcaster-connector';

/**
 * Wagmi Configuration for Farcaster Wallet Integration
 * 
 * This config includes:
 * 1. Farcaster connector - uses SDK's native wallet provider
 * 2. Injected connector - detects any injected wallet (including Farcaster's)
 * 3. Base and Base Sepolia chains
 */
export const wagmiConfig = createConfig({
  chains: [base, baseSepolia],
  connectors: [
    // Farcaster SDK connector (primary)
    farcasterConnector,
    // Generic injected connector (fallback for any injected wallet)
    injected(),
  ],
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
  ssr: true,
});
