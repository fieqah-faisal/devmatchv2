import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Actions from './pages/Actions'
import MyEcoPet from './pages/MyEcoPet'
import Rewards from './pages/Rewards'
import Dashboard from './pages/Dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [userTokens, setUserTokens] = useState(0)
  const [userXP, setUserXP] = useState(0)
  const [activityHistory, setActivityHistory] = useState<Array<{
    id: string
    action: string
    xp: number
    tokens: number
    timestamp: Date
  }>>([])

  const addActivity = (action: string, xp: number, tokens: number) => {
    const newActivity = {
      id: Date.now().toString(),
      action,
      xp,
      tokens,
      timestamp: new Date()
    }
    setActivityHistory(prev => [newActivity, ...prev])
    setUserTokens(prev => prev + tokens)
    setUserXP(prev => prev + xp)
  }

  const spendTokens = (amount: number) => {
    if (userTokens >= amount) {
      setUserTokens(prev => prev - amount)
      return true
    }
    return false
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'actions':
        return <Actions onAddActivity={addActivity} />
      case 'ecopet':
        return <MyEcoPet userXP={userXP} />
      case 'rewards':
        return <Rewards userTokens={userTokens} onSpendTokens={spendTokens} userXP={userXP} />
      case 'dashboard':
        return <Dashboard 
          userTokens={userTokens} 
          userXP={userXP} 
          activityHistory={activityHistory} 
        />
      default:
        return <Home />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 font-inter">
      <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')] bg-cover bg-center opacity-5"></div>
      <div className="relative z-10">
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          userTokens={userTokens}
        />
        <main className="pt-20">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App
