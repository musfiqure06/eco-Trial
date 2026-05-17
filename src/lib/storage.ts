// ==================== LOCAL STORAGE UTILITIES ====================
// Simulated database using localStorage for persistence

import { User, Product, Category, Cart, Order, WishlistItem, Coupon } from './types';
import { mockProducts, mockCategories, mockAdminUser, mockDemoUser, mockCoupons } from './mockData';

// Storage keys
const STORAGE_KEYS = {
  USERS: 'shop_users',
  PRODUCTS: 'shop_products',
  CATEGORIES: 'shop_categories',
  CARTS: 'shop_carts',
  ORDERS: 'shop_orders',
  WISHLIST: 'shop_wishlist',
  COUPONS: 'shop_coupons',
  CURRENT_USER: 'shop_current_user',
  AUTH_TOKEN: 'shop_auth_token'
};

// Initialize storage with mock data
export const initializeStorage = () => {
  if (typeof window === 'undefined') return;
  
  // Initialize users
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const users = [mockAdminUser, mockDemoUser];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
  
  // Initialize products
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(mockProducts));
  }
  
  // Initialize categories
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(mockCategories));
  }
  
  // Initialize coupons
  if (!localStorage.getItem(STORAGE_KEYS.COUPONS)) {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(mockCoupons));
  }
  
  // Initialize empty arrays
  if (!localStorage.getItem(STORAGE_KEYS.CARTS)) {
    localStorage.setItem(STORAGE_KEYS.CARTS, JSON.stringify([]));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.WISHLIST)) {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify([]));
  }
};

// Generic storage helpers
const getFromStorage = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
};

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// ==================== USER OPERATIONS ====================

export const getUsers = (): User[] => {
  return getFromStorage<User>(STORAGE_KEYS.USERS);
};

export const getUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
};

export const getUserById = (id: string): User | undefined => {
  const users = getUsers();
  return users.find(u => u._id === id);
};

export const createUser = (userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>): User => {
  const users = getUsers();
  
  // Check if email already exists
  if (getUserByEmail(userData.email)) {
    throw new Error('Email already registered');
  }
  
  const newUser: User = {
    ...userData,
    _id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveToStorage(STORAGE_KEYS.USERS, users);
  
  return newUser;
};

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const users = getUsers();
  const index = users.findIndex(u => u._id === id);
  
  if (index === -1) return null;
  
  users[index] = {
    ...users[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  saveToStorage(STORAGE_KEYS.USERS, users);
  return users[index];
};

export const authenticateUser = (email: string, password: string): User | null => {
  const user = getUserByEmail(email);
  
  if (user && user.password === password) {
    return user;
  }
  
  return null;
};

// ==================== AUTH STATE ====================

export const setCurrentUser = (user: User | null): void => {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    // Generate fake JWT token
    const token = btoa(JSON.stringify({ userId: user._id, role: user.role }));
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  }
};

export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};

export const logout = (): void => {
  setCurrentUser(null);
};

// ==================== PRODUCT OPERATIONS ====================

export const getProducts = (): Product[] => {
  return getFromStorage<Product>(STORAGE_KEYS.PRODUCTS);
};

export const getProductById = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find(p => p._id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  const products = getProducts();
  return products.filter(p => p.category === category);
};

export const searchProducts = (query: string): Product[] => {
  const products = getProducts();
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery)
  );
};

