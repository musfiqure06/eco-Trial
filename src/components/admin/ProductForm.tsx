// ==================== PRODUCT FORM COMPONENT ====================

import React, { useState } from 'react';
import type { Product } from '../../lib/types';
import { createProduct, updateProduct, getCategories } from '../../lib/storage';
import { useNotification } from '../../contexts/NotificationContext';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';

interface ProductFormProps {
  product?: Product | null;
  onSave: () => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
  const { error } = useNotification();
  const categories = getCategories();
  
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    comparePrice: product?.comparePrice || '',
    category: product?.category || '',
    stock: product?.stock || '',
    sku: product?.sku || '',
    featured: product?.featured || false,
    images: product?.images?.join('\n') || ''
  });
  
  const [specifications, setSpecifications] = useState<Record<string, string>>(
    product?.specifications || {}
  );
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.category) {
      error('Please fill in all required fields');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const images = formData.images
        .split('\n')
        .map(url => url.trim())
        .filter(url => url.length > 0);
      
      if (images.length === 0) {
        throw new Error('At least one product image is required');
      }
      
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price.toString()),
        comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice.toString()) : undefined,
        category: formData.category,
        images,
        stock: parseInt(formData.stock.toString()) || 0,
        sku: formData.sku || `SKU-${Date.now()}`,
        featured: formData.featured,
        rating: product?.rating || 4.5,
        reviews: product?.reviews || 0,
        specifications: Object.keys(specifications).length > 0 ? specifications : undefined
      };
      
      if (product) {
        updateProduct(product._id, productData);
      } else {
        createProduct(productData);
      }
      
      onSave();
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to save product');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAddSpecification = () => {
    const key = prompt('Enter specification key:');
    const value = prompt('Enter specification value:');
    if (key && value) {
      setSpecifications({ ...specifications, [key]: value });
    }
  };
  
  const handleRemoveSpecification = (key: string) => {
    const newSpecs = { ...specifications };
    delete newSpecs[key];
    setSpecifications(newSpecs);
  };
  
  const categoryOptions = [
    { value: '', label: 'Select Category' },
    ...categories.map(cat => ({ value: cat.name, label: cat.name }))
  ];
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Input
            label="Product Name *"
            placeholder="Enter product name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            rows={4}
            placeholder="Enter product description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        
        <Input
          label="Price *"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
        
        <Input
          label="Compare Price"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.comparePrice}
          onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
          helperText="Optional - for showing discount"
        />
        
        <Select
          label="Category *"
          options={categoryOptions}
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        />
        
        <Input
          label="Stock Quantity *"
          type="number"
          placeholder="0"
          value={formData.stock}
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          required
        />
        
        <Input
          label="SKU"
          placeholder="SKU-001"
          value={formData.sku}
          onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
        />
        
        <div className="flex items-center gap-2 pt-6">
          <input
            type="checkbox"
            id="featured"
            checked={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="w-4 h-4 text-indigo-600 border-gray-300 rounded"
          />
          <label htmlFor="featured" className="text-sm font-medium text-gray-700">
            Featured Product
          </label>
        </div>
      </div>
      
      {/* Images */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image URLs * (one per line)
        </label>
        <textarea
          rows={4}
          placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
          value={formData.images}
          onChange={(e) => setFormData({ ...formData, images: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm"
          required
        />
      </div>
      
      {/* Specifications */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Specifications
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddSpecification}
          >
            + Add Spec
          </Button>
        </div>
        
        {Object.keys(specifications).length > 0 && (
          <div className="border border-gray-200 rounded-lg divide-y">
            {Object.entries(specifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between px-4 py-2">
                <div>
                  <span className="font-medium text-gray-900">{key}:</span>
                  <span className="text-gray-600 ml-2">{value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSpecification(key)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Actions */}
      <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {product ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
};
