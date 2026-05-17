// ==================== ORDER SUMMARY COMPONENT ====================

import React from 'react';
import type { Cart } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';

interface OrderSummaryProps {
  cart: Cart;
  shippingCost: number;
  tax: number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ cart, shippingCost, tax }) => {
  const total = cart.subtotal - cart.discount + shippingCost + tax;
  
  return (
    <div className="bg-gray-50 rounded-xl p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
      
      {/* Items */}
      <div className="space-y-3 mb-4">
        {cart.items.map((item) => (
          <div key={item._id} className="flex gap-3">
            <img
              src={item.product.images[0]}
              alt={item.product.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 line-clamp-1">
                {item.product.name}
              </p>
              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {formatCurrency(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      
      {/* Price Breakdown */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{formatCurrency(cart.subtotal)}</span>
        </div>
        
        {cart.discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-{formatCurrency(cart.discount)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span>{shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}</span>
        </div>
        
        <div className="flex justify-between text-sm text-gray-600">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-2 mt-2">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
