import React, { useState } from 'react';

export function AddUserForm({ onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  return (
    <form onSubmit={async (e) => { e.preventDefault(); await onAdd({ name, email }); setName(''); setEmail(''); }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">Add</button>
      </div>
    </form>
  );
}

export function ProfileForm({ profile, onSave }) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  return (
    <form onSubmit={async (e) => { e.preventDefault(); await onSave({ name, email }); }} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{ fontSize: 13 }}>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <label style={{ fontSize: 13 }}>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">Save</button>
      </div>
    </form>
  );
}
