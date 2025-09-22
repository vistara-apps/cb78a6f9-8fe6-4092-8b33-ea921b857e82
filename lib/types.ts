// Core data types for EcoTrack application

export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress: string;
  createdAt: Date;
  updatedAt: Date;

  // Profile data
  displayName?: string;
  avatar?: string;
  bio?: string;

  // Carbon tracking data
  energyData: EnergyData;
  foodData: FoodData;
  transportData: TransportData;
  carbonScore: number; // Current monthly carbon footprint in kg CO2e
  ecoCoinsBalance: number;

  // Achievements and progress
  achievements: Achievement[];
  totalChallengesCompleted: number;
  totalEcoCoinsEarned: number;
}

export interface EnergyData {
  monthlyConsumption: number; // kWh
  cost: number; // USD
  source: 'grid' | 'solar' | 'wind' | 'mixed';
  lastUpdated: Date;
}

export interface FoodData {
  weeklyMeals: FoodEntry[];
  dietType: 'vegan' | 'vegetarian' | 'omnivore' | 'pescatarian';
  lastUpdated: Date;
}

export interface TransportData {
  weeklyCommute: TransportEntry[];
  primaryMode: 'car' | 'bus' | 'train' | 'bike' | 'walk' | 'plane';
  lastUpdated: Date;
}

export interface EnergyLog {
  logId: string;
  userId: string;
  timestamp: Date;
  consumptionKWh: number;
  cost: number;
  source: 'grid' | 'solar' | 'wind' | 'mixed';
  carbonImpact: number; // kg CO2e
}

export interface FoodEntry {
  entryId: string;
  userId: string;
  timestamp: Date;
  foodType: 'beef' | 'pork' | 'chicken' | 'fish' | 'vegetables' | 'dairy' | 'grains' | 'other';
  carbonImpactKgCO2e: number;
  quantity: number; // servings or grams
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface TransportEntry {
  entryId: string;
  userId: string;
  timestamp: Date;
  transportMode: 'car' | 'bus' | 'train' | 'bike' | 'walk' | 'plane';
  distanceKm: number;
  carbonImpactKgCO2e: number;
  purpose?: 'commute' | 'shopping' | 'leisure' | 'business';
}

export interface Challenge {
  challengeId: string;
  name: string;
  description: string;
  category: 'energy' | 'food' | 'transport' | 'general';
  startDate: Date;
  endDate: Date;
  rewardAmount: number; // EcoCoins
  targetValue: number; // Target reduction or completion metric
  unit: string; // 'kWh', 'kg CO2e', 'meals', 'km', etc.
  participants: number;
  isActive: boolean;
  createdAt: Date;
}

export interface Participant {
  participantId: string;
  userId: string;
  challengeId: string;
  joinedAt: Date;
  progress: number; // Current progress value
  targetValue: number; // Challenge target
  status: 'active' | 'completed' | 'failed';
  completedAt?: Date;
  rewardClaimed: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'energy' | 'food' | 'transport' | 'social' | 'general';
  unlockedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CarbonFactors {
  energy: {
    grid: number; // kg CO2e per kWh
    solar: number;
    wind: number;
  };
  transport: {
    car: number; // kg CO2e per km
    bus: number;
    train: number;
    bike: number;
    walk: number;
    plane: number;
  };
  food: {
    beef: number; // kg CO2e per serving
    pork: number;
    chicken: number;
    fish: number;
    vegetables: number;
    dairy: number;
    grains: number;
  };
}

export interface FrameAction {
  type: 'log_data' | 'join_challenge' | 'share_achievement' | 'view_leaderboard';
  data: Record<string, any>;
}

export interface SocialPost {
  postId: string;
  userId: string;
  type: 'achievement' | 'challenge_completion' | 'milestone';
  content: string;
  farcasterCastId?: string;
  createdAt: Date;
  likes: number;
  shares: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Form types
export interface EnergyLogForm {
  consumptionKWh: number;
  cost: number;
  source: 'grid' | 'solar' | 'wind' | 'mixed';
}

export interface FoodEntryForm {
  foodType: 'beef' | 'pork' | 'chicken' | 'fish' | 'vegetables' | 'dairy' | 'grains' | 'other';
  quantity: number;
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface TransportEntryForm {
  transportMode: 'car' | 'bus' | 'train' | 'bike' | 'walk' | 'plane';
  distanceKm: number;
  purpose?: 'commute' | 'shopping' | 'leisure' | 'business';
}

// Dashboard data
export interface DashboardData {
  user: User;
  currentFootprint: number;
  previousFootprint: number;
  reductionPercentage: number;
  trend: 'up' | 'down' | 'stable';
  categoryBreakdown: {
    name: string;
    value: number;
    percentage: number;
  }[];
  activeChallenges: Challenge[];
  recentAchievements: Achievement[];
  ecoCoinsBalance: number;
}

