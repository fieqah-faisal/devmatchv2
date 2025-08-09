# EcoCred - Blockchain Sustainability Platform

A blockchain-powered sustainability rewards platform featuring EcoPet Non-Fungible Agents (NFAs) that evolve based on your eco-friendly actions.

## Features

### 🌱 EcoPet Non-Fungible Agents
- **Blockchain-based NFTs**: Your EcoPet lives on the blockchain as an ERC721 token
- **Activity-driven evolution**: Complete sustainable actions to earn XP and level up your pet
- **Dynamic mood system**: Pet mood changes based on blockchain activity timestamps
- **Stage progression**: Baby → Youth → Adult stages based on accumulated XP

### 🔗 Smart Contract Integration
- **ERC721URIStorage**: Full NFT functionality with metadata support
- **Activity recording**: All eco-actions are recorded on-chain
- **XP system**: Transparent, blockchain-verified experience points
- **Mood tracking**: Time-based mood system using blockchain timestamps

### 🌍 Sustainable Actions
- **Public Transportation**: 10 XP per action
- **Community Cleanup**: 18 XP per action  
- **Recycling**: 15 XP per action
- **Tree Planting**: 20 XP per action

### 🎮 Gamification
- **Level system**: 100 XP per level
- **Achievement system**: Unlock rewards as you progress
- **Interactive pet**: Click to interact with your EcoPet
- **Real-time updates**: Blockchain data synced with UI

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Blockchain**: Ethereum, Solidity ^0.8.20
- **Web3**: Ethers.js v6, MetaMask integration
- **Smart Contracts**: OpenZeppelin (ERC721URIStorage, Ownable)
- **Build Tool**: Vite

## Smart Contract Architecture

### EcoPet Contract
```solidity
contract EcoPet is ERC721URIStorage, Ownable {
    // Core functionality
    - mintPet(): Create new EcoPet NFAs
    - recordActivity(): Record sustainable actions on-chain
    - getLevel(): Calculate level from XP
    - getStage(): Determine evolution stage
    - getMood(): Time-based mood system
}
```

### Activity Types
- `PublicTransport` (10 XP)
- `CleanupEvent` (18 XP)  
- `Recycle` (15 XP)
- `TreePlanting` (20 XP)
- `Workshop` (12 XP)

### Evolution Stages
- **Baby**: < 700 XP
- **Youth**: 700-1700 XP  
- **Adult**: > 1700 XP

### Mood System
- **Happy**: ≤ 3 days since last action
- **Neutral**: 4-7 days since last action
- **Sad**: > 7 days since last action

## Getting Started

### Prerequisites
- Node.js 16+
- MetaMask wallet
- Ethereum testnet ETH

### Installation
```bash
npm install
npm run dev
```

### Wallet Connection
1. Install MetaMask browser extension
2. Connect to desired network
3. Click "Connect Wallet" in the app
4. Mint your first EcoPet NFA
5. Start recording sustainable actions!

## Contract Deployment

The EcoPet smart contract needs to be deployed to your chosen network. Update the contract address in:
```typescript
// src/hooks/useEcoPet.ts
const ECOPET_CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS'
```

## Future Roadmap

### Stage 2: EcoCred Token Integration
- ERC20 token rewards for activities
- Token-based XP system
- Marketplace functionality
- Staking mechanisms

### Stage 3: Advanced Features
- Multi-chain support
- DAO governance
- Carbon credit integration
- Real-world partnerships

## Contributing

This project was built with ChatAndBuild - a conversation-driven development platform. Contributions are welcome!

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ using ChatAndBuild