export const createProduct = (productData: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Product => {
  const products = getProducts();
  const newProduct: Product = {
    ...productData,
    _id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  products.push(newProduct);
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  
  return newProduct;
};

export const updateProduct = (id: string, updates: Partial<Product>): Product | null => {
  const products = getProducts();
  const index = products.findIndex(p => p._id === id);
  
  if (index === -1) return null;
  
  products[index] = {
    ...products[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  return products[index];
};

export const deleteProduct = (id: string): boolean => {
  const products = getProducts();
  const filtered = products.filter(p => p._id !== id);
  
  if (filtered.length === products.length) return false;
  
  saveToStorage(STORAGE_KEYS.PRODUCTS, filtered);
  return true;
};

// ==================== CATEGORY OPERATIONS ====================

export const getCategories = (): Category[] => {
  return getFromStorage<Category>(STORAGE_KEYS.CATEGORIES);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  const categories = getCategories();
  return categories.find(c => c.slug === slug);
};

// ==================== CART OPERATIONS ====================

export const getCart = (userId: string): Cart | null => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  return carts.find(c => c.userId === userId) || null;
};

export const createCart = (userId: string): Cart => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  const newCart: Cart = {
    _id: generateId(),
    userId,
    items: [],
    subtotal: 0,
    discount: 0,
    total: 0,
    updatedAt: new Date().toISOString()
  };
  
  carts.push(newCart);
  saveToStorage(STORAGE_KEYS.CARTS, carts);
  
  return newCart;
};

export const addToCart = (userId: string, productId: string, quantity: number = 1): Cart => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  let cart = carts.find(c => c.userId === userId);
  
  if (!cart) {
    cart = createCart(userId);
    carts.push(cart);
  }
  
  const product = getProductById(productId);
  if (!product) throw new Error('Product not found');
  
  const existingItem = cart.items.find(item => item.product._id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({
      _id: generateId(),
      product,
      quantity,
      userId,
      createdAt: new Date().toISOString()
    });
  }
  
  // Update totals
  cart.subtotal = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  cart.total = cart.subtotal - cart.discount;
  cart.updatedAt = new Date().toISOString();
  
  saveToStorage(STORAGE_KEYS.CARTS, carts);
  return cart;
};

export const updateCartItem = (userId: string, itemId: string, quantity: number): Cart => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  const cart = carts.find(c => c.userId === userId);
  
  if (!cart) throw new Error('Cart not found');
  
  const item = cart.items.find(i => i._id === itemId);
  if (!item) throw new Error('Cart item not found');
  
  if (quantity <= 0) {
    cart.items = cart.items.filter(i => i._id !== itemId);
  } else {
    item.quantity = quantity;
  }
  
  cart.subtotal = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  cart.total = cart.subtotal - cart.discount;
  cart.updatedAt = new Date().toISOString();
  
  saveToStorage(STORAGE_KEYS.CARTS, carts);
  return cart;
};

export const removeFromCart = (userId: string, itemId: string): Cart => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  const cart = carts.find(c => c.userId === userId);
  
  if (!cart) throw new Error('Cart not found');
  
  cart.items = cart.items.filter(i => i._id !== itemId);
  
  cart.subtotal = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  cart.total = cart.subtotal - cart.discount;
  cart.updatedAt = new Date().toISOString();
  
  saveToStorage(STORAGE_KEYS.CARTS, carts);
  return cart;
};

export const clearCart = (userId: string): void => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  const index = carts.findIndex(c => c.userId === userId);
  
  if (index !== -1) {
    carts[index].items = [];
    carts[index].subtotal = 0;
    carts[index].discount = 0;
    carts[index].total = 0;
    carts[index].coupon = undefined;
    carts[index].updatedAt = new Date().toISOString();
    saveToStorage(STORAGE_KEYS.CARTS, carts);
  }
};

export const applyCoupon = (userId: string, couponCode: string): { cart: Cart; discount: number } => {
  const carts = getFromStorage<Cart>(STORAGE_KEYS.CARTS);
  const cart = carts.find(c => c.userId === userId);
  const allCoupons = getFromStorage<Coupon>(STORAGE_KEYS.COUPONS);
  
  if (!cart) throw new Error('Cart not found');
  
  const coupon = allCoupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase() && c.active);
  
  if (!coupon) throw new Error('Invalid coupon code');
  
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    throw new Error('Coupon usage limit exceeded');
  }
  
  if (new Date(coupon.validUntil) < new Date()) {
    throw new Error('Coupon has expired');
  }
  
  if (coupon.minPurchase && cart.subtotal < coupon.minPurchase) {
    throw new Error(`Minimum purchase of $${coupon.minPurchase} required`);
  }
  
  let discount = 0;
  if (coupon.type === 'percentage') {
    discount = cart.subtotal * (coupon.value / 100);
  } else {
    discount = coupon.value;
  }
  
  if (coupon.maxDiscount && discount > coupon.maxDiscount) {
    discount = coupon.maxDiscount;
  }
  
  cart.coupon = coupon;
  cart.discount = discount;
  cart.total = cart.subtotal - discount;
  cart.updatedAt = new Date().toISOString();
  
  saveToStorage(STORAGE_KEYS.CARTS, carts);
  
  return { cart, discount };
};

// ==================== ORDER OPERATIONS ====================

export const getOrders = (): Order[] => {
  return getFromStorage<Order>(STORAGE_KEYS.ORDERS);
};

