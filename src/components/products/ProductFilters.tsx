// ==================== PRODUCT FILTERS COMPONENT ====================

import React from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import type { ProductFilters as FiltersType, Category } from '../../lib/types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface ProductFiltersProps {
  filters: FiltersType;
  categories: Category[];
  onFilterChange: (filters: FiltersType) => void;
  onClearFilters: () => void;
  resultCount: number;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  categories,
  onFilterChange,
  onClearFilters,
  resultCount
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  
  const hasActiveFilters = Object.values(filters).some(
    value => value !== undefined && value !== ''
  );
  
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...categories.map(cat => ({ value: cat.name, label: cat.name }))
  ];
  
  const sortOptions = [
    { value: '', label: 'Sort by' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
    { value: 'newest', label: 'Newest First' },
    { value: 'popular', label: 'Most Popular' }
  ];
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gray-500" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
          <span className="text-sm text-gray-500">({resultCount} results)</span>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
          >
            <X className="w-4 h-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>
      
      {/* Search */}
      <div className="mb-4">
        <Input
          placeholder="Search products..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        />
      </div>
      
      {/* Filters Grid */}
      <div className={`${isExpanded ? '' : 'hidden sm:grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`}>
        {/* Category */}
        <Select
          label="Category"
          options={categoryOptions}
          value={filters.category || ''}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
        />
        
        {/* Sort By */}
        <Select
          label="Sort By"
          options={sortOptions}
          value={filters.sortBy || ''}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
        />
        
        {/* Min Price */}
        <Input
          type="number"
          label="Min Price"
          placeholder="0"
          min="0"
          value={filters.minPrice || ''}
          onChange={(e) => onFilterChange({ 
            ...filters, 
            minPrice: e.target.value ? parseFloat(e.target.value) : undefined 
          })}
        />
        
        {/* Max Price */}
        <Input
          type="number"
          label="Max Price"
          placeholder="Any"
          min="0"
          value={filters.maxPrice || ''}
          onChange={(e) => onFilterChange({ 
            ...filters, 
            maxPrice: e.target.value ? parseFloat(e.target.value) : undefined 
          })}
        />
      </div>
      
      {/* Mobile Toggle */}
      <div className="sm:hidden mt-4">
        <Button
          variant="outline"
          fullWidth
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </Button>
      </div>
    </div>
  );
};
