import { ethers } from 'ethers';

// Contract ABIs (will be generated after compilation)
import EcoCoinABI from '../artifacts/contracts/EcoCoin.sol/EcoCoin.json';
import ChallengeManagerABI from '../artifacts/contracts/ChallengeManager.sol/ChallengeManager.json';

// Contract addresses (to be set after deployment)
export const CONTRACT_ADDRESSES = {
  EcoCoin: process.env.NEXT_PUBLIC_ECOCOIN_ADDRESS || '',
  ChallengeManager: process.env.NEXT_PUBLIC_CHALLENGE_MANAGER_ADDRESS || '',
} as const;

// Network configuration
export const NETWORKS = {
  base: {
    chainId: 8453,
    name: 'Base',
    rpcUrl: process.env.BASE_RPC_URL || 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org',
  },
  baseGoerli: {
    chainId: 84531,
    name: 'Base Goerli',
    rpcUrl: process.env.BASE_GOERLI_RPC_URL || 'https://goerli.base.org',
    blockExplorer: 'https://goerli.basescan.org',
  },
} as const;

// Contract instances
export class EcoTrackContracts {
  private provider: ethers.Provider;
  private signer?: ethers.Signer;

  public ecoCoin?: ethers.Contract;
  public challengeManager?: ethers.Contract;

  constructor(provider?: ethers.Provider, signer?: ethers.Signer) {
    this.provider = provider || ethers.getDefaultProvider(NETWORKS.base.rpcUrl);
    this.signer = signer;

    this.initializeContracts();
  }

  private initializeContracts() {
    if (CONTRACT_ADDRESSES.EcoCoin) {
      this.ecoCoin = new ethers.Contract(
        CONTRACT_ADDRESSES.EcoCoin,
        EcoCoinABI.abi,
        this.signer || this.provider
      );
    }

    if (CONTRACT_ADDRESSES.ChallengeManager) {
      this.challengeManager = new ethers.Contract(
        CONTRACT_ADDRESSES.ChallengeManager,
        ChallengeManagerABI.abi,
        this.signer || this.provider
      );
    }
  }

  // EcoCoin methods
  async getBalance(address: string): Promise<string> {
    if (!this.ecoCoin) throw new Error('EcoCoin contract not initialized');
    const balance = await this.ecoCoin.balanceOf(address);
    return ethers.formatEther(balance);
  }

  async getTotalEarned(address: string): Promise<string> {
    if (!this.ecoCoin) throw new Error('EcoCoin contract not initialized');
    const earned = await this.ecoCoin.getTotalEarned(address);
    return ethers.formatEther(earned);
  }

  async mintReward(to: string, amount: string, reason: string): Promise<ethers.TransactionResponse> {
    if (!this.ecoCoin || !this.signer) throw new Error('EcoCoin contract or signer not available');
    const amountWei = ethers.parseEther(amount);
    return this.ecoCoin.mintReward(to, amountWei, reason);
  }

  // Challenge Manager methods
  async createChallenge(
    name: string,
    description: string,
    category: string,
    duration: number,
    rewardAmount: string,
    targetValue: number,
    unit: string
  ): Promise<ethers.TransactionResponse> {
    if (!this.challengeManager || !this.signer) throw new Error('ChallengeManager contract or signer not available');
    const rewardWei = ethers.parseEther(rewardAmount);
    return this.challengeManager.createChallenge(
      name,
      description,
      category,
      duration,
      rewardWei,
      targetValue,
      unit
    );
  }

  async joinChallenge(challengeId: number): Promise<ethers.TransactionResponse> {
    if (!this.challengeManager || !this.signer) throw new Error('ChallengeManager contract or signer not available');
    return this.challengeManager.joinChallenge(challengeId);
  }

  async updateProgress(challengeId: number, user: string, progress: number): Promise<ethers.TransactionResponse> {
    if (!this.challengeManager || !this.signer) throw new Error('ChallengeManager contract or signer not available');
    return this.challengeManager.updateProgress(challengeId, user, progress);
  }

  async claimReward(challengeId: number): Promise<ethers.TransactionResponse> {
    if (!this.challengeManager || !this.signer) throw new Error('ChallengeManager contract or signer not available');
    return this.challengeManager.claimReward(challengeId);
  }

  async getChallenge(challengeId: number): Promise<any> {
    if (!this.challengeManager) throw new Error('ChallengeManager contract not initialized');
    return this.challengeManager.getChallenge(challengeId);
  }

  async getParticipant(challengeId: number, user: string): Promise<any> {
    if (!this.challengeManager) throw new Error('ChallengeManager contract not initialized');
    return this.challengeManager.getParticipant(challengeId, user);
  }

  async getActiveChallenges(): Promise<any[]> {
    if (!this.challengeManager) throw new Error('ChallengeManager contract not initialized');
    return this.challengeManager.getActiveChallenges();
  }

  async getUserChallenges(user: string): Promise<number[]> {
    if (!this.challengeManager) throw new Error('ChallengeManager contract not initialized');
    return this.challengeManager.getUserChallenges(user);
  }

  // Utility methods
  async waitForTransaction(tx: ethers.TransactionResponse): Promise<ethers.TransactionReceipt> {
    return tx.wait();
  }

  async getTransactionReceipt(txHash: string): Promise<ethers.TransactionReceipt | null> {
    return this.provider.getTransactionReceipt(txHash);
  }
}

// Helper function to create contract instance with signer
export function createContractsWithSigner(signer: ethers.Signer): EcoTrackContracts {
  return new EcoTrackContracts(signer.provider, signer);
}

// Helper function to create contract instance with provider only (read-only)
export function createContractsReadOnly(): EcoTrackContracts {
  return new EcoTrackContracts();
}

// Type definitions for contract events
export interface ChallengeCreatedEvent {
  challengeId: number;
  name: string;
  rewardAmount: string;
}

export interface ChallengeJoinedEvent {
  challengeId: number;
  user: string;
}

export interface ChallengeCompletedEvent {
  challengeId: number;
  user: string;
  rewardAmount: string;
}

export interface RewardMintedEvent {
  to: string;
  amount: string;
  reason: string;
}

// Contract deployment helpers (for development/testing)
export const DEPLOYMENT_HELPERS = {
  async deployEcoCoin(ownerAddress: string, signer: ethers.Signer): Promise<string> {
    // This would be done via Hardhat scripts in production
    // For now, return a placeholder
    console.log('Deploying EcoCoin with owner:', ownerAddress);
    return '0x0000000000000000000000000000000000000000'; // Placeholder
  },

  async deployChallengeManager(ecoCoinAddress: string, ownerAddress: string, signer: ethers.Signer): Promise<string> {
    // This would be done via Hardhat scripts in production
    // For now, return a placeholder
    console.log('Deploying ChallengeManager with EcoCoin:', ecoCoinAddress, 'owner:', ownerAddress);
    return '0x0000000000000000000000000000000000000000'; // Placeholder
  },
};

