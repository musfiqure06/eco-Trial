// ==================== SHOP PAGE ====================

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductFilters as FiltersType } from '../lib/types';
import { getProducts, getCategories } from '../lib/storage';
import { ProductGrid } from '../components/products/ProductGrid';
import { ProductFilters } from '../components/products/ProductFilters';
import { scrollToTop } from '../lib/utils';

export const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState(getProducts());
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState<FiltersType>({});
  const [loading, setLoading] = useState(false);
  
  const categories = getCategories();
  
  useEffect(() => {
    scrollToTop();
  }, []);
  
  // Apply URL params to filters
  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort');
    
    if (category || search || featured || sort) {
      setFilters({
        category: category || undefined,
        search: search || undefined,
        sortBy: (sort as any) || undefined
      });
    }
  }, [searchParams]);
  
  // Apply filters
  useEffect(() => {
    setLoading(true);
    
    setTimeout(() => {
      let result = [...products];
      
      // Search filter
      if (filters.search) {
        const query = filters.search.toLowerCase();
        result = result.filter(p => 
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
        );
      }
      
      // Category filter
      if (filters.category) {
        result = result.filter(p => p.category === filters.category);
      }
      
      // Price range filter
      if (filters.minPrice !== undefined) {
        result = result.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        result = result.filter(p => p.price <= filters.maxPrice!);
      }
      
      // In stock filter
      if (filters.inStock) {
        result = result.filter(p => p.stock > 0);
      }
      
      // Rating filter
      if (filters.rating) {
        result = result.filter(p => p.rating >= filters.rating!);
      }
      
      // Featured filter
      if (searchParams.get('featured') === 'true') {
        result = result.filter(p => p.featured);
      }
      
      // Sort
      switch (filters.sortBy) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'newest':
          result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
        case 'popular':
          result.sort((a, b) => b.reviews - a.reviews);
          break;
        default:
          break;
      }
      
      setFilteredProducts(result);
      setLoading(false);
    }, 300);
  }, [filters, products, searchParams]);
  
  const handleFilterChange = (newFilters: FiltersType) => {
    setFilters(newFilters);
  };
  
  const handleClearFilters = () => {
    setFilters({});
  };
  
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop</h1>
          <p className="text-gray-600">
            {filters.category ? `Products in ${filters.category}` : 'Browse all products'}
          </p>
        </div>
        
        {/* Filters */}
        <ProductFilters
          filters={filters}
          categories={categories}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          resultCount={filteredProducts.length}
        />
        
        {/* Products */}
        <ProductGrid products={filteredProducts} loading={loading} />
      </div>
    </div>
  );
};
