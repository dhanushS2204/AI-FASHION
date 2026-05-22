import React, { useRef } from 'react';
import { Users, Tag, ShoppingCart, DollarSign, User } from 'lucide-react';
import StatCard from './StatCard';
import { useLineChart, useDonutChart } from './ChartHooks';

const BRAND_COLORS = ['#3B82F6', '#8B5CF6', '#38BDF8', '#FBBF24', '#34D399'];

export default function DashboardContent({ dashboardData }) {
  const lineCanvasRef = useRef(null);
  const donutCanvasRef = useRef(null);

  // Extract data for charts
  const lineLabels = dashboardData?.lineChart?.labels || [];
  const revenueData = dashboardData?.lineChart?.series?.revenue || [];
  const ordersData = dashboardData?.lineChart?.series?.orders || [];
  const pieLabels = dashboardData?.pieChart?.labels || [];
  const pieValues = dashboardData?.pieChart?.values || [];

  // Initialize charts
  useLineChart(lineCanvasRef, lineLabels, revenueData, ordersData);
  useDonutChart(donutCanvasRef, pieLabels, pieValues, BRAND_COLORS);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 20 }}>
      
      {/* Welcome Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            Welcome back, Admin! 👋
          </h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '6px 0 0 0' }}>
            Here's what's happening in your system today.
          </p>
        </div>
        <select
          style={{
            padding: '10px 16px',
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            fontSize: 13,
            color: '#475569',
            background: '#fff',
            cursor: 'pointer',
            outline: 'none',
            fontFamily: 'Inter',
            boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
          }}
        >
          <option>May 17 - Jun 17, 2025</option>
          <option>Last 30 days</option>
        </select>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, flexShrink: 0 }}>
        {dashboardData?.stats?.map((stat, i) => (
          <StatCard
            key={i}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            Icon={stat.icon}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, flex: 1.2, minHeight: 0 }}>
        {/* Line Chart */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #f1f5f9',
          boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexShrink: 0 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Sales Overview</span>
            <select style={{ padding: '6px 12px', border: '1px solid #f1f5f9', borderRadius: 6, fontSize: 12, color: '#64748b', outline: 'none' }}>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div style={{ position: 'relative', width: '100%', flex: 1, minHeight: 0 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
              <canvas ref={lineCanvasRef} />
            </div>
          </div>
        </div>

        {/* Donut Chart */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #f1f5f9',
          boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', marginBottom: 20, flexShrink: 0 }}>
            Top Brands
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flex: 1,
            minHeight: 0,
          }}>
            <div style={{ position: 'relative', width: 130, height: 130, flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                <canvas ref={donutCanvasRef} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
              {dashboardData?.topBrands?.map((brand, idx) => (
                <div key={brand.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: BRAND_COLORS[idx % BRAND_COLORS.length],
                    }} />
                    <span style={{ color: '#475569', fontWeight: 500 }}>{brand.name}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{brand.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1, minHeight: 0 }}>
        {/* Recent Users */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #f1f5f9',
          boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexShrink: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Recent Users</div>
            <a href="#" style={{ fontSize: 13, color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}>
              View all
            </a>
          </div>
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {dashboardData?.recentUsers?.map((u, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: i !== 2 ? '1px solid #f8fafc' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: '#f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#64748b',
                    flexShrink: 0,
                  }}>
                    <User size={18} />
                  </div>
                  <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: '#94a3b8' }}>{u.email}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', flexShrink: 0 }}>{u.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #f1f5f9',
          boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexShrink: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Recent Activities</div>
            <a href="#" style={{ fontSize: 13, color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}>
              View all
            </a>
          </div>
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {dashboardData?.recentActivities?.map((a, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: i !== 2 ? '1px solid #f8fafc' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
                  <div style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#94a3b8',
                    flexShrink: 0,
                  }} />
                  <div style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#475569',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                  }}>
                    {a.title}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', flexShrink: 0 }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
