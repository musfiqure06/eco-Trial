// ==================== WISHLIST PAGE ====================

import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { getProducts } from '../lib/storage';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductGrid } from '../components/products/ProductGrid';

export const Wishlist: React.FC = () => {
  const { wishlist } = useWishlist();
  
  const allProducts = getProducts();
  const wishlistProducts = wishlist
    .map(item => allProducts.find(p => p._id === item.productId))
    .filter((p): p is Exclude<typeof p, undefined> => p !== undefined);
  
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-red-100 rounded-lg">
            <Heart className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
            <p className="text-gray-600">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
        </div>
        
        {/* Products */}
        {wishlistProducts.length > 0 ? (
          <ProductGrid products={wishlistProducts} />
        ) : (
          <EmptyState type="wishlist" />
        )}
      </div>
    </div>
  );
};
