import { MiniKit } from '@coinbase/minikit';
import { userOperations } from './database';
import type { User } from './types';

// Authentication state
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  walletAddress: string | null;
  farcasterId: string | null;
  isLoading: boolean;
  error: string | null;
}

// Initialize MiniKit
export function initializeMiniKit() {
  if (typeof window !== 'undefined') {
    MiniKit.install();
  }
}

// Check if user is authenticated
export async function checkAuth(): Promise<AuthState> {
  try {
    if (!MiniKit.isInstalled()) {
      return {
        isAuthenticated: false,
        user: null,
        walletAddress: null,
        farcasterId: null,
        isLoading: false,
        error: 'MiniKit not installed',
      };
    }

    const walletAddress = MiniKit.walletAddress;
    const farcasterId = MiniKit.farcasterId;

    if (!walletAddress) {
      return {
        isAuthenticated: false,
        user: null,
        walletAddress: null,
        farcasterId: null,
        isLoading: false,
        error: null,
      };
    }

    // Check if user exists in database
    let user = await userOperations.findByWalletAddress(walletAddress);

    if (!user) {
      // Create new user
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      user = await userOperations.create({
        userId,
        walletAddress,
        farcasterId: farcasterId || undefined,
        displayName: farcasterId || `User ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`,
      });
    }

    return {
      isAuthenticated: true,
      user,
      walletAddress,
      farcasterId,
      isLoading: false,
      error: null,
    };
  } catch (error) {
    console.error('Auth check failed:', error);
    return {
      isAuthenticated: false,
      user: null,
      walletAddress: null,
      farcasterId: null,
      isLoading: false,
      error: error instanceof Error ? error.message : 'Authentication failed',
    };
  }
}

// Sign in with wallet
export async function signIn(): Promise<AuthState> {
  try {
    if (!MiniKit.isInstalled()) {
      throw new Error('MiniKit not installed');
    }

    // Request wallet connection
    await MiniKit.connectWallet();

    // Wait for connection to complete
    await new Promise(resolve => setTimeout(resolve, 1000));

    return checkAuth();
  } catch (error) {
    console.error('Sign in failed:', error);
    return {
      isAuthenticated: false,
      user: null,
      walletAddress: null,
      farcasterId: null,
      isLoading: false,
      error: error instanceof Error ? error.message : 'Sign in failed',
    };
  }
}

// Sign out
export async function signOut(): Promise<void> {
  try {
    if (MiniKit.isInstalled()) {
      await MiniKit.disconnectWallet();
    }
  } catch (error) {
    console.error('Sign out failed:', error);
  }
}

// Get user profile from Farcaster
export async function getFarcasterProfile(farcasterId: string) {
  try {
    // This would integrate with Farcaster Hubs API
    // For now, return mock data
    return {
      displayName: `User ${farcasterId}`,
      avatar: null,
      bio: 'Eco-conscious Farcaster user',
    };
  } catch (error) {
    console.error('Failed to get Farcaster profile:', error);
    return null;
  }
}

// Update user profile
export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<User, 'displayName' | 'avatar' | 'bio'>>
) {
  try {
    // In a real implementation, this would update the database
    console.log('Updating user profile:', userId, updates);
    return true;
  } catch (error) {
    console.error('Failed to update user profile:', error);
    return false;
  }
}

// Authentication context type
export interface AuthContextType extends AuthState {
  signIn: () => Promise<AuthState>;
  signOut: () => Promise<void>;
  refreshAuth: () => Promise<AuthState>;
}

// Session management
export class AuthSession {
  private static instance: AuthSession;
  private authState: AuthState = {
    isAuthenticated: false,
    user: null,
    walletAddress: null,
    farcasterId: null,
    isLoading: true,
    error: null,
  };

  private listeners: ((state: AuthState) => void)[] = [];

  static getInstance(): AuthSession {
    if (!AuthSession.instance) {
      AuthSession.instance = new AuthSession();
    }
    return AuthSession.instance;
  }

  getState(): AuthState {
    return { ...this.authState };
  }

  setState(state: Partial<AuthState>) {
    this.authState = { ...this.authState, ...state };
    this.notifyListeners();
  }

  subscribe(listener: (state: AuthState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.authState));
  }

  async initialize() {
    this.setState({ isLoading: true, error: null });
    try {
      const authState = await checkAuth();
      this.setState(authState);
    } catch (error) {
      this.setState({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Initialization failed',
      });
    }
  }

  async signIn(): Promise<AuthState> {
    this.setState({ isLoading: true, error: null });
    try {
      const authState = await signIn();
      this.setState(authState);
      return authState;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign in failed';
      this.setState({ isLoading: false, error: errorMessage });
      throw error;
    }
  }

  async signOut(): Promise<void> {
    try {
      await signOut();
      this.setState({
        isAuthenticated: false,
        user: null,
        walletAddress: null,
        farcasterId: null,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  }
}

