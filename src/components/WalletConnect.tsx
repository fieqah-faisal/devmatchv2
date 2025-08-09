import React from 'react'
import { Wallet, LogOut } from 'lucide-react'
import { useWeb3 } from '../hooks/useWeb3'

const WalletConnect: React.FC = () => {
  const { account, isConnected, isConnecting, connectWallet, disconnectWallet, error } = useWeb3()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (isConnected && account) {
    return (
      <div className="flex items-center space-x-3">
        <div className="bg-emerald-100/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-emerald-200/50">
          <span className="text-emerald-800 font-mono text-sm">{formatAddress(account)}</span>
        </div>
        <button
          onClick={disconnectWallet}
          className="p-2 bg-red-100/50 hover:bg-red-200/50 rounded-lg border border-red-200/50 transition-colors"
          title="Disconnect Wallet"
        >
          <LogOut className="w-4 h-4 text-red-600" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-end space-y-2">
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
          isConnecting
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg'
        }`}
      >
        <Wallet className="w-4 h-4" />
        <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
      </button>
      {error && (
        <div className="text-red-600 text-xs bg-red-100/50 px-2 py-1 rounded border border-red-200/50">
          {error}
        </div>
      )}
    </div>
  )
}

export default WalletConnect
