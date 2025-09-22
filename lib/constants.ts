export const CARBON_FACTORS = {
  // Energy (kg CO2e per kWh)
  GRID_ELECTRICITY: 0.5,
  SOLAR_ELECTRICITY: 0.05,
  WIND_ELECTRICITY: 0.02,
  
  // Transport (kg CO2e per km)
  CAR: 0.2,
  BUS: 0.08,
  TRAIN: 0.04,
  BIKE: 0,
  WALK: 0,
  PLANE: 0.25,
  
  // Food (kg CO2e per serving)
  BEEF: 6.0,
  PORK: 2.9,
  CHICKEN: 1.6,
  FISH: 1.2,
  VEGETABLES: 0.4,
  DAIRY: 1.0,
  GRAINS: 0.6,
} as const;

export const SAMPLE_CHALLENGES = [
  {
    challengeId: '1',
    name: 'Reduce Energy by 20%',
    description: 'Lower your monthly energy consumption by 20% compared to last month',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    rewardAmount: 100,
    participants: 1247,
    category: 'energy' as const,
  },
  {
    challengeId: '2',
    name: 'Meatless Monday',
    description: 'Go vegetarian for every Monday this month',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    rewardAmount: 50,
    participants: 892,
    category: 'food' as const,
  },
  {
    challengeId: '3',
    name: 'Bike to Work Week',
    description: 'Use your bike for commuting at least 3 days this week',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-01-21'),
    rewardAmount: 75,
    participants: 456,
    category: 'transport' as const,
  },
] as const;

export const SAMPLE_USER_DATA = {
  userId: 'user-1',
  farcasterId: 'ecouser',
  walletAddress: '0x1234...5678',
  energyData: {
    monthlyConsumption: 450,
    cost: 89.50,
    source: 'mixed' as const,
  },
  foodData: {
    weeklyMeals: [],
    dietType: 'omnivore' as const,
  },
  transportData: {
    weeklyCommute: [],
    primaryMode: 'car' as const,
  },
  carbonScore: 12.5,
  ecoCoinsBalance: 1250,
  achievements: [
    {
      id: '1',
      name: 'First Steps',
      description: 'Completed your first carbon footprint assessment',
      icon: '🌱',
      unlockedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      name: 'Energy Saver',
      description: 'Reduced energy consumption by 10%',
      icon: '⚡',
      unlockedAt: new Date('2024-01-15'),
    },
  ],
};
