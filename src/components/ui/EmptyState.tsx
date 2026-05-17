// ==================== EMPTY STATE COMPONENT ====================

import React from 'react';
import { Package, ShoppingBag, Heart, Search } from 'lucide-react';

interface EmptyStateProps {
  type?: 'cart' | 'wishlist' | 'products' | 'orders' | 'search';
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'products',
  title,
  description,
  action
}) => {
  const icons = {
    cart: ShoppingBag,
    wishlist: Heart,
    products: Package,
    orders: Package,
    search: Search
  };
  
  const defaults = {
    cart: {
      title: 'Your cart is empty',
      description: 'Looks like you haven\'t added any items to your cart yet.'
    },
    wishlist: {
      title: 'Your wishlist is empty',
      description: 'Save items you love by clicking the heart icon.'
    },
    products: {
      title: 'No products found',
      description: 'We couldn\'t find any products matching your criteria.'
    },
    orders: {
      title: 'No orders yet',
      description: 'You haven\'t placed any orders yet. Start shopping now!'
    },
    search: {
      title: 'No results found',
      description: 'Try adjusting your search or filters.'
    }
  };
  
  const config = defaults[type];
  const Icon = icons[type];
  
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title || config.title}</h3>
      <p className="text-gray-600 max-w-md mb-6">{description || config.description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};
