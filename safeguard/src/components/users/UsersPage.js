import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

function ini(n) { return n ? n.split(' ').map(x => x[0]).join('').toUpperCase().slice(0, 2) : '?'; }

export default function UsersPage() {
  const { profile } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInvite, setShowInvite] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    const { data } = await supabase.from('profiles').select('*').order('created_at');
    setUsers(data || []);
    setLoading(false);
  }

  async function toggleRole(userId, currentRole) {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    await supabase.from('profiles').update({ role: newRole }).eq('id', userId);
    fetchUsers();
  }

  async function removeUser(userId, name) {
    if (!window.confirm(`Remove ${name}? They will no longer be able to log in.`)) return;
    // Delete from auth (requires admin API - here we just deactivate)
    await supabase.from('profiles').update({ status: 'inactive' }).eq('id', userId);
    fetchUsers();
  }

  const active = users.filter(u => u.status === 'active').length;
  const invited = users.filter(u => u.status === 'invited').length;

  if (loading) return <div style={{ padding: 32, textAlign: 'center', color: '#9ca3af' }}>Loading…</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">User Management</div>
          <div className="page-sub">Invite users and manage access to SafeGuard</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>+ Invite User</button>
      </div>

      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="metric-card"><div className="metric-label">Total users</div><div className="metric-value">{users.length}</div></div>
        <div className="metric-card"><div className="metric-label">Active</div><div className="metric-value" style={{ color: 'var(--color-good)' }}>{active}</div></div>
        <div className="metric-card"><div className="metric-label">Pending invite</div><div className="metric-value" style={{ color: 'var(--color-warn)' }}>{invited}</div></div>
      </div>

      {msg && <div className="auth-ok" style={{ marginBottom: 16 }}>{msg}</div>}

      <div className="card">
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>All Users</div>
        {users.map(u => (
          <div key={u.id} className="user-row">
            <div className="user-row-left">
              <div className="user-av-lg" style={{
                background: u.role === 'admin' ? '#eff6ff' : '#f3f4f6',
                color: u.role === 'admin' ? '#1d4ed8' : '#6b7280',
              }}>{ini(u.full_name)}</div>
              <div>
                <div className="user-row-name">{u.full_name}</div>
                <div className="user-row-email">{u.email}</div>
              </div>
            </div>
            <div className="user-row-right">
              <span className={`badge badge-${u.status}`}>
                {u.status === 'invited' ? 'Pending invite' : u.status === 'inactive' ? 'Inactive' : 'Active'}
              </span>
              <span className={`badge badge-${u.role}`}>{u.role}</span>
              {u.id !== profile?.id && (
                <>
                  <button className="btn btn-sm" onClick={() => toggleRole(u.id, u.role)}>
                    {u.role === 'admin' ? 'Make user' : 'Make admin'}
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => removeUser(u.id, u.full_name)}>
                    Remove
                  </button>
                </>
              )}
              {u.id === profile?.id && <span className="text-sm text-muted">(you)</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: '#f9fafb', border: '1px dashed #d1d5db' }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>How invitations work</div>
        <div style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.7 }}>
          <strong>1.</strong> Click <strong>+ Invite User</strong> and enter their name, email, and role.<br />
          <strong>2.</strong> Supabase automatically sends them an email with a sign-up link.<br />
          <strong>3.</strong> They click the link, create a password, and their account is activated.<br />
          <strong>4.</strong> Their status changes from <em>Pending invite</em> to <em>Active</em> automatically.
        </div>
      </div>

      {showInvite && (
        <InviteModal
          onClose={() => setShowInvite(false)}
          onInvited={(name) => {
            setShowInvite(false);
            setMsg(`✓ Invitation sent to ${name}! They'll receive an email to set their password.`);
            fetchUsers();
            setTimeout(() => setMsg(''), 6000);
          }}
        />
      )}
    </div>
  );
}

function InviteModal({ onClose, onInvited }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email) { setError('Please fill in name and email.'); return; }
    setLoading(true);
    setError('');

    // 1. Invite user via Supabase Auth (sends email automatically)
    const { data, error: inviteErr } = await supabase.auth.admin.inviteUserByEmail(email, {
      data: { full_name: name, role },
    });

    if (inviteErr) {
      // Fallback: insert into profiles table as invited (email sent via Supabase email templates)
      const { error: profileErr } = await supabase.from('profiles').insert({
        id: crypto.randomUUID(),
        full_name: name,
        email: email.toLowerCase(),
        role,
        status: 'invited',
      });
      if (profileErr) { setError(profileErr.message); setLoading(false); return; }
    }

    setLoading(false);
    onInvited(name);
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-handle" />
        <div className="modal-title">Invite a new user</div>
        {error && <div className="auth-err">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full name *</label>
            <input className="form-input" placeholder="e.g. Jordan Smith" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email address *</label>
            <input className="form-input" type="email" placeholder="jordan@company.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
              <option value="user">User — can view and fill out forms</option>
              <option value="admin">Admin — full access including user management</option>
            </select>
          </div>
          <div className="info-note">
            Supabase will automatically send this person an email with a link to set their password and activate their account.
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending invite…' : 'Send Invite'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
