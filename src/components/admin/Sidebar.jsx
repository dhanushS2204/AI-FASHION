import React from 'react';
import { Home, Users, BarChart2, ShieldCheck, ShoppingBag, FileText, Settings, ClipboardList, Activity, LogOut } from 'lucide-react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', Icon: Home },
  { key: 'users', label: 'Users', Icon: Users },
  { key: 'brands', label: 'Brands', Icon: ShieldCheck },
  { key: 'analytics', label: 'Analytics', Icon: BarChart2 },
  { key: 'orders', label: 'Orders', Icon: ShoppingBag },
  { key: 'reports', label: 'Reports', Icon: FileText },
  { key: 'settings', label: 'Settings', Icon: Settings },
  { key: 'roles', label: 'Roles & Permissions', Icon: ClipboardList },
  { key: 'logs', label: 'Logs', Icon: Activity },
];

export default function Sidebar({ sidebarCollapsed, nav, setNav, onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    if (onLogout) onLogout();
  };

  return (
    <aside style={{
      width: sidebarCollapsed ? 76 : 260,
      background: '#0f172a',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.2s',
      flexShrink: 0,
    }}>
      {/* Logo Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '28px 24px 32px', color: '#fff', fontWeight: 700, fontSize: 18, whiteSpace: 'nowrap', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ShieldCheck size={26} color="#3B82F6" strokeWidth={2.5} />
        </div>
        {!sidebarCollapsed && <span>Admin Panel</span>}
      </div>

      {/* Navigation Menu */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 16px', flex: 1, overflow: 'hidden' }}>
        {NAV_ITEMS.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setNav(key)}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              width: '100%', padding: '14px 16px',
              background: nav === key ? '#3B82F6' : 'transparent',
              border: 'none', borderRadius: 8,
              color: nav === key ? '#fff' : '#94a3b8',
              fontSize: 14, cursor: 'pointer', textAlign: 'left',
              whiteSpace: 'nowrap', overflow: 'hidden',
              transition: 'all 0.15s ease',
              fontWeight: nav === key ? 600 : 500,
            }}
          >
            <Icon size={20} style={{ flexShrink: 0 }} strokeWidth={nav === key ? 2.5 : 2} />
            {!sidebarCollapsed && <span>{label}</span>}
          </button>
        ))}
      </nav>

      {/* Logout Button */}
      <div style={{ padding: '24px 16px' }}>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 14,
            width: '100%', padding: '14px 16px',
            background: 'transparent',
            border: 'none', borderRadius: 8,
            color: '#fff',
            fontSize: 14, cursor: 'pointer', textAlign: 'left',
            whiteSpace: 'nowrap', overflow: 'hidden',
            fontWeight: 500,
          }}
        >
          <LogOut size={20} style={{ flexShrink: 0 }} />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
