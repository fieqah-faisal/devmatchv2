import React from 'react'
import { Leaf, Users, Award, TrendingUp, ArrowRight } from 'lucide-react'

const Home: React.FC = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Sustainable Actions',
      description: 'Earn rewards for eco-friendly activities like using public transport and recycling'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Join thousands of eco-warriors making a difference in their communities'
    },
    {
      icon: Award,
      title: 'EcoPet Companion',
      description: 'Grow your unique digital pet as you complete sustainable actions'
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your environmental impact and see your positive contributions grow'
    }
  ]

  const stats = [
    { label: 'Active Users', value: '12,847' },
    { label: 'Trees Planted', value: '45,231' },
    { label: 'CO₂ Saved', value: '892 tons' },
    { label: 'Rewards Earned', value: '₹2.4M' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-emerald-800 mb-6">
              Earn While You
              <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Save the Planet
              </span>
            </h1>
            <p className="text-xl text-emerald-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join the blockchain-powered sustainability revolution. Earn EcoCred tokens for eco-friendly actions 
              and watch your EcoPet grow as you make a positive impact on the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="backdrop-blur-xl bg-white/20 text-emerald-800 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-300 border border-white/30">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="backdrop-blur-xl bg-white/20 rounded-2xl p-6 text-center border border-white/30 hover:bg-white/30 transition-all duration-300">
                <div className="text-3xl font-bold text-emerald-800 mb-2">{stat.value}</div>
                <div className="text-emerald-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-emerald-800 mb-4">
              How EcoCred Works
            </h2>
            <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
              Simple, rewarding, and impactful. Start your sustainability journey today.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="backdrop-blur-xl bg-white/20 rounded-2xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3">{feature.title}</h3>
                  <p className="text-emerald-700 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="backdrop-blur-xl bg-white/20 rounded-3xl p-12 border border-white/30">
            <h2 className="text-4xl font-bold text-emerald-800 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-emerald-700 mb-8">
              Connect your wallet and start earning rewards for your sustainable actions today.
            </p>
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl">
              Connect Wallet
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
