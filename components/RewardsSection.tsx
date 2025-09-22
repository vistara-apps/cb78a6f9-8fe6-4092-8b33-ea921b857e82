'use client';

import { Gift, Coins, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { formatEcoCoins } from '../lib/utils';
import { SAMPLE_USER_DATA } from '../lib/constants';

export function RewardsSection() {
  const user = SAMPLE_USER_DATA;

  const rewardOpportunities = [
    {
      id: '1',
      title: 'Complete 3 challenges',
      description: 'Earn 150 EcoCoins by completing any 3 active challenges',
      reward: 150,
      progress: 1,
      total: 3,
    },
    {
      id: '2',
      title: 'Reduce footprint by 20%',
      description: 'Lower your carbon footprint by 20% this month',
      reward: 200,
      progress: 12,
      total: 20,
    },
    {
      id: '3',
      title: 'Share on Farcaster',
      description: 'Share your eco-friendly achievements with friends',
      reward: 50,
      progress: 0,
      total: 1,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-accent" />
            Rewards
          </CardTitle>
          <div className="flex items-center gap-1 text-accent">
            <Coins className="w-4 h-4" />
            <span className="text-sm font-medium">
              {formatEcoCoins(user.ecoCoinsBalance)}
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {rewardOpportunities.map((opportunity) => {
          const progressPercentage = (opportunity.progress / opportunity.total) * 100;
          
          return (
            <div key={opportunity.id} className="p-3 bg-muted rounded-lg space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground">
                    {opportunity.title}
                  </h4>
                  <p className="text-xs text-foreground/60 mt-1">
                    {opportunity.description}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-accent ml-2">
                  <Coins className="w-3 h-3" />
                  <span className="text-xs font-medium">
                    {opportunity.reward}
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground/60">
                    Progress: {opportunity.progress}/{opportunity.total}
                  </span>
                  <span className="text-foreground/60">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-background rounded-full h-1.5">
                  <div
                    className="bg-accent h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
        
        <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center gap-2">
          <TrendingUp className="w-4 h-4" />
          View All Rewards
        </button>
      </CardContent>
    </Card>
  );
}
