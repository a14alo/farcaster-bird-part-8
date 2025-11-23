'use client'
import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useAccount } from 'wagmi';
import { sdk } from '@farcaster/miniapp-sdk';
import { useAddMiniApp } from '@/hooks/useAddMiniApp';
import { useQuickAuth } from '@/hooks/useQuickAuth';
import { useIsInFarcaster } from '@/hooks/useIsInFarcaster';
import { useSpacetimeLeaderboard } from '@/hooks/use-spacetime-leaderboard';
import { useTransactionScore } from '@/hooks/use-transaction-score';
import { WalletConnection } from '@/components/WalletConnection';
import { Leaderboard } from '@/components/Leaderboard';

const FlappyBird = dynamic(() => import('../components/FlappyBird'), {
  ssr: false,
});

export default function Home() {
  const { address } = useAccount();
  const { addMiniApp } = useAddMiniApp();
  const isInFarcaster = useIsInFarcaster();
  const { scores, saveScore, connected } = useSpacetimeLeaderboard();
  const { saveScoreWithTransaction, isLoading, isSuccess, transactionHash } = useTransactionScore();
  const [pendingScore, setPendingScore] = useState<number | null>(null);
  const [farcasterUsername, setFarcasterUsername] = useState<string | null>(null);
  const [saveResult, setSaveResult] = useState<{ success: boolean; message: string } | null>(null);

  useQuickAuth(isInFarcaster);

  // Load Farcaster username
  useEffect(() => {
    async function loadFarcasterContext() {
      try {
        await sdk.actions.ready();
        const context = await sdk.context;
        setFarcasterUsername(context?.user?.username ?? null);
      } catch (error) {
        console.log('Could not load Farcaster username');
        setFarcasterUsername(null);
      }
    }
    loadFarcasterContext();
  }, []);

  // Save score to SpacetimeDB AFTER transaction succeeds
  useEffect(() => {
    if (isSuccess && pendingScore && address && transactionHash) {
      console.log('✅ Transaction confirmed! Saving to SpacetimeDB...');
      const username = farcasterUsername || `${address.slice(0, 6)}...${address.slice(-4)}`;
      saveScore(address, username, pendingScore);
      setSaveResult({
        success: true,
        message: '✅ Score saved to leaderboard!',
      });
      setPendingScore(null);
    }
  }, [isSuccess, pendingScore, address, farcasterUsername, transactionHash, saveScore]);

  // Handle game over - set pending score
  const handleGameOver = useCallback((score: number) => {
    if (score > 0) {
      setPendingScore(score);
      setSaveResult(null);
    }
  }, []);

  // Handle save button click
  const handleSaveScore = useCallback(async () => {
    if (!pendingScore || !address || !connected) {
      console.error('Cannot save:', { pendingScore, address, connected });
      setSaveResult({
        success: false,
        message: '❌ Please connect wallet and wait for SpacetimeDB',
      });
      return;
    }

    try {
      const username = farcasterUsername || `${address.slice(0, 6)}...${address.slice(-4)}`;

      // Check if this is a new high score
      const currentHighScore = scores.get(address);
      if (!currentHighScore || pendingScore > currentHighScore.score) {
        console.log('💾 Initiating transaction for score:', pendingScore);
        await saveScoreWithTransaction(pendingScore, username);
      } else {
        setSaveResult({
          success: false,
          message: '❌ Not a high score! Try again!',
        });
        setPendingScore(null);
      }
    } catch (error) {
      console.error('Failed to save score:', error);
      setSaveResult({
        success: false,
        message: `❌ ${error instanceof Error ? error.message : 'Failed to save score'}`,
      });
    }
  }, [pendingScore, address, connected, farcasterUsername, scores, saveScoreWithTransaction]);

  useEffect(() => {
    const tryAddMiniApp = async () => {
      try {
        await addMiniApp();
      } catch (error) {
        console.error('Failed to add mini app:', error);
      }
    };

    tryAddMiniApp();
  }, [addMiniApp]);

  useEffect(() => {
    const initializeFarcaster = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 100));
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve(void 0);
            } else {
              window.addEventListener('load', () => resolve(void 0), { once: true });
            }
          });
        }

        await sdk.actions.ready();
        console.log('Farcaster SDK initialized successfully - app fully loaded');
      } catch (error) {
        console.error('Failed to initialize Farcaster SDK:', error);
        setTimeout(async () => {
          try {
            await sdk.actions.ready();
            console.log('Farcaster SDK initialized on retry');
          } catch (retryError) {
            console.error('Farcaster SDK retry failed:', retryError);
          }
        }, 1000);
      }
    };

    initializeFarcaster();
  }, []);

  return (
    <main className="min-h-screen">
      <WalletConnection />
      <FlappyBird
        onGameOver={handleGameOver}
        onSaveScore={handleSaveScore}
        isSaving={isLoading}
        saveResult={saveResult}
        hasPendingScore={pendingScore !== null}
        connected={connected}
      />
      <div className="py-8 px-4 bg-gradient-to-b from-sky-300 to-purple-100">
        <Leaderboard scores={scores} currentWallet={address} />
      </div>
    </main>
  );
}
