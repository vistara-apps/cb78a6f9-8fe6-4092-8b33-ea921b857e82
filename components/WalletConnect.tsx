'use client';

import { useState, useEffect } from 'react';
import { Wallet, LogOut, User as UserIcon } from 'lucide-react';
import { AuthSession } from '../lib/auth';
import { Card, CardContent } from './Card';
import { formatEcoCoins } from '../lib/utils';

interface WalletConnectProps {
  onAuthChange?: (authenticated: boolean) => void;
}

export function WalletConnect({ onAuthChange }: WalletConnectProps) {
  const [authState, setAuthState] = useState(AuthSession.getInstance().getState());
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    // Initialize auth session
    AuthSession.getInstance().initialize();

    // Subscribe to auth state changes
    const unsubscribe = AuthSession.getInstance().subscribe((state) => {
      setAuthState(state);
      onAuthChange?.(state.isAuthenticated);
    });

    return unsubscribe;
  }, [onAuthChange]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await AuthSession.getInstance().signIn();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await AuthSession.getInstance().signOut();
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
    }
  };

  if (authState.isLoading) {
    return (
      <Card className="animate-pulse">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-muted rounded-full"></div>
            <div className="flex-1">
              <div className="h-4 bg-muted rounded w-24 mb-2"></div>
              <div className="h-3 bg-muted rounded w-16"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!authState.isAuthenticated) {
    return (
      <Card className="border-dashed border-2 hover:border-primary/50 transition-colors duration-200">
        <CardContent className="p-4">
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full flex items-center justify-center gap-3 p-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Wallet className="w-5 h-5" />
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>

          {authState.error && (
            <p className="text-sm text-red-600 mt-2 text-center">
              {authState.error}
            </p>
          )}

          <p className="text-xs text-muted-foreground mt-3 text-center">
            Connect your Base wallet to track your carbon footprint and earn EcoCoins
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <UserIcon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {authState.user?.displayName || 'Eco User'}
              </p>
              <p className="text-xs text-muted-foreground">
                {authState.walletAddress?.slice(0, 6)}...{authState.walletAddress?.slice(-4)}
              </p>
            </div>
          </div>

          <button
            onClick={handleDisconnect}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-200"
            title="Disconnect wallet"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {authState.user && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">EcoCoins</span>
              <span className="font-medium text-accent">
                {formatEcoCoins(authState.user.ecoCoinsBalance)}
              </span>
            </div>
          </div>
        )}

        {authState.farcasterId && (
          <div className="mt-2 text-xs text-muted-foreground">
            Farcaster: @{authState.farcasterId}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

