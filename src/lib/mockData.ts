// ==================== MOCK DATA ====================
// Initial data for the e-commerce platform

import type { Product, Category, User, Coupon } from './types';

// Categories
export const mockCategories: Category[] = [
  {
    _id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest electronic devices and gadgets',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    productCount: 8,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'cat-2',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel for everyone',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
    productCount: 6,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'cat-3',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Decorate your home with style',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
    productCount: 5,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'cat-4',
    name: 'Sports',
    slug: 'sports',
    description: 'Sports equipment and accessories',
    image: 'https://images.unsplash.com/photo-1461896836934- voices?w=400',
    productCount: 4,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'cat-5',
    name: 'Books',
    slug: 'books',
    description: 'Books for every reader',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    productCount: 3,
    createdAt: new Date().toISOString()
  }
];

// Products
export const mockProducts: Product[] = [
  {
    _id: 'prod-1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    price: 199.99,
    comparePrice: 249.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'
    ],
    stock: 45,
    sku: 'WBH-001',
    featured: true,
    rating: 4.8,
    reviews: 234,
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Weight': '250g',
      'Warranty': '2 years'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-2',
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Water-resistant up to 50 meters.',
    price: 349.99,
    comparePrice: 399.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
    ],
    stock: 30,
    sku: 'SWP-002',
    featured: true,
    rating: 4.6,
    reviews: 189,
    specifications: {
      'Display': 'AMOLED 1.4 inch',
      'Battery': '7 days',
      'Water Resistance': '5ATM',
      'Sensors': 'Heart rate, SpO2, GPS'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-3',
    name: 'Laptop Stand Adjustable',
    description: 'Ergonomic aluminum laptop stand with adjustable height and angle. Improves posture and reduces neck strain.',
    price: 79.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800'
    ],
    stock: 120,
    sku: 'LSA-003',
    featured: false,
    rating: 4.5,
    reviews: 156,
    specifications: {
      'Material': 'Aluminum Alloy',
      'Compatibility': '10-17 inch laptops',
      'Weight': '1.2kg',
      'Adjustment': '6 levels'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-4',
    name: 'Premium Cotton T-Shirt',
    description: '100% organic cotton t-shirt with a comfortable fit. Available in multiple colors. Sustainable and eco-friendly.',
    price: 34.99,
    category: 'Clothing',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'
    ],
    stock: 200,
    sku: 'PCT-004',
    featured: true,
    rating: 4.7,
    reviews: 312,
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine washable',
      'Origin': 'Fair trade certified'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-5',
    name: 'Denim Jacket Classic',
    description: 'Timeless denim jacket with a modern fit. Perfect for layering and adds style to any outfit.',
    price: 89.99,
    comparePrice: 119.99,
    category: 'Clothing',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800'
    ],
    stock: 75,
    sku: 'DJC-005',
    featured: false,
    rating: 4.4,
    reviews: 98,
    specifications: {
      'Material': '98% Cotton, 2% Elastane',
      'Fit': 'Regular',
      'Closure': 'Button front',
      'Pockets': '4 pockets'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-6',
    name: 'Minimalist Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature. Touch controls and USB charging port.',
    price: 59.99,
    category: 'Home & Living',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'
    ],
    stock: 90,
    sku: 'MDL-006',
    featured: true,
    rating: 4.6,
    reviews: 145,
    specifications: {
      'Light Type': 'LED',
      'Power': '12W',
      'Color Temperature': '2700K-6500K',
      'Features': 'Touch control, USB port'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-7',
    name: 'Yoga Mat Premium',
    description: 'Extra thick eco-friendly yoga mat with non-slip surface. Includes carrying strap. Perfect for all types of yoga.',
    price: 49.99,
    category: 'Sports',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800'
    ],
    stock: 150,
    sku: 'YMP-007',
    featured: false,
    rating: 4.8,
    reviews: 267,
    specifications: {
      'Thickness': '6mm',
      'Material': 'TPE Eco-friendly',
      'Dimensions': '183cm x 61cm',
      'Weight': '900g'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-8',
    name: 'Bestseller Novel Collection',
    description: 'Curated collection of 5 bestselling fiction novels. Perfect gift for book lovers.',
    price: 44.99,
    comparePrice: 59.99,
    category: 'Books',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'
    ],
    stock: 60,
    sku: 'BNC-008',
    featured: true,
    rating: 4.9,
    reviews: 423,
    specifications: {
      'Format': 'Hardcover',
      'Quantity': '5 books',
      'Language': 'English',
      'Genre': 'Fiction'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-9',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charger compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 29.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=800'
    ],
    stock: 180,
    sku: 'WCP-009',
    featured: false,
    rating: 4.5,
    reviews: 198,
    specifications: {
      'Output': '15W Max',
      'Compatibility': 'Qi-enabled devices',
      'Features': 'LED indicator, overcharge protection',
      'Cable': 'USB-C included'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'prod-10',
    name: 'Running Shoes Pro',
    description: 'Lightweight running shoes with advanced cushioning technology. Breathable mesh upper and durable outsole.',
    price: 129.99,
    comparePrice: 159.99,
    category: 'Sports',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'
    ],
    stock: 85,
    sku: 'RSP-010',
    featured: true,
    rating: 4.7,
    reviews: 289,
    specifications: {
      'Upper': 'Breathable mesh',
      'Sole': 'Rubber with cushioning',
      'Weight': '280g per shoe',
      'Use': 'Running, training'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Admin User
export const mockAdminUser: User = {
  _id: 'admin-1',
  name: 'Admin User',
  email: 'admin@shop.com',
  password: 'admin123',
  role: 'admin',
  avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

// Demo User
export const mockDemoUser: User = {
  _id: 'user-1',
  name: 'John Doe',
  email: 'user@shop.com',
  password: 'user123',
  role: 'user',
  avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10b981&color=fff',
  phone: '+1234567890',
  address: {
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA'
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

// Coupons
export const mockCoupons: Coupon[] = [
  {
    _id: 'coupon-1',
    code: 'SAVE10',
    type: 'percentage',
    value: 10,
    minPurchase: 50,
    maxDiscount: 100,
    usageLimit: 1000,
    usedCount: 234,
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    active: true
  },
  {
    _id: 'coupon-2',
    code: 'FLAT20',
    type: 'fixed',
    value: 20,
    minPurchase: 100,
    usageLimit: 500,
    usedCount: 89,
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    active: true
  },
  {
    _id: 'coupon-3',
    code: 'WELCOME15',
    type: 'percentage',
    value: 15,
    minPurchase: 0,
    usageLimit: 1,
    usedCount: 0,
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    active: true
  }
];
