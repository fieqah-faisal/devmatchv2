// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.3/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.3/contracts/access/Ownable.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.3/contracts/token/ERC20/IERC20.sol";

contract EcoPet is ERC721URIStorage, Ownable {
    IERC20 public ecoToken; // EcoCred Token address

    uint256 public nextTokenId; // incremental ID for each new pet
    mapping(uint256 => uint256) public xp; // XP variables mapping
    mapping(uint256 => uint256) public lastAction; // timestamp of last sustainable activity

    uint256 public constant XP_PER_LEVEL = 100;

    // Sustainable activity XP values
    enum ActivityType { PublicTransport, CleanupEvent, Recycle, TreePlanting, Workshop }
    mapping(ActivityType => uint256) public activityXP;

    // Events
    event PetMinted(address indexed owner, uint256 indexed tokenId);
    event ActivityCompleted(address indexed owner, uint256 indexed tokenId, ActivityType activity, uint256 gainedXP);
    event PetLevelUp(uint256 indexed tokenId, uint256 newLevel);
   
    constructor(address _ecoToken) ERC721("EcoPet", "EPET") {
        require(_ecoToken != address(0), "Invalid token address");
        ecoToken = IERC20(_ecoToken);

        // Set XP for each activity
        activityXP[ActivityType.PublicTransport] = 10;
        activityXP[ActivityType.CleanupEvent] = 18;
        activityXP[ActivityType.Recycle] = 15;
        activityXP[ActivityType.TreePlanting] = 20;
        activityXP[ActivityType.Workshop] = 12;
    }

    // ------------------
    // Mint New EcoPet
    // ------------------
    function mintPet(address to, string memory tokenURI_) external onlyOwner {
        uint256 tokenId = nextTokenId;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI_);
        xp[tokenId] = 0;
        lastAction[tokenId] = block.timestamp;
        nextTokenId++;
        emit PetMinted(to, tokenId);
    }

    // ------------------
    // Record Sustainable Activity
    // ------------------
    function recordActivity(uint256 tokenId, ActivityType activity) external {
        require(_exists(tokenId), "Pet does not exist");
        require(ownerOf(tokenId) == msg.sender, "Not your pet");

        uint256 gained = activityXP[activity];
        xp[tokenId] += gained;
        lastAction[tokenId] = block.timestamp;

        emit ActivityCompleted(msg.sender, tokenId, activity, gained);

        uint256 newLevel = getLevel(tokenId);
        emit PetLevelUp(tokenId, newLevel);
    }

    // ------------------
    // Level & Stage
    // ------------------
    function getLevel(uint256 tokenId) public view returns (uint256) {
        return xp[tokenId] / XP_PER_LEVEL;
    }

    function getStage(uint256 tokenId) public view returns (string memory) {
        uint256 currentXP = xp[tokenId];
        if (currentXP < 700) {
            return "Baby";
        } else if (currentXP < 1700) {
            return "Youth";
        } else {
            return "Adult";
        }
    }

    // ------------------
    // Mood System
    // ------------------
    function getMood(uint256 tokenId) public view returns (string memory) {
        require(_exists(tokenId), "Pet does not exist");
        uint256 daysSince = (block.timestamp - lastAction[tokenId]) / 1 days;

        if (daysSince <= 3) {
            return "Happy";
        } else if (daysSince <= 7) {
            return "Neutral";
        } else {
            return "Sad";
        }
    }
}
