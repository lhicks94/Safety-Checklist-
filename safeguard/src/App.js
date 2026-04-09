import { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import LoginPage from './components/auth/LoginPage';
import SetPasswordPage from './components/auth/SetPasswordPage';
import AppShell from './components/layout/AppShell';
import './index.css';

function AppRouter() {
  const { user, loading } = useAuth();
  const [screen, setScreen] = useState('login'); // 'login' | 'set-password'

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f5f7' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: '#4caf82', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#fff', margin: '0 auto 16px' }}>S</div>
          <div style={{ fontSize: 14, color: '#9ca3af' }}>Loading SafeGuard…</div>
        </div>
      </div>
    );
  }

  if (user) return <AppShell />;

  if (screen === 'set-password') return <SetPasswordPage onBack={() => setScreen('login')} />;

  return <LoginPage onShowSetPassword={() => setScreen('set-password')} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
