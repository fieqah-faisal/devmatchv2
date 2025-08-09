import React, { useState, useEffect } from 'react'
import { Heart, Star, TrendingUp, Award, Wallet, RefreshCw } from 'lucide-react'
import { useWeb3 } from '../hooks/useWeb3'
import { useEcoPet } from '../hooks/useEcoPet'

interface MyEcoPetProps {
  userXP: number
}

const MyEcoPet: React.FC<MyEcoPetProps> = ({ userXP }) => {
  const [currentMood, setCurrentMood] = useState('happy')
  const [showSpeechBubble, setShowSpeechBubble] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const { isConnected, account } = useWeb3()
  const { petData, isLoading, error, loadPetData, getUserPets, mintPet } = useEcoPet()

  // Use blockchain data if available, otherwise fall back to local state
  const displayXP = petData ? petData.xp : userXP
  const displayLevel = petData ? petData.level : Math.floor(userXP / 100) + 1
  const displayStage = petData ? petData.stage : getStage(userXP)
  const displayMood = petData ? petData.mood.toLowerCase() : getMood(userXP)

  function getStage(xp: number) {
    if (xp < 700) return 'Baby'
    if (xp < 1700) return 'Youth'
    return 'Adult'
  }

  function getMood(xp: number) {
    if (xp === 0) return 'sleepy'
    if (xp < 300) return 'curious'
    if (xp < 700) return 'happy'
    if (xp < 1200) return 'excited'
    if (xp < 1700) return 'proud'
    return 'wise'
  }

  const getXPForNextLevel = (xp: number) => ((Math.floor(xp / 100) + 1) * 100) - xp
  const getProgressPercentage = (xp: number) => ((xp % 100) / 100) * 100

  const xpForNext = getXPForNextLevel(displayXP)
  const progress = getProgressPercentage(displayXP)

  // Speech bubble messages based on mood
  const getSpeechMessage = (mood: string) => {
    const messages = {
      sleepy: ["Zzz... I'm waiting for our first eco-adventure!", "Wake me up when we save the planet!", "💤"],
      curious: ["What eco-action should we try next?", "I'm learning so much about sustainability!", "🌱"],
      happy: ["Great job on those eco-actions!", "I'm growing stronger with each good deed!", "😊"],
      excited: ["Wow! Look how much we've accomplished!", "I can feel myself getting bigger!", "🎉"],
      proud: ["We're making a real difference together!", "I'm so proud of our progress!", "✨"],
      wise: ["We've become true environmental champions!", "Our journey has made us both wiser!", "🌟"],
      neutral: ["I'm doing okay, but I miss our eco-adventures!", "Let's do some sustainable actions together!", "😐"],
      sad: ["I'm feeling lonely... Let's save the planet together!", "I need some eco-action love!", "😢"]
    }
    const moodMessages = messages[mood as keyof typeof messages] || messages.happy
    return moodMessages[Math.floor(Math.random() * moodMessages.length)]
  }

  // Update mood and speech bubble
  useEffect(() => {
    const newMood = displayMood
    setCurrentMood(newMood)
    
    // Animate speech bubble change
    setShowSpeechBubble(false)
    setTimeout(() => setShowSpeechBubble(true), 300)
    
    // Trigger pet animation
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 1000)
  }, [displayXP, petData])

  // Auto-update speech bubble every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSpeechBubble(false)
      setTimeout(() => setShowSpeechBubble(true), 300)
    }, 10000)
    
    return () => clearInterval(interval)
  }, [currentMood])

  // Load user's pets when connected
  useEffect(() => {
    if (isConnected && account) {
      getUserPets().then(petIds => {
        if (petIds.length > 0) {
          loadPetData(petIds[0]) // Load first pet
        }
      })
    }
  }, [isConnected, account])

  const achievements = [
    { name: 'First Steps', description: 'Complete your first action', unlocked: displayXP > 0 },
    { name: 'Green Warrior', description: 'Reach 500 XP', unlocked: displayXP >= 500 },
    { name: 'Eco Champion', description: 'Reach Youth stage', unlocked: displayXP >= 700 },
    { name: 'Planet Protector', description: 'Reach Adult stage', unlocked: displayXP >= 1700 },
  ]

  const handlePetClick = () => {
    setIsAnimating(true)
    setShowSpeechBubble(false)
    setTimeout(() => {
      setShowSpeechBubble(true)
      setIsAnimating(false)
    }, 500)
  }

  const handleMintPet = async () => {
    if (!account) return
    
    const tokenURI = "https://cdn.chatandbuild.com/metadata/ecopet-default.json" // Placeholder metadata
    await mintPet(account, tokenURI)
  }

  const handleRefreshData = () => {
    if (petData) {
      loadPetData(petData.tokenId)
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
                Connect your MetaMask wallet to view your EcoPet Non-Fungible Agent.
              </p>
              <p className="text-emerald-600 text-sm">
                Your EcoPet lives on the blockchain as an NFT that evolves with your sustainable actions!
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
            My EcoPet NFA
          </h1>
          <p className="text-xl text-emerald-700">
            Your Non-Fungible Agent that grows with your sustainable actions
          </p>
          {petData && (
            <div className="mt-4 flex items-center justify-center space-x-4">
              <div className="inline-flex items-center space-x-2 bg-emerald-100/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-emerald-200/50">
                <span className="text-emerald-700">Token ID: #{petData.tokenId}</span>
              </div>
              <button
                onClick={handleRefreshData}
                disabled={isLoading}
                className="p-2 bg-emerald-100/50 hover:bg-emerald-200/50 rounded-lg border border-emerald-200/50 transition-colors"
                title="Refresh blockchain data"
              >
                <RefreshCw className={`w-4 h-4 text-emerald-600 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 bg-red-100/50 backdrop-blur-sm border border-red-200/50 rounded-lg p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {!petData && !isLoading && (
          <div className="mb-8 text-center">
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-8 border border-white/30">
              <h3 className="text-xl font-semibold text-emerald-800 mb-4">No EcoPet Found</h3>
              <p className="text-emerald-700 mb-6">
                You don't have an EcoPet yet. Mint your first Non-Fungible Agent to get started!
              </p>
              <button
                onClick={handleMintPet}
                disabled={isLoading}
                className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                {isLoading ? 'Minting...' : 'Mint My EcoPet NFA'}
              </button>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pet Display */}
          <div className="backdrop-blur-xl bg-white/20 rounded-3xl p-8 border border-white/30">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                {/* Speech Bubble */}
                <div 
                  className={`absolute -top-20 left-1/2 transform -translate-x-1/2 transition-all duration-300 z-10 ${
                    showSpeechBubble ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                >
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg border border-emerald-200/50 relative max-w-48">
                    <p className="text-emerald-800 text-xs font-medium text-center leading-tight">
                      {getSpeechMessage(currentMood)}
                    </p>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-white/95"></div>
                  </div>
                </div>

                {/* EcoPet Illustration */}
                <div 
                  className={`relative cursor-pointer transition-all duration-500 ${
                    isAnimating ? 'animate-bounce scale-110' : 'hover:scale-105'
                  }`}
                  onClick={handlePetClick}
                >
                  <img
                    src="https://cdn.chatandbuild.com/users/688b11cfde83ff4065553da3/ecopet-1-1754728291971-914207748.png"
                    alt={`EcoPet ${displayStage}`}
                    className={`object-contain transition-all duration-500 ${
                      currentMood === 'excited' ? 'animate-pulse' : ''
                    } ${
                      displayStage === 'Adult' ? 'w-56 h-56' : displayStage === 'Youth' ? 'w-48 h-48' : 'w-40 h-40'
                    }`}
                  />
                  
                  {/* Floating particles effect */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className={`absolute w-2 h-2 bg-emerald-400/60 rounded-full animate-ping ${
                          i === 0 ? 'top-4 right-8 animation-delay-0' :
                          i === 1 ? 'top-12 left-6 animation-delay-1000' :
                          'bottom-8 right-12 animation-delay-2000'
                        }`}
                        style={{
                          animationDelay: `${i * 1000}ms`,
                          animationDuration: '3s'
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Level Badge */}
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg animate-pulse">
                  {displayLevel}
                </div>

                {/* Mood Indicator */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 border border-emerald-200/50">
                  <span className="text-emerald-700 text-xs font-medium capitalize">{currentMood}</span>
                </div>
              </div>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-emerald-800 mb-2">
                EcoPet NFA - {displayStage} Stage
              </h2>
              <p className="text-emerald-700">Level {displayLevel} • Feeling {currentMood}</p>
              {petData && (
                <p className="text-emerald-600 text-sm mt-1">
                  Blockchain-verified Non-Fungible Agent
                </p>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-emerald-700 mb-2">
                <span>XP Progress</span>
                <span>{xpForNext} XP to next level</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 backdrop-blur-sm">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full transition-all duration-500 relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-800">{displayXP}</div>
                <div className="text-sm text-emerald-600">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-800">{displayLevel}</div>
                <div className="text-sm text-emerald-600">Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-800">{displayStage}</div>
                <div className="text-sm text-emerald-600">Stage</div>
              </div>
            </div>

            {/* Interactive Tip */}
            <div className="mt-6 text-center">
              <p className="text-emerald-600 text-sm">💡 Click on your EcoPet to interact!</p>
            </div>
          </div>

          {/* Pet Info & Achievements */}
          <div className="space-y-6">
            {/* Blockchain Info */}
            {petData && (
              <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
                <h3 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Blockchain Data
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Token ID:</span>
                    <span className="text-emerald-800 font-medium">#{petData.tokenId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Owner:</span>
                    <span className="text-emerald-800 font-mono text-xs">
                      {petData.owner.slice(0, 6)}...{petData.owner.slice(-4)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Last Action:</span>
                    <span className="text-emerald-800 font-medium">
                      {new Date(petData.lastAction * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Blockchain Mood:</span>
                    <span className="text-emerald-800 font-medium capitalize">{petData.mood}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Stage Info */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h3 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2" />
                Stage Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-emerald-700">Baby Stage:</span>
                  <span className="text-emerald-800 font-medium">Under 700 XP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Youth Stage:</span>
                  <span className="text-emerald-800 font-medium">700 - 1700 XP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Adult Stage:</span>
                  <span className="text-emerald-800 font-medium">Over 1700 XP</span>
                </div>
              </div>
            </div>

            {/* Blockchain Mood System */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h3 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                Blockchain Mood System
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-emerald-700">Happy:</span>
                  <span className="text-emerald-600">Within 3 days of last action</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Neutral:</span>
                  <span className="text-emerald-600">4-7 days since last action</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Sad:</span>
                  <span className="text-emerald-600">Over 7 days since last action</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h3 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Achievements
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                      achievement.unlocked
                        ? 'bg-emerald-100/50 border border-emerald-200/50 animate-pulse'
                        : 'bg-gray-100/30 border border-gray-200/30'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        achievement.unlocked
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-300 text-gray-500'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${achievement.unlocked ? 'text-emerald-800' : 'text-gray-600'}`}>
                        {achievement.name}
                      </div>
                      <div className={`text-sm ${achievement.unlocked ? 'text-emerald-600' : 'text-gray-500'}`}>
                        {achievement.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Care Instructions */}
            <div className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 border border-white/30">
              <h3 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                NFA Care Instructions
              </h3>
              <p className="text-emerald-700 mb-3">
                Your EcoPet Non-Fungible Agent evolves on the blockchain:
              </p>
              <ul className="space-y-2 text-emerald-700">
                <li>• Record eco-actions on-chain to earn XP</li>
                <li>• Every 100 XP = 1 level increase</li>
                <li>• Watch your NFA evolve through different stages</li>
                <li>• Mood changes based on blockchain activity</li>
                <li>• All progress is permanently stored on-chain!</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyEcoPet
