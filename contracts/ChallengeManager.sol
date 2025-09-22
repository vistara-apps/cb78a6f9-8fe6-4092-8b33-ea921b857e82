// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./EcoCoin.sol";

/**
 * @title ChallengeManager
 * @dev Manages carbon reduction challenges and reward distribution for EcoTrack
 */
contract ChallengeManager is Ownable, ReentrancyGuard {
    EcoCoin public ecoCoin;

    // Challenge structure
    struct Challenge {
        uint256 id;
        string name;
        string description;
        string category; // "energy", "food", "transport", "general"
        uint256 startTime;
        uint256 endTime;
        uint256 rewardAmount; // EcoCoins to award
        uint256 targetValue; // Target metric to achieve
        string unit; // Unit of measurement
        bool isActive;
        uint256 participantCount;
    }

    // Participant structure
    struct Participant {
        address user;
        uint256 challengeId;
        uint256 joinedAt;
        uint256 progress;
        uint256 targetValue;
        bool isCompleted;
        bool rewardClaimed;
    }

    // State variables
    mapping(uint256 => Challenge) public challenges;
    mapping(uint256 => mapping(address => Participant)) public participants;
    mapping(address => uint256[]) public userChallenges;

    uint256 public nextChallengeId = 1;
    uint256 public totalChallengesCreated;

    // Events
    event ChallengeCreated(uint256 indexed challengeId, string name, uint256 rewardAmount);
    event ChallengeJoined(uint256 indexed challengeId, address indexed user);
    event ChallengeCompleted(uint256 indexed challengeId, address indexed user, uint256 rewardAmount);
    event ProgressUpdated(uint256 indexed challengeId, address indexed user, uint256 newProgress);
    event RewardClaimed(uint256 indexed challengeId, address indexed user, uint256 amount);

    constructor(address _ecoCoin, address initialOwner) Ownable(initialOwner) {
        require(_ecoCoin != address(0), "Invalid EcoCoin address");
        ecoCoin = EcoCoin(_ecoCoin);
    }

    /**
     * @dev Create a new challenge
     * @param name Challenge name
     * @param description Challenge description
     * @param category Challenge category
     * @param duration Duration in seconds
     * @param rewardAmount EcoCoins reward
     * @param targetValue Target metric value
     * @param unit Unit of measurement
     */
    function createChallenge(
        string calldata name,
        string calldata description,
        string calldata category,
        uint256 duration,
        uint256 rewardAmount,
        uint256 targetValue,
        string calldata unit
    ) external onlyOwner {
        require(bytes(name).length > 0, "Name cannot be empty");
        require(bytes(description).length > 0, "Description cannot be empty");
        require(rewardAmount > 0, "Reward amount must be greater than 0");
        require(targetValue > 0, "Target value must be greater than 0");
        require(duration > 0, "Duration must be greater than 0");

        uint256 challengeId = nextChallengeId++;
        uint256 startTime = block.timestamp;
        uint256 endTime = startTime + duration;

        challenges[challengeId] = Challenge({
            id: challengeId,
            name: name,
            description: description,
            category: category,
            startTime: startTime,
            endTime: endTime,
            rewardAmount: rewardAmount,
            targetValue: targetValue,
            unit: unit,
            isActive: true,
            participantCount: 0
        });

        totalChallengesCreated++;

        emit ChallengeCreated(challengeId, name, rewardAmount);
    }

    /**
     * @dev Join a challenge
     * @param challengeId ID of the challenge to join
     */
    function joinChallenge(uint256 challengeId) external nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        require(challenge.id != 0, "Challenge does not exist");
        require(challenge.isActive, "Challenge is not active");
        require(block.timestamp >= challenge.startTime, "Challenge has not started");
        require(block.timestamp <= challenge.endTime, "Challenge has ended");

        // Check if user is already participating
        require(
            participants[challengeId][msg.sender].user == address(0),
            "Already participating in this challenge"
        );

        participants[challengeId][msg.sender] = Participant({
            user: msg.sender,
            challengeId: challengeId,
            joinedAt: block.timestamp,
            progress: 0,
            targetValue: challenge.targetValue,
            isCompleted: false,
            rewardClaimed: false
        });

        userChallenges[msg.sender].push(challengeId);
        challenge.participantCount++;

        emit ChallengeJoined(challengeId, msg.sender);
    }

    /**
     * @dev Update progress for a participant (called by authorized oracle/backend)
     * @param challengeId Challenge ID
     * @param user User address
     * @param newProgress New progress value
     */
    function updateProgress(
        uint256 challengeId,
        address user,
        uint256 newProgress
    ) external onlyOwner {
        Participant storage participant = participants[challengeId][user];
        require(participant.user != address(0), "User not participating in challenge");

        Challenge storage challenge = challenges[challengeId];
        require(challenge.isActive, "Challenge is not active");
        require(block.timestamp <= challenge.endTime, "Challenge has ended");

        participant.progress = newProgress;

        emit ProgressUpdated(challengeId, user, newProgress);

        // Check if challenge is completed
        if (newProgress >= participant.targetValue && !participant.isCompleted) {
            _completeChallenge(challengeId, user);
        }
    }

    /**
     * @dev Manually complete a challenge (for admin override)
     * @param challengeId Challenge ID
     * @param user User address
     */
    function completeChallenge(uint256 challengeId, address user) external onlyOwner {
        Participant storage participant = participants[challengeId][user];
        require(participant.user != address(0), "User not participating in challenge");
        require(!participant.isCompleted, "Challenge already completed");

        Challenge storage challenge = challenges[challengeId];
        require(challenge.isActive, "Challenge is not active");

        _completeChallenge(challengeId, user);
    }

    /**
     * @dev Claim reward for completed challenge
     * @param challengeId Challenge ID
     */
    function claimReward(uint256 challengeId) external nonReentrant {
        Participant storage participant = participants[challengeId][msg.sender];
        require(participant.user != address(0), "Not participating in challenge");
        require(participant.isCompleted, "Challenge not completed");
        require(!participant.rewardClaimed, "Reward already claimed");

        Challenge storage challenge = challenges[challengeId];
        require(challenge.isActive, "Challenge is not active");

        participant.rewardClaimed = true;

        // Mint EcoCoins reward
        ecoCoin.mintReward(msg.sender, challenge.rewardAmount, "Challenge completion reward");

        emit RewardClaimed(challengeId, msg.sender, challenge.rewardAmount);
    }

    /**
     * @dev Get challenge details
     * @param challengeId Challenge ID
     */
    function getChallenge(uint256 challengeId) external view returns (Challenge memory) {
        return challenges[challengeId];
    }

    /**
     * @dev Get participant details
     * @param challengeId Challenge ID
     * @param user User address
     */
    function getParticipant(uint256 challengeId, address user) external view returns (Participant memory) {
        return participants[challengeId][user];
    }

    /**
     * @dev Get all active challenges
     */
    function getActiveChallenges() external view returns (Challenge[] memory) {
        uint256 activeCount = 0;

        // Count active challenges
        for (uint256 i = 1; i < nextChallengeId; i++) {
            if (challenges[i].isActive && block.timestamp <= challenges[i].endTime) {
                activeCount++;
            }
        }

        Challenge[] memory activeChallenges = new Challenge[](activeCount);
        uint256 index = 0;

        // Populate active challenges
        for (uint256 i = 1; i < nextChallengeId; i++) {
            if (challenges[i].isActive && block.timestamp <= challenges[i].endTime) {
                activeChallenges[index] = challenges[i];
                index++;
            }
        }

        return activeChallenges;
    }

    /**
     * @dev Get user's challenges
     * @param user User address
     */
    function getUserChallenges(address user) external view returns (uint256[] memory) {
        return userChallenges[user];
    }

    /**
     * @dev Deactivate a challenge (admin only)
     * @param challengeId Challenge ID
     */
    function deactivateChallenge(uint256 challengeId) external onlyOwner {
        challenges[challengeId].isActive = false;
    }

    /**
     * @dev Internal function to complete a challenge
     */
    function _completeChallenge(uint256 challengeId, address user) internal {
        Participant storage participant = participants[challengeId][user];
        Challenge storage challenge = challenges[challengeId];

        participant.isCompleted = true;

        emit ChallengeCompleted(challengeId, user, challenge.rewardAmount);
    }

    /**
     * @dev Emergency withdraw EcoCoins (only owner)
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(uint256 amount) external onlyOwner {
        ecoCoin.transfer(owner(), amount);
    }
}

