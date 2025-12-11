'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';

export default function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-sm font-medium text-gray-700">Connected</p>
        </div>
        <p className="text-xs text-gray-500 font-mono break-all">{address}</p>
        <button
          onClick={() => disconnect()}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-200"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-800">Connect Your Wallet</h2>
      <p className="text-sm text-gray-600 text-center">
        Connect your MetaMask wallet to interact with the Healthcare Registry
      </p>
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector })}
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors duration-200 w-full"
        >
          Connect with {connector.name}
        </button>
      ))}
    </div>
  );
}
