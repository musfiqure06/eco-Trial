// ==================== COUPON INPUT COMPONENT ====================

import React, { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const CouponInput: React.FC = () => {
  const { cart, applyCoupon, removeCoupon } = useCart();
  const { error } = useNotification();
  const [code, setCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  
  const handleApplyCoupon = async () => {
    if (!code.trim()) return;
    
    setIsApplying(true);
    try {
      await applyCoupon(code.trim());
      setCode('');
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to apply coupon');
    } finally {
      setIsApplying(false);
    }
  };
  
  const handleRemoveCoupon = () => {
    removeCoupon();
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Tag className="w-5 h-5 text-indigo-600" />
        <h3 className="font-semibold text-gray-900">Coupon Code</h3>
      </div>
      
      {cart?.coupon ? (
        <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <span className="font-medium text-green-800">{cart.coupon.code}</span>
            <span className="text-sm text-green-600">
              {cart.coupon.type === 'percentage' 
                ? `${cart.coupon.value}% off` 
                : `${cart.coupon.value} off`}
            </span>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <Input
            placeholder="Enter coupon code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
            className="flex-1"
          />
          <Button
            onClick={handleApplyCoupon}
            disabled={isApplying || !code.trim()}
          >
            Apply
          </Button>
        </div>
      )}
      
      {/* Available Coupons */}
      <div className="mt-4">
        <p className="text-sm text-gray-500 mb-2">Try these coupons:</p>
        <div className="flex flex-wrap gap-2">
          {['SAVE10', 'FLAT20', 'WELCOME15'].map((coupon) => (
            <button
              key={coupon}
              onClick={() => setCode(coupon)}
              className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            >
              {coupon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
