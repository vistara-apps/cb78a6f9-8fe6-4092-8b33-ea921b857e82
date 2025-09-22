'use client';

import { X, Wallet, Trophy, Leaf } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { SAMPLE_USER_DATA } from '../lib/constants';
import { formatEcoCoins } from '../lib/utils';

interface UserProfileCardProps {
  onClose: () => void;
  variant?: 'compact';
}

export function UserProfileCard({ onClose, variant = 'compact' }: UserProfileCardProps) {
  const user = SAMPLE_USER_DATA;

  return (
    <Card className="w-80 animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Profile</CardTitle>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">@{user.farcasterId}</p>
            <p className="text-sm text-foreground/60">
              {user.walletAddress?.slice(0, 6)}...{user.walletAddress?.slice(-4)}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <Wallet className="w-4 h-4 text-accent" />
            </div>
            <p className="text-sm font-medium text-foreground">
              {formatEcoCoins(user.ecoCoinsBalance)}
            </p>
            <p className="text-xs text-foreground/60">Balance</p>
          </div>
          
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <Trophy className="w-4 h-4 text-accent" />
            </div>
            <p className="text-sm font-medium text-foreground">
              {user.achievements.length}
            </p>
            <p className="text-xs text-foreground/60">Achievements</p>
          </div>
        </div>

        {/* Recent Achievements */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-2">Recent Achievements</h4>
          <div className="space-y-2">
            {user.achievements.slice(0, 2).map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-2 p-2 bg-muted rounded-lg">
                <span className="text-lg">{achievement.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {achievement.name}
                  </p>
                  <p className="text-xs text-foreground/60 truncate">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connect Wallet Button */}
        <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200">
          Connect Wallet
        </button>
      </CardContent>
    </Card>
  );
}
