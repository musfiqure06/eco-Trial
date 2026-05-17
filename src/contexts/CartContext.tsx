// ==================== CART CONTEXT ====================
// Shopping cart state management

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Cart } from '../lib/types';
import { useAuth } from './AuthContext';
import { 
  getCart, 
  addToCart as addToCartStorage, 
  updateCartItem, 
  removeFromCart as removeFromCartStorage,
  clearCart as clearCartStorage,
  applyCoupon as applyCouponStorage
} from '../lib/storage';

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  itemCount: number;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => void;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const refreshCart = async () => {
    if (!user) {
      setCart(null);
      return;
    }
    
    setIsLoading(true);
    try {
      const userCart = getCart(user._id);
      setCart(userCart);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [user]);

  const addToCart = async (productId: string, quantity: number = 1) => {
    if (!user) {
      throw new Error('Please login to add items to cart');
    }
    
    setIsLoading(true);
    try {
      const updatedCart = await addToCartStorage(user._id, productId, quantity);
      setCart(updatedCart);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const updatedCart = await updateCartItem(user._id, itemId, quantity);
      setCart(updatedCart);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId: string) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const updatedCart = await removeFromCartStorage(user._id, itemId);
      setCart(updatedCart);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    if (!user) return;
    clearCartStorage(user._id);
    setCart(null);
  };

  const applyCoupon = async (code: string) => {
    if (!user) {
      throw new Error('Please login to apply coupon');
    }
    
    setIsLoading(true);
    try {
      const result = await applyCouponStorage(user._id, code);
      setCart(result.cart);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeCoupon = () => {
    if (!user || !cart) return;
    
    const updatedCart = {
      ...cart,
      coupon: undefined,
      discount: 0,
      total: cart.subtotal,
      updatedAt: new Date().toISOString()
    };
    setCart(updatedCart);
  };

  const value: CartContextType = {
    cart,
    isLoading,
    itemCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    refreshCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
