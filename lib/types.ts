export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  energyData: EnergyData;
  foodData: FoodData;
  transportData: TransportData;
  carbonScore: number;
  ecoCoinsBalance: number;
  achievements: Achievement[];
}

export interface EnergyData {
  monthlyConsumption: number; // kWh
  cost: number;
  source: 'grid' | 'solar' | 'wind' | 'mixed';
}

export interface FoodData {
  weeklyMeals: FoodEntry[];
  dietType: 'omnivore' | 'vegetarian' | 'vegan' | 'pescatarian';
}

export interface TransportData {
  weeklyCommute: TransportEntry[];
  primaryMode: 'car' | 'public' | 'bike' | 'walk' | 'mixed';
}

export interface EnergyLog {
  logId: string;
  userId: string;
  timestamp: Date;
  consumptionKWh: number;
  cost: number;
}

export interface FoodEntry {
  entryId: string;
  userId: string;
  timestamp: Date;
  foodType: string;
  carbonImpactKgCO2e: number;
  quantity: number;
}

export interface TransportEntry {
  entryId: string;
  userId: string;
  timestamp: Date;
  transportMode: 'car' | 'bus' | 'train' | 'bike' | 'walk' | 'plane';
  distanceKm: number;
  carbonImpactKgCO2e: number;
}

export interface Challenge {
  challengeId: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  rewardAmount: number;
  participants: number;
  category: 'energy' | 'food' | 'transport' | 'general';
}

export interface Participant {
  participantId: string;
  userId: string;
  challengeId: string;
  progress: number;
  status: 'active' | 'completed' | 'failed';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface CarbonFootprint {
  total: number;
  energy: number;
  food: number;
  transport: number;
  trend: 'up' | 'down' | 'stable';
}
