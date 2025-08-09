import React from 'react'
import { BarChart3, TrendingUp, Calendar, Award, Coins, Zap } from 'lucide-react'

interface DashboardProps {
  userTokens: number
  userXP: number
  activityHistory: Array<{
    id: string
    action: string
    xp: number
    tokens: number
    timestamp: Date
  }>
}

const Dashboard: React.FC<DashboardProps> = ({ userTokens, userXP, activityHistory }) => {
  const walletAddress = '0x742d35Cc6634C0532925a3b8D4C9db4C4b8b8b8b'
  const level = Math.floor(userXP / 100) + 1
  const xpForNext = ((Math.floor(userXP / 100) + 1) * 100) - userXP
  const progress = ((userXP % 100) / 100) * 100

  const getStage = (xp: number) => {
    if (xp < 700) return 'Baby'
    if (xp < 1700) return 'Youth'
    return 'Adult'
  }

  const totalActions = activityHistory.length
  const thisWeekActions = activityHistory.filter(
    activity => new Date().getTime() - activity.timestamp.getTime() < 7 * 24 * 60 * 60 * 1000
  ).length

  const actionBreakdown = activityHistory.reduce((acc, activity) => {
    acc[activity.action] = (acc[activity.action] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-800 mb-4">
            Dashboard
          </h1>
          <p className="text-xl text-emerald-700">
            Track your sustainability journey and environmental impact
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-emerald-800 mb-1">{userTokens}</div>
            <div className="text-emerald-600 text-sm">ECC Tokens</div>
          </div>

          <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-emerald-800 mb-1">{userXP}</div>
            <div className="text-emerald-600 text-sm">Total XP</div>
          </div>

          <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-emerald-800 mb-1">{level}</div>
            <div className="text-emerald-600 text-sm">Level</div>
          </div>

          <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-emerald-800 mb-1">{totalActions}</div>
            <div className="text-emerald-600 text-sm">Actions</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30 mb-6">
              <h2 className="text-xl font-semibold text-emerald-800 mb-4">Profile</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-emerald-600">Wallet Address</label>
                  <div className="text-emerald-800 font-mono text-sm bg-white/20 rounded-lg p-2 mt-1">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-emerald-600">EcoPet Stage</label>
                  <div className="text-emerald-800 font-semibold">{getStage(userXP)}</div>
                </div>
                <div>
                  <label className="text-sm text-emerald-600">Current Level</label>
                  <div className="text-emerald-800 font-semibold">Level {level}</div>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h2 className="text-xl font-semibold text-emerald-800 mb-4">Level Progress</h2>
              <div className="mb-4">
                <div className="flex justify-between text-sm text-emerald-700 mb-2">
                  <span>Level {level}</span>
                  <span>{xpForNext} XP to next level</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3 backdrop-blur-sm">
                  <div
                    className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-800">{userXP}</div>
                <div className="text-emerald-600 text-sm">Total Experience Points</div>
              </div>
            </div>
          </div>

          {/* Activity History & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Activity Breakdown */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h2 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Activity Breakdown
              </h2>
              {Object.keys(actionBreakdown).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(actionBreakdown).map(([action, count]) => (
                    <div key={action} className="flex items-center justify-between">
                      <span className="text-emerald-700">{action}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-white/20 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-emerald-400 to-teal-500 h-2 rounded-full"
                            style={{ width: `${(count / totalActions) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-emerald-800 font-semibold w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-emerald-600">
                  <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No activities yet. Start taking sustainable actions!</p>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h2 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Recent Activity
              </h2>
              {activityHistory.length > 0 ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {activityHistory.slice(0, 10).map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                      <div>
                        <div className="font-medium text-emerald-800">{activity.action}</div>
                        <div className="text-sm text-emerald-600">
                          {activity.timestamp.toLocaleDateString()} at {activity.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-800 font-semibold">+{activity.tokens} ECC</div>
                        <div className="text-sm text-emerald-600">+{activity.xp} XP</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-emerald-600">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No activity history yet. Complete your first action to get started!</p>
                </div>
              )}
            </div>

            {/* Weekly Summary */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h2 className="text-xl font-semibold text-emerald-800 mb-4">This Week</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-800">{thisWeekActions}</div>
                  <div className="text-emerald-600 text-sm">Actions Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-800">
                    {activityHistory.filter(a => new Date().getTime() - a.timestamp.getTime() < 7 * 24 * 60 * 60 * 1000)
                      .reduce((sum, a) => sum + a.xp, 0)}
                  </div>
                  <div className="text-emerald-600 text-sm">XP Earned</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
