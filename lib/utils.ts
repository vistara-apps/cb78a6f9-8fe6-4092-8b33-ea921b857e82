import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCarbonFootprint(kg: number): string {
  if (kg < 1) {
    return `${Math.round(kg * 1000)}g CO₂e`;
  }
  return `${kg.toFixed(1)}kg CO₂e`;
}

export function formatEcoCoins(amount: number): string {
  return `${amount.toLocaleString()} EcoCoins`;
}

export function calculateCarbonReduction(current: number, previous: number): {
  percentage: number;
  trend: 'up' | 'down' | 'stable';
} {
  const diff = current - previous;
  const percentage = previous > 0 ? Math.abs(diff / previous) * 100 : 0;
  
  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (diff > 0.1) trend = 'up';
  else if (diff < -0.1) trend = 'down';
  
  return { percentage, trend };
}

export function getCarbonImpactColor(impact: number): string {
  if (impact < 5) return 'text-green-600';
  if (impact < 15) return 'text-yellow-600';
  return 'text-red-600';
}

export function getProgressColor(progress: number): string {
  if (progress >= 80) return 'bg-green-500';
  if (progress >= 50) return 'bg-yellow-500';
  return 'bg-red-500';
}
