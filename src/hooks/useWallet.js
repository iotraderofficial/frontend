// Frontend-only: no wallet/contract integration. Mock hook for UI.

/**
 * Mock wallet hook - returns disconnected state. No wagmi/contract integration.
 */
export function useWallet() {
  return {
    address: null,
    isConnected: false,
    connector: null,
    chainId: undefined,
    balance: undefined,
    balanceSymbol: undefined,
    balanceLoading: false,
    connect: () => {},
    disconnect: () => {},
    switchChain: () => {},
    connectors: [],
    isConnecting: false,
  };
}

export function useWalletAddress() {
  return null;
}

export function useIsWalletConnected() {
  return false;
}
