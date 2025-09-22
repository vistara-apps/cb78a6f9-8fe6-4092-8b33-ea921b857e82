'use client';

import { Users, Calendar, Coins, Zap, Utensils, Car } from 'lucide-react';
import { Challenge } from '../lib/types';
import { formatEcoCoins } from '../lib/utils';

interface ChallengeCardProps {
  challenge: Challenge;
  variant?: 'active' | 'completed';
}

export function ChallengeCard({ challenge, variant = 'active' }: ChallengeCardProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'energy':
        return Zap;
      case 'food':
        return Utensils;
      case 'transport':
        return Car;
      default:
        return Zap;
    }
  };

  const CategoryIcon = getCategoryIcon(challenge.category);
  const daysLeft = Math.ceil((challenge.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${
      variant === 'active' 
        ? 'border-primary/20 bg-primary/5 hover:border-primary/40' 
        : 'border-green-200 bg-green-50'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${
            variant === 'active' ? 'bg-primary/10' : 'bg-green-100'
          }`}>
            <CategoryIcon className={`w-4 h-4 ${
              variant === 'active' ? 'text-primary' : 'text-green-600'
            }`} />
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground">
              {challenge.name}
            </h4>
            <p className="text-xs text-foreground/60 capitalize">
              {challenge.category} challenge
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-accent">
          <Coins className="w-3 h-3" />
          <span className="text-xs font-medium">
            {challenge.rewardAmount}
          </span>
        </div>
      </div>
      
      <p className="text-xs text-foreground/70 mb-3">
        {challenge.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-foreground/60 mb-3">
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          <span>{challenge.participants.toLocaleString()} joined</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{daysLeft > 0 ? `${daysLeft} days left` : 'Ended'}</span>
        </div>
      </div>
      
      {variant === 'active' && (
        <button className="w-full bg-primary text-white py-2 px-3 rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors duration-200">
          Join Challenge
        </button>
      )}
      
      {variant === 'completed' && (
        <div className="w-full bg-green-100 text-green-700 py-2 px-3 rounded-lg text-xs font-medium text-center">
          ✓ Completed
        </div>
      )}
    </div>
  );
}