export const getOrdersByUserId = (userId: string): Order[] => {
  const orders = getOrders();
  return orders.filter(o => o.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const getOrderById = (id: string): Order | undefined => {
  const orders = getOrders();
  return orders.find(o => o._id === id);
};

export const createOrder = (orderData: Omit<Order, '_id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Order => {
  const orders = getOrders();
  
  // Generate order number
  const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;
  
  const newOrder: Order = {
    ...orderData,
    _id: generateId(),
    orderNumber,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  orders.push(newOrder);
  saveToStorage(STORAGE_KEYS.ORDERS, orders);
  
  // Update product stock
  newOrder.items.forEach(item => {
    const product = getProductById(item.product._id);
    if (product) {
      updateProduct(product._id, { stock: Math.max(0, product.stock - item.quantity) });
    }
  });
  
  return newOrder;
};

export const updateOrderStatus = (orderId: string, status: Order['status'], courier?: Order['courier'], trackingId?: string): Order | null => {
  const orders = getOrders();
  const index = orders.findIndex(o => o._id === orderId);
  
  if (index === -1) return null;
  
  orders[index].status = status;
  orders[index].updatedAt = new Date().toISOString();
  
  if (courier) orders[index].courier = courier;
  if (trackingId) orders[index].trackingId = trackingId;
  
  saveToStorage(STORAGE_KEYS.ORDERS, orders);
  return orders[index];
};

// ==================== WISHLIST OPERATIONS ====================

export const getWishlist = (userId: string): WishlistItem[] => {
  const wishlist = getFromStorage<WishlistItem>(STORAGE_KEYS.WISHLIST);
  return wishlist.filter(w => w.userId === userId);
};

export const isInWishlist = (userId: string, productId: string): boolean => {
  const wishlist = getFromStorage<WishlistItem>(STORAGE_KEYS.WISHLIST);
  return wishlist.some(w => w.userId === userId && w.productId === productId);
};

export const addToWishlist = (userId: string, productId: string): WishlistItem => {
  const wishlist = getFromStorage<WishlistItem>(STORAGE_KEYS.WISHLIST);
  
  if (isInWishlist(userId, productId)) {
    throw new Error('Product already in wishlist');
  }
  
  const newItem: WishlistItem = {
    _id: generateId(),
    userId,
    productId,
    createdAt: new Date().toISOString()
  };
  
  wishlist.push(newItem);
  saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);
  
  return newItem;
};

export const removeFromWishlist = (userId: string, productId: string): boolean => {
  const wishlist = getFromStorage<WishlistItem>(STORAGE_KEYS.WISHLIST);
  const filtered = wishlist.filter(w => !(w.userId === userId && w.productId === productId));
  
  if (filtered.length === wishlist.length) return false;
  
  saveToStorage(STORAGE_KEYS.WISHLIST, filtered);
  return true;
};

export const toggleWishlist = (userId: string, productId: string): boolean => {
  if (isInWishlist(userId, productId)) {
    removeFromWishlist(userId, productId);
    return false;
  } else {
    addToWishlist(userId, productId);
    return true;
  }
};

// ==================== COUPON OPERATIONS ====================

export const getCoupons = (): Coupon[] => {
  return getFromStorage<Coupon>(STORAGE_KEYS.COUPONS);
};

export const createCoupon = (couponData: Omit<Coupon, '_id' | 'usedCount'>): Coupon => {
  const coupons = getCoupons();
  const newCoupon: Coupon = {
    ...couponData,
    _id: generateId(),
    usedCount: 0
  };
  
  coupons.push(newCoupon);
  saveToStorage(STORAGE_KEYS.COUPONS, coupons);
  
  return newCoupon;
};

export const updateCoupon = (id: string, updates: Partial<Coupon>): Coupon | null => {
  const coupons = getCoupons();
  const index = coupons.findIndex(c => c._id === id);
  
  if (index === -1) return null;
  
  coupons[index] = { ...coupons[index], ...updates };
  saveToStorage(STORAGE_KEYS.COUPONS, coupons);
  return coupons[index];
};

export const deleteCoupon = (id: string): boolean => {
  const coupons = getCoupons();
  const filtered = coupons.filter(c => c._id !== id);
  
  if (filtered.length === coupons.length) return false;
  
  saveToStorage(STORAGE_KEYS.COUPONS, filtered);
  return true;
};

// ==================== ANALYTICS ====================

export const getDashboardStats = () => {
  const orders = getOrders();
  const products = getProducts();
  const users = getUsers();
  const coupons = getCoupons();
  
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalUsers = users.filter(u => u.role === 'user').length;
  const totalProducts = products.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const lowStockProducts = products.filter(p => p.stock < 10).length;
  
  // Sales data for last 7 days
  const salesData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayOrders = orders.filter(o => o.createdAt.startsWith(dateStr));
    const daySales = dayOrders.reduce((sum, o) => sum + o.total, 0);
    
    salesData.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      sales: daySales,
      orders: dayOrders.length
    });
  }
  
  const recentOrders = orders
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
  
  return {
    totalSales,
    totalOrders,
    totalUsers,
    totalProducts,
    pendingOrders,
    lowStockProducts,
    recentOrders,
    salesData
  };
};
