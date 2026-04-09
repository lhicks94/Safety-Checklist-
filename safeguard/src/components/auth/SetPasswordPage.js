import { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function SetPasswordPage({ onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!email || !password || !confirm) { setError('Please fill in all fields.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);

    // Check if user was invited (exists in profiles with invited status)
    const { data: profile } = await supabase
      .from('profiles').select('status').eq('email', email.toLowerCase()).single();

    if (!profile) {
      setError('This email has not been invited. Please contact your admin.');
      setLoading(false); return;
    }

    // Use Supabase magic link / password reset flow
    const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/set-password',
    });

    if (resetErr) {
      setError(resetErr.message);
    } else {
      setSuccess('Check your email! We sent you a link to set your password. Click it to activate your account.');
    }
    setLoading(false);
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">S</div>
          <div className="auth-logo-text">SafeGuard</div>
        </div>
        <h1 className="auth-title">Activate your account</h1>
        <p className="auth-sub">Enter your invited email address and we'll send you a link to set your password.</p>
        {error && <div className="auth-err">{error}</div>}
        {success && <div className="auth-ok">{success}</div>}
        {!success && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your invited email address</label>
              <input className="form-input" type="email" placeholder="your-invited@email.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">New password</label>
              <input className="form-input" type="password" placeholder="Min. 8 characters"
                value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm password</label>
              <input className="form-input" type="password" placeholder="Repeat your password"
                value={confirm} onChange={e => setConfirm(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Sending link…' : 'Send activation link'}
            </button>
          </form>
        )}
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button className="btn btn-sm" onClick={onBack}>← Back to sign in</button>
        </div>
      </div>
    </div>
  );
}
