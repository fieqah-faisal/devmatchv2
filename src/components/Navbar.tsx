import React from 'react'
import { Home, Zap, Heart, Gift, BarChart3, Coins } from 'lucide-react'
import WalletConnect from './WalletConnect'

interface NavbarProps {
  currentPage: string
  setCurrentPage: (page: string) => void
  userTokens: number
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, userTokens }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'actions', label: 'Actions', icon: Zap },
    { id: 'ecopet', label: 'My EcoPet', icon: Heart },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-emerald-800">EcoCred</span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    currentPage === item.id
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'text-emerald-700 hover:bg-white/20 hover:text-emerald-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Token Balance */}
            <div className="flex items-center space-x-1 bg-emerald-100/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-emerald-200/50">
              <Coins className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-800 font-semibold">{userTokens} ECC</span>
            </div>

            {/* Wallet Connect */}
            <WalletConnect />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex items-center justify-between space-x-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg font-medium transition-all duration-300 min-w-0 flex-shrink-0 ${
                    currentPage === item.id
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'text-emerald-700 hover:bg-white/20 hover:text-emerald-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
