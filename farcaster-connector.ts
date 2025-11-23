import { createConnector } from 'wagmi';
import type { CreateConnectorFn } from 'wagmi';
import { sdk } from '@farcaster/miniapp-sdk';

/**
 * Farcaster Wallet Connector
 * 
 * This connector uses the Farcaster SDK's built-in wallet provider (sdk.wallet.ethProvider)
 * which is available when the app runs inside Warpcast mobile app.
 * 
 * It automatically detects and connects to the user's Farcaster wallet without requiring
 * external wallet popups or browser extensions.
 */
export const farcasterConnector: CreateConnectorFn = createConnector((config) => ({
  id: 'farcaster',
  name: 'Farcaster Wallet',
  type: 'injected' as const,
  
  async setup() {
    // Ensure SDK is ready before attempting to use the wallet
    try {
      await sdk.actions.ready();
      console.log('[Farcaster Connector] SDK ready');
    } catch (error) {
      console.error('[Farcaster Connector] Failed to initialize SDK:', error);
    }
  },

  async connect({ chainId } = {}) {
    try {
      console.log('[Farcaster Connector] Connecting to Farcaster wallet...');
      
      // Get the Farcaster SDK's eth provider
      const provider = sdk.wallet.ethProvider;
      
      if (!provider) {
        throw new Error('Farcaster wallet provider not available. Please open this app in Warpcast.');
      }

      // Request accounts from the Farcaster wallet
      const accounts = await provider.request({
        method: 'eth_requestAccounts',
      }) as string[];

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const account = accounts[0] as `0x${string}`;
      console.log('[Farcaster Connector] Connected to account:', account);

      // Get the current chain ID
      let currentChainId = chainId;
      if (!currentChainId) {
        const chainIdHex = await provider.request({
          method: 'eth_chainId',
        }) as string;
        currentChainId = parseInt(chainIdHex, 16);
      }

      return {
        accounts: [account],
        chainId: currentChainId,
      };
    } catch (error) {
      console.error('[Farcaster Connector] Connection failed:', error);
      throw error;
    }
  },

  async disconnect() {
    console.log('[Farcaster Connector] Disconnecting...');
    // Farcaster wallet doesn't require explicit disconnect
  },

  async getAccounts() {
    try {
      const provider = sdk.wallet.ethProvider;
      if (!provider) {
        return [];
      }

      const accounts = await provider.request({
        method: 'eth_accounts',
      }) as string[];

      return accounts.map((account) => account as `0x${string}`);
    } catch (error) {
      console.error('[Farcaster Connector] Failed to get accounts:', error);
      return [];
    }
  },

  async getChainId() {
    try {
      const provider = sdk.wallet.ethProvider;
      if (!provider) {
        throw new Error('Provider not available');
      }

      const chainIdHex = await provider.request({
        method: 'eth_chainId',
      }) as string;

      return parseInt(chainIdHex, 16);
    } catch (error) {
      console.error('[Farcaster Connector] Failed to get chain ID:', error);
      throw error;
    }
  },

  async isAuthorized() {
    try {
      const accounts = await this.getAccounts();
      return accounts.length > 0;
    } catch {
      return false;
    }
  },

  async switchChain({ chainId }) {
    try {
      const provider = sdk.wallet.ethProvider;
      if (!provider) {
        throw new Error('Provider not available');
      }

      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });

      return { id: chainId };
    } catch (error) {
      console.error('[Farcaster Connector] Failed to switch chain:', error);
      throw error;
    }
  },

  onAccountsChanged(accounts) {
    if (accounts.length === 0) {
      config.emitter.emit('disconnect');
    } else {
      config.emitter.emit('change', {
        accounts: accounts.map((account) => account as `0x${string}`),
      });
    }
  },

  onChainChanged(chainId) {
    const id = typeof chainId === 'string' ? parseInt(chainId, 16) : chainId;
    config.emitter.emit('change', { chainId: id });
  },

  onDisconnect() {
    config.emitter.emit('disconnect');
  },

  async getProvider() {
    return sdk.wallet.ethProvider;
  },
}));
