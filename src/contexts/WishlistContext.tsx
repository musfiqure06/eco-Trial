// ==================== WISHLIST CONTEXT ====================
// Wishlist state management

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { WishlistItem } from '../lib/types';
import { useAuth } from './AuthContext';
import {
  getWishlist,
  isInWishlist,
  toggleWishlist
} from '../lib/storage';

interface WishlistContextType {
  wishlist: WishlistItem[];
  isLoading: boolean;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

interface WishlistProviderProps {
  children: ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshWishlist = async () => {
    if (!user) {
      setWishlist([]);
      return;
    }
    
    setIsLoading(true);
    try {
      const items = getWishlist(user._id);
      setWishlist(items);
    } catch (error) {
      console.error('Failed to load wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshWishlist();
  }, [user]);

  const checkIsInWishlist = (productId: string): boolean => {
    if (!user) return false;
    return isInWishlist(user._id, productId);
  };

  const handleToggleWishlist = async (productId: string) => {
    if (!user) {
      throw new Error('Please login to add items to wishlist');
    }
    
    setIsLoading(true);
    try {
      await toggleWishlist(user._id, productId);
      await refreshWishlist();
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: WishlistContextType = {
    wishlist,
    isLoading,
    isInWishlist: checkIsInWishlist,
    toggleWishlist: handleToggleWishlist,
    refreshWishlist
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
