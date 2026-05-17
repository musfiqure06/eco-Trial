// ==================== ABOUT PAGE ====================

import React from 'react';
import { Award, Users, Truck, Shield, Heart, Target } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We source only the finest products from trusted suppliers around the world.'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. Your satisfaction is our priority.'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'We ensure your orders reach you quickly and safely, every time.'
    },
    {
      icon: Shield,
      title: 'Secure Shopping',
      description: 'Shop with confidence knowing your data and payments are protected.'
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description: 'We are committed to eco-friendly practices and sustainable sourcing.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We constantly improve our services to bring you the best shopping experience.'
    }
  ];
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">About ShopHub</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Your trusted destination for quality products and exceptional service since 2020.
          </p>
        </div>
      </section>
      
      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              ShopHub was founded with a simple mission: to make quality products accessible to everyone. 
              What started as a small online store has grown into a trusted marketplace serving thousands 
              of satisfied customers worldwide.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe in transparency, quality, and putting our customers first. Every product in our 
              catalog is carefully selected to meet our high standards. Our team works tirelessly to 
              ensure you have the best shopping experience possible.
            </p>
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Happy Customers', value: '50K+' },
              { label: 'Products Available', value: '10K+' },
              { label: 'Countries Served', value: '50+' },
              { label: 'Years of Service', value: '4+' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-indigo-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and discover quality products at great prices.
          </p>
          <a
            href="/shop"
            className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </section>
    </div>
  );
};
