import React from 'react';

export default function StatCard({ title, value, change, Icon, iconBg, iconColor }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '20px',
      border: '1px solid #f1f5f9',
      boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>{title}</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: '#0f172a' }}>{value}</div>
        {change && (
          <div style={{ fontSize: 11, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ color: '#10b981', fontWeight: 600 }}>{change}</span>
            <span>from last month</span>
          </div>
        )}
      </div>
      <div style={{
        width: 44,
        height: 44,
        borderRadius: 12,
        background: iconBg,
        color: iconColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={20} strokeWidth={2.5} />
      </div>
    </div>
  );
}
