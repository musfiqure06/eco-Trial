// ==================== PAYMENT METHOD COMPONENT ====================

import React from 'react';
import { CreditCard, DollarSign } from 'lucide-react';

interface PaymentMethodProps {
  selected: 'stripe' | 'cod';
  onSelect: (method: 'stripe' | 'cod') => void;
}

export const PaymentMethod: React.FC<PaymentMethodProps> = ({ selected, onSelect }) => {
  return (
    <div className="space-y-3">
      <label className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
        selected === 'stripe' 
          ? 'border-indigo-500 bg-indigo-50' 
          : 'border-gray-200 hover:border-gray-300'
      }`}>
        <input
          type="radio"
          name="payment"
          value="stripe"
          checked={selected === 'stripe'}
          onChange={() => onSelect('stripe')}
          className="w-4 h-4 text-indigo-600"
        />
        <CreditCard className="w-6 h-6 text-indigo-600" />
        <div className="flex-1">
          <p className="font-medium text-gray-900">Credit/Debit Card</p>
          <p className="text-sm text-gray-500">Pay securely with Stripe</p>
        </div>
        <div className="flex gap-1">
          <div className="w-10 h-6 bg-gray-200 rounded" />
          <div className="w-10 h-6 bg-gray-200 rounded" />
        </div>
      </label>
      
      <label className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
        selected === 'cod' 
          ? 'border-indigo-500 bg-indigo-50' 
          : 'border-gray-200 hover:border-gray-300'
      }`}>
        <input
          type="radio"
          name="payment"
          value="cod"
          checked={selected === 'cod'}
          onChange={() => onSelect('cod')}
          className="w-4 h-4 text-indigo-600"
        />
        <DollarSign className="w-6 h-6 text-green-600" />
        <div className="flex-1">
          <p className="font-medium text-gray-900">Cash on Delivery</p>
          <p className="text-sm text-gray-500">Pay when you receive your order</p>
        </div>
      </label>
    </div>
  );
};
