import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

export default function Dashboard({ onNavigate }) {
  const { profile } = useAuth();
  const [stats, setStats] = useState({ open: 0, inProgress: 0, closed: 0, high: 0 });
  const [recentIssues, setRecentIssues] = useState([]);
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const [issuesRes, subsRes] = await Promise.all([
      supabase.from('safety_issues').select('*').order('created_at', { ascending: false }),
      supabase.from('checklist_submissions').select('*').order('created_at', { ascending: false }).limit(5),
    ]);

    const issues = issuesRes.data || [];
    setStats({
      open: issues.filter(i => i.status === 'Open').length,
      inProgress: issues.filter(i => i.status === 'In Progress').length,
      closed: issues.filter(i => i.status === 'Closed').length,
      high: issues.filter(i => i.severity === 'High' && i.status !== 'Closed').length,
    });
    setRecentIssues(issues.slice(0, 4));
    setRecentSubmissions(subsRes.data || []);
    setLoading(false);
  }

  function statusClass(s) {
    if (s === 'Open') return 'badge-open';
    if (s === 'In Progress') return 'badge-progress';
    return 'badge-closed';
  }

  if (loading) return <div style={{ padding: 32, textAlign: 'center', color: '#9ca3af' }}>Loading…</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-sub">Welcome back, {profile?.full_name}</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => onNavigate('issues')}>+ New Issue</button>
      </div>

      {/* Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Open Issues</div>
          <div className="metric-value" style={{ color: 'var(--color-bad)' }}>{stats.open}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">In Progress</div>
          <div className="metric-value" style={{ color: 'var(--color-warn)' }}>{stats.inProgress}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Closed</div>
          <div className="metric-value" style={{ color: 'var(--color-good)' }}>{stats.closed}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">High Priority</div>
          <div className="metric-value" style={{ color: 'var(--color-bad)' }}>{stats.high}</div>
        </div>
      </div>

      {/* Recent Issues */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Recent Issues</div>
          <button className="btn btn-sm" onClick={() => onNavigate('issues')}>View all</button>
        </div>
        {recentIssues.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">✅</div>
            <div className="empty-state-text">No issues yet</div>
          </div>
        ) : recentIssues.map(i => (
          <div key={i.id} className="issue-card" onClick={() => onNavigate('issues')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{i.title}</div>
                <div style={{ fontSize: 12, color: '#6b7280', marginTop: 3 }}>{i.location} · {i.created_at?.slice(0,10)}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0 }}>
                <span className={`badge ${statusClass(i.status)}`}>{i.status}</span>
                <span className={`badge badge-${i.severity?.toLowerCase()}`}>{i.severity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Checklist Submissions */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Recent Checklist Submissions</div>
          <button className="btn btn-sm" onClick={() => onNavigate('checklists')}>View all</button>
        </div>
        {recentSubmissions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <div className="empty-state-text">No submissions yet</div>
          </div>
        ) : recentSubmissions.map(s => (
          <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f3f4f6' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.title}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{s.submitter_name} · {s.created_at?.slice(0,10)}</div>
            </div>
            <span className={`badge ${s.status === 'submitted' ? 'badge-closed' : 'badge-medium'}`}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
