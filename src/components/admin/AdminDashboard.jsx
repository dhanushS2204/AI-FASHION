import React, { useEffect, useState } from 'react';
import {
  Chart,
  CategoryScale, LinearScale, PointElement, LineElement, LineController,
  ArcElement, DoughnutController, Tooltip, Legend, Filler,
} from 'chart.js';
import { Users, ShoppingCart, DollarSign, Tag } from 'lucide-react';
import Header from './Header';
import Sidebar from './Sidebar';
import DashboardContent from './DashboardContent';

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  ArcElement,
  DoughnutController,
  Tooltip,
  Legend,
  Filler,
);


/* ══════════════════════════════════════════════════
   MAIN ADMIN DASHBOARD
══════════════════════════════════════════════════ */
export default function AdminDashboard({ onLogout }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nav, setNav] = useState('dashboard');
  const [headerSearch, setHeaderSearch] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        stats: [
          { title: 'Total Users', value: '12,450', change: '+12.5%', icon: Users, iconBg: '#eff6ff', iconColor: '#3b82f6' },
          { title: 'Total Brands', value: '320', change: '+8.2%', icon: Tag, iconBg: '#f5f3ff', iconColor: '#8b5cf6' },
          { title: 'Total Orders', value: '8,756', change: '+15.3%', icon: ShoppingCart, iconBg: '#eff6ff', iconColor: '#3b82f6' },
          { title: 'Total Revenue', value: '$1.45M', change: '+16.7%', icon: DollarSign, iconBg: '#ecfdf5', iconColor: '#10b981' },
        ],
        lineChart: {
          labels: ['May 17', 'May 24', 'May 31', 'Jun 7', 'Jun 14'],
          series: {
            revenue: [10000, 24000, 18000, 30000, 22000],
            orders: [22000, 36000, 28000, 42000, 32000],
          },
        },
        pieChart: {
          labels: ['Nike', 'Adidas', 'Puma', 'Apple', 'Others'],
          values: [28, 22, 18, 15, 17],
        },
        topBrands: [
          { name: 'Nike', value: 28 },
          { name: 'Adidas', value: 22 },
          { name: 'Puma', value: 18 },
          { name: 'Apple', value: 15 },
          { name: 'Others', value: 17 },
        ],
        recentUsers: [
          { name: 'Jane Cooper', email: 'jane.cooper@example.com', date: 'May 17, 2025' },
          { name: 'Cody Fisher', email: 'cody.fisher@example.com', date: 'May 16, 2025' },
          { name: 'Esther Howard', email: 'esther.howard@example.com', date: 'May 15, 2025' },
        ],
        recentActivities: [
          { title: "Brand 'Nike' was onboarded", time: '2 mins ago' },
          { title: "User 'Jane Cooper' registered", time: '15 mins ago' },
          { title: 'Order #12345 was placed', time: '1 hour ago' },
        ],
      });
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: '#f8fafc',
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      background: '#f8fafc',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    }}>
      {/* Sidebar */}
      <Sidebar
        sidebarCollapsed={sidebarCollapsed}
        nav={nav}
        setNav={setNav}
        onLogout={onLogout}
      />

      {/* Main Container */}
      <main style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <Header
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          profile={{ name: 'Admin User', role: 'Super Admin' }}
          headerSearch={headerSearch}
          setHeaderSearch={setHeaderSearch}
        />

        {/* Content Area */}
        <div style={{ flex: 1, padding: '24px 32px', minHeight: 0, overflow: 'hidden' }}>
          {nav === 'dashboard' && <DashboardContent dashboardData={dashboardData} />}
          {nav !== 'dashboard' && (
            <div style={{ color: '#64748b' }}>Navigate back to Dashboard.</div>
          )}
        </div>
      </main>
    </div>
  );
}