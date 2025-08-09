import React, { useState } from 'react'
import { Gift, Bus, Award, ShoppingBag, Lock, Check } from 'lucide-react'

interface RewardsProps {
  userTokens: number
  onSpendTokens: (amount: number) => boolean
  userXP: number
}

const Rewards: React.FC<RewardsProps> = ({ userTokens, onSpendTokens, userXP }) => {
  const [redeemedRewards, setRedeemedRewards] = useState<string[]>([])

  const isAdultStage = userXP >= 1700

  const rewards = [
    {
      id: 'mrt-pass',
      title: 'Free MRT/LRT Day Pass',
      description: 'One day unlimited travel on public transport',
      cost: 200,
      category: 'Public Transport Incentives',
      icon: Bus,
      available: true
    },
    {
      id: 'transport-discount',
      title: '50% Discount on Monthly Pass',
      description: 'Half price on monthly public transport subscription',
      cost: 500,
      category: 'Public Transport Incentives',
      icon: Bus,
      available: true
    },
    {
      id: 'eco-badge',
      title: 'EcoWarrior Badge',
      description: 'Digital badge to showcase your commitment',
      cost: 100,
      category: 'Green Community Perks',
      icon: Award,
      available: true
    },
    {
      id: 'eco-tshirt',
      title: 'Limited Edition EcoCred T-Shirt',
      description: 'Exclusive merchandise for eco champions',
      cost: 700,
      category: 'Green Community Perks',
      icon: Gift,
      available: true
    },
    {
      id: 'beauty-discount',
      title: 'RM 20 off Beauty & Wellness',
      description: 'Discount on sustainable beauty products',
      cost: 1000,
      category: 'Groceries & Essentials',
      icon: ShoppingBag,
      available: isAdultStage
    },
    {
      id: 'grocery-discount',
      title: 'RM 10 off at Jaya Grocer',
      description: 'Discount on organic and sustainable groceries',
      cost: 700,
      category: 'Groceries & Essentials',
      icon: ShoppingBag,
      available: isAdultStage
    }
  ]

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (onSpendTokens(reward.cost)) {
      setRedeemedRewards(prev => [...prev, reward.id])
    }
  }

  const groupedRewards = rewards.reduce((acc, reward) => {
    if (!acc[reward.category]) {
      acc[reward.category] = []
    }
    acc[reward.category].push(reward)
    return acc
  }, {} as Record<string, typeof rewards>)

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-800 mb-4">
            Rewards Store
          </h1>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            Redeem your EcoCred tokens for exclusive rewards and sustainable benefits
          </p>
          <div className="mt-6 inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
            <Gift className="w-5 h-5 text-emerald-600" />
            <span className="text-lg font-semibold text-emerald-800">{userTokens} ECC Available</span>
          </div>
        </div>

        {!isAdultStage && (
          <div className="mb-8 backdrop-blur-xl bg-amber-100/20 rounded-2xl p-6 border border-amber-200/30">
            <div className="flex items-center space-x-3">
              <Lock className="w-6 h-6 text-amber-600" />
              <div>
                <h3 className="font-semibold text-amber-800">Unlock Premium Rewards</h3>
                <p className="text-amber-700">
                  Reach Adult stage (1700+ XP) to unlock Groceries & Essentials rewards
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-12">
          {Object.entries(groupedRewards).map(([category, categoryRewards]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-emerald-800 mb-6">{category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryRewards.map((reward) => {
                  const Icon = reward.icon
                  const isRedeemed = redeemedRewards.includes(reward.id)
                  const canAfford = userTokens >= reward.cost
                  const isLocked = !reward.available

                  return (
                    <div
                      key={reward.id}
                      className={`backdrop-blur-xl rounded-2xl p-6 border transition-all duration-300 ${
                        isLocked
                          ? 'bg-gray-100/20 border-gray-200/30'
                          : 'bg-white/20 border-white/30 hover:bg-white/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isLocked
                            ? 'bg-gray-300'
                            : 'bg-gradient-to-br from-emerald-400 to-teal-500'
                        }`}>
                          {isLocked ? (
                            <Lock className="w-6 h-6 text-gray-500" />
                          ) : (
                            <Icon className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div className={`text-right ${isLocked ? 'text-gray-500' : 'text-emerald-600'}`}>
                          <div className="text-lg font-bold">{reward.cost} ECC</div>
                        </div>
                      </div>

                      <h3 className={`text-lg font-semibold mb-2 ${
                        isLocked ? 'text-gray-600' : 'text-emerald-800'
                      }`}>
                        {reward.title}
                      </h3>
                      <p className={`text-sm mb-6 ${
                        isLocked ? 'text-gray-500' : 'text-emerald-700'
                      }`}>
                        {reward.description}
                      </p>

                      <button
                        onClick={() => handleRedeem(reward)}
                        disabled={isRedeemed || !canAfford || isLocked}
                        className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                          isRedeemed
                            ? 'bg-green-500 text-white cursor-default'
                            : isLocked
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : !canAfford
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 hover:shadow-lg'
                        }`}
                      >
                        {isRedeemed ? (
                          <div className="flex items-center justify-center space-x-2">
                            <Check className="w-4 h-4" />
                            <span>Redeemed</span>
                          </div>
                        ) : isLocked ? (
                          <div className="flex items-center justify-center space-x-2">
                            <Lock className="w-4 h-4" />
                            <span>Locked</span>
                          </div>
                        ) : !canAfford ? (
                          'Insufficient Tokens'
                        ) : (
                          'Redeem Now'
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 backdrop-blur-xl bg-white/20 rounded-2xl p-8 border border-white/30">
          <h2 className="text-2xl font-semibold text-emerald-800 mb-4">
            How to Earn More Tokens
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Bus className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-emerald-800 mb-2">Use Public Transport</h3>
              <p className="text-emerald-700 text-sm">Earn 1 ECC + 10 XP per trip</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-emerald-800 mb-2">Join Cleanup Events</h3>
              <p className="text-emerald-700 text-sm">Earn 1 ECC + 18 XP per event</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-emerald-800 mb-2">Complete All Actions</h3>
              <p className="text-emerald-700 text-sm">Maximize your earning potential</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rewards
