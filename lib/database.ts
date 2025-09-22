import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Database connection helper
export async function connectToDatabase() {
  try {
    await prisma.$connect();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

// Database disconnection helper
export async function disconnectFromDatabase() {
  try {
    await prisma.$disconnect();
    console.log('Database disconnected successfully');
  } catch (error) {
    console.error('Database disconnection failed:', error);
    throw error;
  }
}

// User operations
export const userOperations = {
  async findByWalletAddress(walletAddress: string) {
    return prisma.user.findUnique({
      where: { walletAddress },
      include: {
        energyLogs: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
        foodEntries: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
        transportEntries: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
        achievements: {
          orderBy: { unlockedAt: 'desc' },
        },
        participants: {
          include: {
            challenge: true,
          },
          where: {
            status: 'active',
          },
        },
      },
    });
  },

  async findByFarcasterId(farcasterId: string) {
    return prisma.user.findUnique({
      where: { farcasterId },
    });
  },

  async create(userData: {
    userId: string;
    walletAddress: string;
    farcasterId?: string;
    displayName?: string;
    avatar?: string;
    bio?: string;
  }) {
    return prisma.user.create({
      data: userData,
    });
  },

  async updateCarbonScore(userId: string, carbonScore: number) {
    return prisma.user.update({
      where: { userId },
      data: { carbonScore, updatedAt: new Date() },
    });
  },

  async updateEcoCoinsBalance(userId: string, balance: number) {
    return prisma.user.update({
      where: { userId },
      data: { ecoCoinsBalance: balance, updatedAt: new Date() },
    });
  },

  async incrementEcoCoins(userId: string, amount: number) {
    return prisma.user.update({
      where: { userId },
      data: {
        ecoCoinsBalance: { increment: amount },
        totalEcoCoinsEarned: { increment: amount },
        updatedAt: new Date(),
      },
    });
  },
};

// Challenge operations
export const challengeOperations = {
  async findActive() {
    return prisma.challenge.findMany({
      where: {
        isActive: true,
        endDate: {
          gte: new Date(),
        },
      },
      orderBy: {
        participants: 'desc',
      },
    });
  },

  async findById(challengeId: string) {
    return prisma.challenge.findUnique({
      where: { challengeId },
    });
  },

  async joinChallenge(userId: string, challengeId: string) {
    const challenge = await prisma.challenge.findUnique({
      where: { challengeId },
    });

    if (!challenge) {
      throw new Error('Challenge not found');
    }

    // Check if user is already participating
    const existingParticipant = await prisma.participant.findUnique({
      where: {
        userId_challengeId: {
          userId,
          challengeId,
        },
      },
    });

    if (existingParticipant) {
      throw new Error('User is already participating in this challenge');
    }

    // Create participant and increment challenge participants count
    const [participant] = await prisma.$transaction([
      prisma.participant.create({
        data: {
          userId,
          challengeId,
          targetValue: challenge.targetValue,
        },
      }),
      prisma.challenge.update({
        where: { challengeId },
        data: { participants: { increment: 1 } },
      }),
    ]);

    return participant;
  },

  async updateProgress(participantId: string, progress: number) {
    return prisma.participant.update({
      where: { participantId },
      data: { progress },
    });
  },

  async completeChallenge(participantId: string) {
    const participant = await prisma.participant.findUnique({
      where: { participantId },
      include: { challenge: true, user: true },
    });

    if (!participant) {
      throw new Error('Participant not found');
    }

    if (participant.status === 'completed') {
      throw new Error('Challenge already completed');
    }

    // Update participant status and award EcoCoins
    await prisma.$transaction([
      prisma.participant.update({
        where: { participantId },
        data: {
          status: 'completed',
          completedAt: new Date(),
        },
      }),
      prisma.user.update({
        where: { userId: participant.userId },
        data: {
          totalChallengesCompleted: { increment: 1 },
          ecoCoinsBalance: { increment: participant.challenge.rewardAmount },
          totalEcoCoinsEarned: { increment: participant.challenge.rewardAmount },
        },
      }),
    ]);

    return participant;
  },
};

// Log operations
export const logOperations = {
  async createEnergyLog(logData: {
    userId: string;
    consumptionKWh: number;
    cost: number;
    source: string;
    carbonImpact: number;
  }) {
    return prisma.energyLog.create({
      data: logData,
    });
  },

  async createFoodEntry(entryData: {
    userId: string;
    foodType: string;
    carbonImpactKgCO2e: number;
    quantity: number;
    mealType?: string;
  }) {
    return prisma.foodEntry.create({
      data: entryData,
    });
  },

  async createTransportEntry(entryData: {
    userId: string;
    transportMode: string;
    distanceKm: number;
    carbonImpactKgCO2e: number;
    purpose?: string;
  }) {
    return prisma.transportEntry.create({
      data: entryData,
    });
  },

  async getUserLogs(userId: string, type: 'energy' | 'food' | 'transport', limit = 50) {
    const modelMap = {
      energy: prisma.energyLog,
      food: prisma.foodEntry,
      transport: prisma.transportEntry,
    };

    return modelMap[type].findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  },
};

// Achievement operations
export const achievementOperations = {
  async unlockAchievement(userId: string, achievementData: {
    name: string;
    description: string;
    icon: string;
    category: string;
    rarity?: string;
  }) {
    return prisma.achievement.create({
      data: {
        userId,
        ...achievementData,
      },
    });
  },

  async getUserAchievements(userId: string) {
    return prisma.achievement.findMany({
      where: { userId },
      orderBy: { unlockedAt: 'desc' },
    });
  },
};

// Social operations
export const socialOperations = {
  async createPost(postData: {
    userId: string;
    type: string;
    content: string;
    farcasterCastId?: string;
  }) {
    return prisma.socialPost.create({
      data: postData,
    });
  },

  async getRecentPosts(limit = 20) {
    return prisma.socialPost.findMany({
      include: {
        user: {
          select: {
            displayName: true,
            avatar: true,
            walletAddress: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  },
};

