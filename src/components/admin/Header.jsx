import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';

export default function Header({ sidebarCollapsed, setSidebarCollapsed, profile, headerSearch, setHeaderSearch }) {
  return (
    <div style={{
      background: '#fff',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      borderBottom: '1px solid #f1f5f9',
      flexShrink: 0,
    }}>
      <button
        onClick={() => setSidebarCollapsed((p) => !p)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center' }}
      >
        <Menu size={20} />
      </button>
      
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px',
        border: '1px solid #f1f5f9', borderRadius: 8, background: '#f8fafc',
        width: 320,
      }}>
        <Search size={16} color="#94a3b8" />
        <input
          value={headerSearch} onChange={(e) => setHeaderSearch(e.target.value)}
          placeholder="Search here..."
          style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 13, width: '100%', color: '#374151', fontFamily: 'Inter' }}
        />
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 20 }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', position: 'relative', display: 'flex' }}>
          <Bell size={20} />
          <span style={{ position: 'absolute', top: 0, right: 2, width: 8, height: 8, background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }}></span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={`https://ui-avatars.com/api/?name=${profile?.name || 'A'}&background=1e293b&color=fff&rounded=true`} alt="avatar" style={{ width: 36, height: 36, borderRadius: '50%' }} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{profile?.name || 'Admin User'}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{profile?.role || 'Super Admin'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
