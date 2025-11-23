'use client';

import { useState, useCallback } from 'react';
import { useSendTransaction, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { parseEther } from 'viem';

interface UseTransactionScoreReturn {
  saveScoreWithTransaction: (score: number, username: string) => Promise<void>;
  isLoading: boolean;
  isSuccess: boolean;
  error: Error | null;
  transactionHash: string | undefined;
}

export function useTransactionScore(): UseTransactionScoreReturn {
  const [error, setError] = useState<Error | null>(null);
  const { address } = useAccount();
  const { 
    data: hash, 
    sendTransaction, 
    isPending: isWritePending 
  } = useSendTransaction();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const saveScoreWithTransaction = useCallback(
    async (score: number, username: string) => {
      try {
        setError(null);
        
        if (!address) {
          throw new Error('Wallet not connected');
        }
        
        // Send 0 ETH to yourself (only gas fees)
        // Creates verifiable on-chain record
        sendTransaction({
          to: address,
          value: parseEther('0'),
        });
      } catch (err) {
        const error = err as Error;
        setError(error);
        throw error;
      }
    },
    [sendTransaction, address]
  );

  return {
    saveScoreWithTransaction,
    isLoading: isWritePending || isConfirming,
    isSuccess,
    error,
    transactionHash: hash,
  };
}
