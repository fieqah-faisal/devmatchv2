import React, { useState } from 'react'
import { Bus, Users, Recycle, TreePine, Coins, Zap, Wallet } from 'lucide-react'
import { useWeb3 } from '../hooks/useWeb3'
import { useEcoPet, ActivityType } from '../hooks/useEcoPet'

interface ActionsProps {
  onAddActivity: (action: string, xp: number, tokens: number) => void
}

const Actions: React.FC<ActionsProps> = ({ onAddActivity }) => {
  const [isProcessing, setIsProcessing] = useState<string | null>(null)
  const { isConnected } = useWeb3()
  const { recordActivity, petData, isLoading, error } = useEcoPet()

  const actions = [
    {
      id: 'transport',
      title: 'Public Transportation',
      description: 'Use bus, MRT, LRT, or DRT',
      xp: 10,
      tokens: 1,
      icon: Bus,
      color: 'from-blue-400 to-blue-600',
      activityType: ActivityType.PublicTransport
    },
    {
      id: 'cleanup',
      title: 'Community Cleanup',
      description: 'Participate in cleanup events',
      xp: 18,
      tokens: 1,
      icon: Users,
      color: 'from-purple-400 to-purple-600',
      activityType: ActivityType.CleanupEvent
    },
    {
      id: 'recycle',
      title: 'Recycle Waste',
      description: 'Recycle plastic, paper, e-waste',
      xp: 15,
      tokens: 1,
      icon: Recycle,
      color: 'from-green-400 to-green-600',
      activityType: ActivityType.Recycle
    },
    {
      id: 'plant',
      title: 'Plant a Tree',
      description: 'Join reforestation events',
      xp: 20,
      tokens: 1,
      icon: TreePine,
      color: 'from-emerald-400 to-emerald-600',
      activityType: ActivityType.TreePlanting
    }
  ]

  const handleAction = async (action: typeof actions[0]) => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }

    if (!petData) {
      alert('No EcoPet found! Please mint your EcoPet first.')
      return
    }

    setIsProcessing(action.id)
    
    try {
      // Record activity on blockchain
      const success = await recordActivity(petData.tokenId, action.activityType)
      
      if (success) {
        // Update local state for immediate UI feedback
        onAddActivity(action.title, action.xp, action.tokens)
      }
    } catch (error) {
      console.error('Failed to record activity:', error)
    } finally {
      setIsProcessing(null)
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-12 border border-white/30">
              <Wallet className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-emerald-800 mb-4">
                Connect Your Wallet
              </h2>
              <p className="text-emerald-700 mb-6">
                Connect your MetaMask wallet to start recording sustainable actions on the blockchain.
              </p>
              <p className="text-emerald-600 text-sm">
                Your EcoPet is a Non-Fungible Agent that lives on the blockchain!
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-800 mb-4">
            Sustainable Actions
          </h1>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            Take eco-friendly actions and record them on the blockchain. Each action rewards your EcoPet NFA 
            with XP and updates its mood and stage.
          </p>
          {petData && (
            <div className="mt-4 inline-flex items-center space-x-2 bg-emerald-100/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-emerald-200/50">
              <span className="text-emerald-700">EcoPet #{petData.tokenId}</span>
              <span className="text-emerald-600">•</span>
              <span className="text-emerald-700">{petData.xp} XP</span>
              <span className="text-emerald-600">•</span>
              <span className="text-emerald-700">{petData.stage} Stage</span>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 bg-red-100/50 backdrop-blur-sm border border-red-200/50 rounded-lg p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {actions.map((action) => {
            const Icon = action.icon
            const isActionLoading = isProcessing === action.id
            
            return (
              <div key={action.id} className="backdrop-blur-xl bg-white/20 rounded-2xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-emerald-600 mb-1">
                      <Zap className="w-4 h-4" />
                      <span className="font-semibold">{action.xp} XP</span>
                    </div>
                    <div className="flex items-center space-x-1 text-emerald-600">
                      <Coins className="w-4 h-4" />
                      <span className="font-semibold">{action.tokens} ECC</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-emerald-800 mb-2">
                  {action.title}
                </h3>
                <p className="text-emerald-700 mb-6">
                  {action.description}
                </p>

                <button
                  onClick={() => handleAction(action)}
                  disabled={isActionLoading || isLoading || !petData}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    isActionLoading || isLoading || !petData
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : `bg-gradient-to-r ${action.color} text-white hover:shadow-lg hover:transform hover:scale-105`
                  }`}
                >
                  {isActionLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Recording on Blockchain...</span>
                    </div>
                  ) : !petData ? (
                    'Mint EcoPet First'
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <span>Record Action</span>
                      <span className="text-sm opacity-75">(Blockchain)</span>
                    </div>
                  )}
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-12 backdrop-blur-xl bg-white/20 rounded-2xl p-8 border border-white/30">
          <h2 className="text-2xl font-semibold text-emerald-800 mb-4">
            How Blockchain Integration Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">1</div>
              <h3 className="font-semibold text-emerald-800 mb-2">Choose Action</h3>
              <p className="text-emerald-700 text-sm">Select a sustainable activity you've completed</p>
            </div>
            <div>
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">2</div>
              <h3 className="font-semibold text-emerald-800 mb-2">Blockchain Transaction</h3>
              <p className="text-emerald-700 text-sm">Action is recorded on-chain and your EcoPet NFA is updated</p>
            </div>
            <div>
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">3</div>
              <h3 className="font-semibold text-emerald-800 mb-2">EcoPet Evolution</h3>
              <p className="text-emerald-700 text-sm">Your Non-Fungible Agent gains XP, levels up, and evolves</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Actions
