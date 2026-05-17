// ==================== DASHBOARD STATS COMPONENT ====================

import React from 'react';
import { DollarSign, ShoppingCart, Users, Package, AlertTriangle, Clock } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ElementType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {change} from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

interface DashboardStatsProps {
  stats: {
    totalSales: number;
    totalOrders: number;
    totalUsers: number;
    totalProducts: number;
    pendingOrders: number;
    lowStockProducts: number;
  };
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <StatCard
        title="Total Sales"
        value={formatCurrency(stats.totalSales)}
        change="+12.5%"
        icon={DollarSign}
        color="bg-green-100 text-green-600"
      />
      <StatCard
        title="Total Orders"
        value={stats.totalOrders}
        change="+8.2%"
        icon={ShoppingCart}
        color="bg-blue-100 text-blue-600"
      />
      <StatCard
        title="Total Users"
        value={stats.totalUsers}
        change="+15.3%"
        icon={Users}
        color="bg-purple-100 text-purple-600"
      />
      <StatCard
        title="Products"
        value={stats.totalProducts}
        icon={Package}
        color="bg-orange-100 text-orange-600"
      />
      <StatCard
        title="Pending Orders"
        value={stats.pendingOrders}
        icon={Clock}
        color="bg-yellow-100 text-yellow-600"
      />
      <StatCard
        title="Low Stock"
        value={stats.lowStockProducts}
        icon={AlertTriangle}
        color="bg-red-100 text-red-600"
      />
    </div>
  );
};
