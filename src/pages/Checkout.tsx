// ==================== CHECKOUT PAGE ====================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, MapPin, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { createOrder } from '../lib/storage';
import { useNotification } from '../contexts/NotificationContext';
import { CheckoutSteps } from '../components/checkout/CheckoutSteps';
import { PaymentMethod } from '../components/checkout/PaymentMethod';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { formatCurrency } from '../lib/utils';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { success, error } = useNotification();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'cod'>('stripe');
  
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'USA'
  });
  
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: user?.name || ''
  });
  
  const steps = ['Shipping', 'Payment', 'Review'];
  
  const shippingCost = cart?.subtotal && cart.subtotal > 100 ? 0 : 9.99;
  const tax = cart?.subtotal ? cart.subtotal * 0.08 : 0;
  const total = cart ? cart.subtotal - cart.discount + shippingCost + tax : 0;
  
  if (!cart || cart.items.length === 0) {
    navigate('/cart');
    return null;
  }
  
  const handleNext = () => {
    // Validate current step
    if (currentStep === 1) {
      if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.state || !shippingAddress.zipCode) {
        error('Please fill in all shipping fields');
        return;
      }
    }
    
    if (currentStep === 2 && paymentMethod === 'stripe') {
      if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
        error('Please fill in all card details');
        return;
      }
    }
    
    setCurrentStep(prev => Math.min(prev + 1, steps.length));
  };
  
  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const order = createOrder({
        userId: user!._id,
        items: cart.items.map(item => ({
          _id: item._id,
          product: item.product,
          quantity: item.quantity,
          price: item.product.price,
          total: item.product.price * item.quantity
        })),
        shippingAddress: shippingAddress as any,
        billingAddress: shippingAddress as any,
        paymentMethod,
        paymentStatus: paymentMethod === 'stripe' ? 'paid' : 'pending',
        paymentDetails: paymentMethod === 'stripe' ? {
          transactionId: `txn_${Date.now()}`,
          paidAt: new Date().toISOString()
        } : undefined,
        subtotal: cart.subtotal,
        discount: cart.discount,
        shipping: shippingCost,
        tax,
        total,
        status: 'confirmed',
        notes: ''
      });
      
      clearCart();
      success('Order placed successfully!');
      navigate(`/order-success/${order._id}`);
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>
        
        {/* Steps */}
        <CheckoutSteps currentStep={currentStep - 1} steps={steps} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              {/* Step 1: Shipping */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-indigo-600" />
                    Shipping Address
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Street Address"
                      placeholder="123 Main Street"
                      value={shippingAddress.street}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                      fullWidth
                    />
                    <Input
                      label="City"
                      placeholder="New York"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      fullWidth
                    />
                    <Input
                      label="State"
                      placeholder="NY"
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      fullWidth
                    />
                    <Input
                      label="ZIP Code"
                      placeholder="10001"
                      value={shippingAddress.zipCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                      fullWidth
                    />
                    <div className="md:col-span-2">
                      <Input
                        label="Country"
                        placeholder="USA"
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                        fullWidth
                      />
                    </div>
                  </div>
                </div>
              )}
              
              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-indigo-600" />
                    Payment Method
                  </h2>
                  
                  <PaymentMethod selected={paymentMethod} onSelect={setPaymentMethod} />
                  
                  {paymentMethod === 'stripe' && (
                    <div className="mt-6 space-y-4">
                      <Input
                        label="Card Number"
                        placeholder="4242 4242 4242 4242"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                        fullWidth
                      />
                      <Input
                        label="Cardholder Name"
                        placeholder="John Doe"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                        fullWidth
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Expiry Date"
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          fullWidth
                        />
                        <Input
                          label="CVV"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          fullWidth
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Step 3: Review */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-indigo-600" />
                    Review Order
                  </h2>
                  
                  <div className="space-y-6">
                    {/* Shipping Address */}
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Shipping Address</h3>
                      <p className="text-gray-600">
                        {shippingAddress.street}<br />
                        {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                        {shippingAddress.country}
                      </p>
                    </div>
                    
                    {/* Payment Method */}
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Payment Method</h3>
                      <p className="text-gray-600 capitalize">
                        {paymentMethod === 'stripe' ? 'Credit/Debit Card' : 'Cash on Delivery'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
            
            {/* Navigation */}
            <div className="flex justify-between mt-6">
              {currentStep > 1 ? (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                >
                  Back
                </Button>
              ) : (
                <div />
              )}
              
              {currentStep < steps.length ? (
                <Button onClick={handleNext}>Continue</Button>
              ) : (
                <Button
                  onClick={handlePlaceOrder}
                  isLoading={isProcessing}
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processing...' : `Place Order - ${formatCurrency(total)}`}
                </Button>
              )}
            </div>
          </div>
          
          {/* Order Summary */}
          <div>
            <OrderSummary cart={cart} shippingCost={shippingCost} tax={tax} />
          </div>
        </div>
      </div>
    </div>
  );
};
