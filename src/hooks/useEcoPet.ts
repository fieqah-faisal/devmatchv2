import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { EcoPetABI } from '../contracts/EcoPetABI'
import { useWeb3 } from './useWeb3'

// Contract address - update this when deployed
const ECOPET_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' // Placeholder

export enum ActivityType {
  PublicTransport = 0,
  CleanupEvent = 1,
  Recycle = 2,
  TreePlanting = 3,
  Workshop = 4
}

export interface EcoPetData {
  tokenId: number
  xp: number
  level: number
  stage: string
  mood: string
  lastAction: number
  owner: string
}

export const useEcoPet = () => {
  const { provider, signer, account, isConnected } = useWeb3()
  const [petData, setPetData] = useState<EcoPetData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getContract = () => {
    if (!provider || !signer) return null
    return new ethers.Contract(ECOPET_CONTRACT_ADDRESS, EcoPetABI, signer)
  }

  const loadPetData = async (tokenId: number) => {
    if (!provider || !account) return

    setIsLoading(true)
    setError(null)

    try {
      // Temporary: Return mock data when contract not deployed
      if (ECOPET_CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
        setTimeout(() => {
          setPetData({
            tokenId: 1,
            xp: 350,
            level: 3,
            stage: 'Baby',
            mood: 'Happy',
            lastAction: Math.floor(Date.now() / 1000) - 86400, // 1 day ago
            owner: account
          })
          setIsLoading(false)
        }, 1000)
        return
      }

      const contract = new ethers.Contract(ECOPET_CONTRACT_ADDRESS, EcoPetABI, provider)
      
      const [xp, level, stage, mood, lastAction, owner] = await Promise.all([
        contract.xp(tokenId),
        contract.getLevel(tokenId),
        contract.getStage(tokenId),
        contract.getMood(tokenId),
        contract.lastAction(tokenId),
        contract.ownerOf(tokenId)
      ])

      setPetData({
        tokenId,
        xp: Number(xp),
        level: Number(level),
        stage,
        mood,
        lastAction: Number(lastAction),
        owner
      })
    } catch (err: any) {
      setError(err.message || 'Failed to load pet data')
    } finally {
      setIsLoading(false)
    }
  }

  const recordActivity = async (tokenId: number, activity: ActivityType) => {
    // Temporary: Return success when contract not deployed
    if (ECOPET_CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
      setIsLoading(true)
      setTimeout(() => {
        // Simulate XP gain
        if (petData) {
          const xpGain = [10, 18, 15, 20, 12][activity]
          setPetData(prev => prev ? {
            ...prev,
            xp: prev.xp + xpGain,
            level: Math.floor((prev.xp + xpGain) / 100),
            lastAction: Math.floor(Date.now() / 1000)
          } : null)
        }
        setIsLoading(false)
      }, 1500)
      return true
    }

    const contract = getContract()
    if (!contract) {
      setError('Wallet not connected')
      return false
    }

    setIsLoading(true)
    setError(null)

    try {
      const tx = await contract.recordActivity(tokenId, activity)
      await tx.wait()
      
      // Reload pet data after successful transaction
      await loadPetData(tokenId)
      return true
    } catch (err: any) {
      setError(err.message || 'Failed to record activity')
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const mintPet = async (to: string, tokenURI: string) => {
    // Temporary: Return success when contract not deployed
    if (ECOPET_CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
      setIsLoading(true)
      setTimeout(() => {
        setPetData({
          tokenId: 1,
          xp: 0,
          level: 0,
          stage: 'Baby',
          mood: 'Happy',
          lastAction: Math.floor(Date.now() / 1000),
          owner: to
        })
        setIsLoading(false)
      }, 2000)
      return 1
    }

    const contract = getContract()
    if (!contract) {
      setError('Wallet not connected')
      return false
    }

    setIsLoading(true)
    setError(null)

    try {
      const tx = await contract.mintPet(to, tokenURI)
      const receipt = await tx.wait()
      
      // Extract token ID from events
      const event = receipt.logs.find((log: any) => 
        log.topics[0] === ethers.id('PetMinted(address,uint256)')
      )
      
      if (event) {
        const tokenId = Number(ethers.AbiCoder.defaultAbiCoder().decode(['uint256'], event.topics[2])[0])
        await loadPetData(tokenId)
        return tokenId
      }
      
      return true
    } catch (err: any) {
      setError(err.message || 'Failed to mint pet')
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const getUserPets = async () => {
    if (!provider || !account) return []

    // Temporary: Return mock pet ID when contract not deployed
    if (ECOPET_CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
      return [1] // Mock pet ID
    }

    setIsLoading(true)
    setError(null)

    try {
      const contract = new ethers.Contract(ECOPET_CONTRACT_ADDRESS, EcoPetABI, provider)
      
      // Get all PetMinted events for this user
      const filter = contract.filters.PetMinted(account)
      const events = await contract.queryFilter(filter)
      
      const petIds = events.map(event => Number(event.args?.tokenId))
      return petIds
    } catch (err: any) {
      setError(err.message || 'Failed to load user pets')
      return []
    } finally {
      setIsLoading(false)
    }
  }

  return {
    petData,
    isLoading,
    error,
    loadPetData,
    recordActivity,
    mintPet,
    getUserPets,
    isConnected: isConnected && true // Always return true when wallet connected for testing
  }
}
