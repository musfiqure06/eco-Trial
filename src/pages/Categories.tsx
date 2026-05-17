// ==================== CATEGORIES PAGE ====================

import React from 'react';
import { Category } from '../lib/types';
import { getCategories, getProductsByCategory } from '../lib/storage';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Categories: React.FC = () => {
  const categories = getCategories();
  
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Browse Categories</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of categories and find exactly what you're looking for.
          </p>
        </div>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const productCount = getProductsByCategory(category.name).length;
            
            return (
              <Link
                key={category._id}
                to={`/shop?category=${category.name}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={category.image || 'https://via.placeholder.com/400'}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                  <p className="text-white/80 mb-4">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/90 text-sm">{productCount} Products</span>
                    <div className="flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all">
                      <span>Shop Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
