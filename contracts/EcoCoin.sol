// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/**
 * @title EcoCoin
 * @dev ERC-20 token for rewarding sustainable behavior in EcoTrack
 * EcoCoins are minted as rewards for completing carbon reduction challenges
 */
contract EcoCoin is ERC20, Ownable, ERC20Permit {
    // Events
    event RewardMinted(address indexed to, uint256 amount, string reason);
    event RewardBurned(address indexed from, uint256 amount, string reason);

    // Challenge manager contract that can mint rewards
    address public challengeManager;

    // Mapping to track total rewards earned by each user
    mapping(address => uint256) public totalEarned;

    constructor(address initialOwner)
        ERC20("EcoCoin", "ECO")
        Ownable(initialOwner)
        ERC20Permit("EcoCoin")
    {}

    /**
     * @dev Set the challenge manager contract address
     * @param _challengeManager Address of the challenge manager contract
     */
    function setChallengeManager(address _challengeManager) external onlyOwner {
        require(_challengeManager != address(0), "Invalid challenge manager address");
        challengeManager = _challengeManager;
    }

    /**
     * @dev Mint EcoCoins as rewards for sustainable actions
     * @param to Address to receive the reward
     * @param amount Amount of EcoCoins to mint
     * @param reason Reason for the reward (for transparency)
     */
    function mintReward(address to, uint256 amount, string calldata reason) external {
        require(
            msg.sender == owner() || msg.sender == challengeManager,
            "Only owner or challenge manager can mint rewards"
        );
        require(to != address(0), "Cannot mint to zero address");
        require(amount > 0, "Amount must be greater than 0");

        _mint(to, amount);
        totalEarned[to] += amount;

        emit RewardMinted(to, amount, reason);
    }

    /**
     * @dev Burn EcoCoins (for future features like redeeming for real-world rewards)
     * @param amount Amount of EcoCoins to burn
     * @param reason Reason for burning
     */
    function burnReward(uint256 amount, string calldata reason) external {
        require(amount > 0, "Amount must be greater than 0");
        require(balanceOf(msg.sender) >= amount, "Insufficient balance");

        _burn(msg.sender, amount);

        emit RewardBurned(msg.sender, amount, reason);
    }

    /**
     * @dev Get total EcoCoins earned by an address
     * @param account Address to query
     * @return Total EcoCoins earned
     */
    function getTotalEarned(address account) external view returns (uint256) {
        return totalEarned[account];
    }

    /**
     * @dev Batch mint rewards to multiple addresses
     * @param recipients Array of addresses to receive rewards
     * @param amounts Array of amounts to mint
     * @param reason Reason for the rewards
     */
    function batchMintReward(
        address[] calldata recipients,
        uint256[] calldata amounts,
        string calldata reason
    ) external {
        require(
            msg.sender == owner() || msg.sender == challengeManager,
            "Only owner or challenge manager can mint rewards"
        );
        require(recipients.length == amounts.length, "Arrays length mismatch");
        require(recipients.length > 0, "Empty recipients array");

        for (uint256 i = 0; i < recipients.length; i++) {
            require(recipients[i] != address(0), "Cannot mint to zero address");
            require(amounts[i] > 0, "Amount must be greater than 0");

            _mint(recipients[i], amounts[i]);
            totalEarned[recipients[i]] += amounts[i];

            emit RewardMinted(recipients[i], amounts[i], reason);
        }
    }
}

