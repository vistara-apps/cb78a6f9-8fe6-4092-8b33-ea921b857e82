'use client';

import { Trophy, Users, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { ChallengeCard } from './ChallengeCard';
import { SAMPLE_CHALLENGES } from '../lib/constants';

export function ChallengesSection() {
  const activeChallenges = SAMPLE_CHALLENGES.slice(0, 2);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-accent" />
          Active Challenges
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {activeChallenges.map((challenge) => (
          <ChallengeCard
            key={challenge.challengeId}
            challenge={challenge}
            variant="active"
          />
        ))}
        
        <button className="w-full bg-muted text-foreground py-3 px-4 rounded-lg font-medium hover:bg-muted/80 transition-colors duration-200 flex items-center justify-center gap-2">
          View All Challenges
          <ArrowRight className="w-4 h-4" />
        </button>
      </CardContent>
    </Card>
  );
}
