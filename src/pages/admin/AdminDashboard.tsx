// ==================== ADMIN DASHBOARD PAGE ====================

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { DashboardStats } from '../../components/admin/DashboardStats';
import { SalesChart } from '../../components/admin/SalesChart';
import { RecentOrders } from '../../components/admin/RecentOrders';
import { getDashboardStats } from '../../lib/storage';
import { useAuth } from '../../contexts/AuthContext';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { isAdmin, isAuthenticated } = useAuth();
  const [stats, setStats] = React.useState(getDashboardStats());
  
  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      navigate('/');
    }
  }, [isAuthenticated, isAdmin, navigate]);
  
  useEffect(() => {
    // Refresh stats periodically
    const interval = setInterval(() => {
      setStats(getDashboardStats());
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your store.</p>
        </div>
        
        {/* Stats */}
        <DashboardStats stats={stats} />
        
        {/* Charts and Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <SalesChart data={stats.salesData} />
          </div>
          <div>
            <RecentOrders orders={stats.recentOrders} />
          </div>
        </div>
      </main>
    </div>
  );
};
