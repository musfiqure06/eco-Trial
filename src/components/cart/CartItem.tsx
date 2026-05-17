// ==================== CART ITEM COMPONENT ====================

import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '../../lib/types';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency, getImageUrl } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const navigate = useNavigate();
  const { updateQuantity, removeFromCart } = useCart();
  const [isUpdating, setIsUpdating] = React.useState(false);
  
  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > item.product.stock) return;
    
    setIsUpdating(true);
    try {
      await updateQuantity(item._id, newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsUpdating(true);
    try {
      await removeFromCart(item._id);
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setIsUpdating(false);
    }
  };
  
  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 last:border-0">
      {/* Product Image */}
      <div
        className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden cursor-pointer"
        onClick={() => navigate(`/product/${item.product._id}`)}
      >
        <img
          src={getImageUrl(item.product.images[0])}
          alt={item.product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
        />
      </div>
      
      {/* Product Details */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start">
          <div>
            <h3
              className="font-semibold text-gray-900 cursor-pointer hover:text-indigo-600 transition-colors"
              onClick={() => navigate(`/product/${item.product._id}`)}
            >
              {item.product.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{item.product.category}</p>
          </div>
          <button
            onClick={handleRemove}
            disabled={isUpdating}
            className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        
        {/* Price and Quantity */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-semibold text-gray-900">
            {formatCurrency(item.product.price)}
          </span>
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={isUpdating || item.quantity <= 1}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={isUpdating || item.quantity >= item.product.stock}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Total */}
        <div className="text-right mt-2">
          <span className="text-sm text-gray-500">Subtotal: </span>
          <span className="font-semibold">{formatCurrency(item.product.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  );
};
