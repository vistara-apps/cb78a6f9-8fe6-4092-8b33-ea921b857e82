'use client';

import { useState } from 'react';
import { Leaf, User, Trophy, Plus } from 'lucide-react';
import { UserProfileCard } from './UserProfileCard';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">EcoTrack</h1>
          </div>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="p-2 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <User className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      {/* Profile Overlay */}
      {showProfile && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm">
          <div className="absolute top-16 right-4 animate-slide-up">
            <UserProfileCard onClose={() => setShowProfile(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1 p-2 text-primary">
              <Leaf className="w-5 h-5" />
              <span className="text-xs font-medium">Dashboard</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 text-foreground/60 hover:text-foreground transition-colors duration-200">
              <Plus className="w-5 h-5" />
              <span className="text-xs font-medium">Log Data</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 text-foreground/60 hover:text-foreground transition-colors duration-200">
              <Trophy className="w-5 h-5" />
              <span className="text-xs font-medium">Challenges</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom Padding */}
      <div className="h-20"></div>
    </div>
  );
}
