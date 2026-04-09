import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Dashboard from '../dashboard/Dashboard';
import IssuesList from '../issues/IssuesList';
import ChecklistsPage from '../checklists/ChecklistsPage';
import UsersPage from '../users/UsersPage';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'issues',    label: 'Issues',    icon: '⚠️' },
  { id: 'checklists',label: 'Checklists',icon: '✅' },
];

function ini(name) {
  return name ? name.split(' ').map(x => x[0]).join('').toUpperCase().slice(0,2) : '?';
}

export default function AppShell() {
  const { profile, signOut } = useAuth();
  const [section, setSection] = useState('dashboard');

  const navItems = profile?.role === 'admin'
    ? [...NAV_ITEMS, { id: 'users', label: 'Users', icon: '👥' }]
    : NAV_ITEMS;

  function renderSection() {
    switch (section) {
      case 'dashboard':   return <Dashboard onNavigate={setSection} />;
      case 'issues':      return <IssuesList />;
      case 'checklists':  return <ChecklistsPage />;
      case 'users':       return profile?.role === 'admin' ? <UsersPage /> : null;
      default:            return <Dashboard onNavigate={setSection} />;
    }
  }

  return (
    <div className="app-shell">
      {/* Top bar */}
      <div className="topbar">
        <div className="topbar-left">
          <div className="topbar-logo">S</div>
          <div>
            <div className="topbar-title">SafeGuard</div>
            <div className="topbar-sub">Workplace Safety</div>
          </div>
        </div>
        <div className="topbar-right">
          <div className="user-pill">
            <div className="user-av">{ini(profile?.full_name)}</div>
            <span className="user-name">{profile?.full_name}</span>
          </div>
          <button className="logout-btn" onClick={signOut}>Sign out</button>
        </div>
      </div>

      <div className="app-body">
        {/* Desktop sidebar */}
        <nav className="desktop-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`desktop-nav-btn ${section === item.id ? 'active' : ''}`}
              onClick={() => setSection(item.id)}
            >
              <span className="desktop-nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 8 }}>
            <div style={{ fontSize: 12, color: '#8ab89e', marginBottom: 4 }}>Signed in as</div>
            <div style={{ fontSize: 13, color: '#e8f5ee', fontWeight: 600 }}>{profile?.full_name}</div>
            <div style={{ fontSize: 11, color: '#8ab89e' }}>{profile?.role}</div>
          </div>
        </nav>

        {/* Main content */}
        <main className="app-content">
          {renderSection()}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="bottom-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`bottom-nav-btn ${section === item.id ? 'active' : ''}`}
            onClick={() => setSection(item.id)}
          >
            <span className="bottom-nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
