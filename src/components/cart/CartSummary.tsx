// ==================== CART SUMMARY COMPONENT ====================

import React from 'react';
import type { Cart } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { Button } from '../ui/Button';

interface CartSummaryProps {
  cart: Cart;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  cart,
  onCheckout,
  onContinueShopping
}) => {
  const shipping = cart.subtotal > 100 ? 0 : 9.99;
  const tax = cart.subtotal * 0.08; // 8% tax
  const total = cart.subtotal - cart.discount + shipping + tax;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
      
      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatCurrency(cart.subtotal)}</span>
        </div>
        
        {cart.discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-{formatCurrency(cart.discount)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Tax (8%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        
        {shipping === 0 && cart.subtotal < 100 && (
          <p className="text-sm text-green-600">
            Add {formatCurrency(100 - cart.subtotal)} more for FREE shipping!
          </p>
        )}
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
      
      {/* Actions */}
      <div className="space-y-3">
        <Button
          fullWidth
          size="lg"
          onClick={onCheckout}
          disabled={cart.items.length === 0}
        >
          Proceed to Checkout
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={onContinueShopping}
        >
          Continue Shopping
        </Button>
      </div>
      
      {/* Security Note */}
      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        <span>Secure checkout</span>
      </div>
    </div>
  );
};
