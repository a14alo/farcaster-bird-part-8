'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useIsInFarcaster } from '@/hooks/useIsInFarcaster';
import { useEffect, useState } from 'react';

export function WalletConnection() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const isInFarcaster = useIsInFarcaster();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-connect when in Farcaster
  useEffect(() => {
    if (mounted && isInFarcaster && !isConnected && !isPending) {
      // Find the Farcaster connector
      const farcasterConnector = connectors.find(
        (connector) => connector.id === 'farcaster'
      );

      if (farcasterConnector) {
        console.log('[WalletConnection] Auto-connecting to Farcaster wallet...');
        connect({ connector: farcasterConnector });
      }
    }
  }, [mounted, isInFarcaster, isConnected, isPending, connectors, connect]);

  if (!mounted) {
    return null;
  }

  const handleConnect = async () => {
    try {
      // If in Farcaster, use the Farcaster connector
      if (isInFarcaster) {
        const farcasterConnector = connectors.find(
          (connector) => connector.id === 'farcaster'
        );
        if (farcasterConnector) {
          await connect({ connector: farcasterConnector });
        }
      } else {
        // Otherwise, use any available injected connector
        const injectedConnector = connectors.find(
          (connector) => connector.type === 'injected'
        );
        if (injectedConnector) {
          await connect({ connector: injectedConnector });
        }
      }
    } catch (err) {
      console.error('[WalletConnection] Connection error:', err);
    }
  };

  if (isConnected && address) {
    return (
      <Card className="fixed top-4 right-4 z-50 border-purple-500 bg-black/80 backdrop-blur-sm">
        <CardContent className="p-3">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Connected</span>
              <span className="text-sm font-mono text-white">
                {address.slice(0, 6)}...{address.slice(-4)}
              </span>
            </div>
            <Button
              onClick={() => disconnect()}
              variant="outline"
              size="sm"
              className="border-purple-500 text-purple-400 hover:bg-purple-500/20"
            >
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="fixed top-4 right-4 z-50 border-purple-500 bg-black/80 backdrop-blur-sm">
      <CardContent className="p-3">
        <Button
          onClick={handleConnect}
          disabled={isPending}
          className="bg-purple-600 hover:bg-purple-700 text-white"
        >
          {isPending ? 'Connecting...' : 'Connect Wallet'}
        </Button>
        {error && (
          <p className="text-xs text-red-400 mt-2">
            {error.message || 'Failed to connect'}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
