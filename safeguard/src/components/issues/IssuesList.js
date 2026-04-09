import { useEffect, useState, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

function ini(n) { return n ? n.split(' ').map(x => x[0]).join('').toUpperCase().slice(0,2) : '?'; }

export default function IssuesList() {
  const { profile } = useAuth();
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => { fetchIssues(); fetchUsers(); }, []);

  async function fetchIssues() {
    const { data } = await supabase.from('safety_issues').select('*').order('created_at', { ascending: false });
    setIssues(data || []);
    setLoading(false);
  }

  async function fetchUsers() {
    const { data } = await supabase.from('profiles').select('id, full_name').eq('status', 'active');
    setUsers(data || []);
  }

  const filtered = filter === 'all' ? issues : issues.filter(i => i.status === filter);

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
          <div className="page-title">Safety Issues</div>
          <div className="page-sub">Track, assign, and resolve safety problems</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>+ New Issue</button>
      </div>

      <div className="filter-row">
        <span className="text-sm text-muted">Filter:</span>
        {['all','Open','In Progress','Closed'].map(f => (
          <span key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f}
          </span>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">✅</div>
          <div className="empty-state-text">No issues found</div>
          <div className="empty-state-sub">Tap "+ New Issue" to report one</div>
        </div>
      ) : filtered.map(issue => (
        <div key={issue.id} className="issue-card" onClick={() => setSelectedIssue(issue)}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{issue.title}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginTop: 3 }}>{issue.location} · {issue.created_at?.slice(0,10)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <div className="assignee-circle">{ini(issue.assignee_name)}</div>
                <span className="text-sm text-muted">{issue.assignee_name || 'Unassigned'}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
              <span className={`badge ${statusClass(issue.status)}`}>{issue.status}</span>
              <span className={`badge badge-${issue.severity?.toLowerCase()}`}>{issue.severity}</span>
            </div>
          </div>
        </div>
      ))}

      {showNew && <NewIssueModal users={users} profile={profile} onClose={() => setShowNew(false)} onSaved={() => { setShowNew(false); fetchIssues(); }} />}
      {selectedIssue && <IssueDetailModal issue={selectedIssue} users={users} profile={profile} onClose={() => setSelectedIssue(null)} onSaved={() => { setSelectedIssue(null); fetchIssues(); }} />}
    </div>
  );
}

function NewIssueModal({ users, profile, onClose, onSaved }) {
  const [form, setForm] = useState({ title: '', description: '', location: '', severity: 'Medium', assignee_id: '', photos: [] });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();
  const [previews, setPreviews] = useState([]);

  function set(f, v) { setForm(p => ({ ...p, [f]: v })); }

  async function handlePhotos(e) {
    const files = Array.from(e.target.files);
    const urls = [];
    for (const file of files) {
      const ext = file.name.split('.').pop();
      const path = `${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      const { data } = await supabase.storage.from('issue-photos').upload(path, file);
      if (data) {
        const { data: { publicUrl } } = supabase.storage.from('issue-photos').getPublicUrl(path);
        urls.push(publicUrl);
      }
    }
    setForm(p => ({ ...p, photos: [...p.photos, ...urls] }));
    setPreviews(p => [...p, ...urls]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.location) { setError('Title and location are required.'); return; }
    setSaving(true);
    const assignee = users.find(u => u.id === form.assignee_id);
    const { error: err } = await supabase.from('safety_issues').insert({
      title: form.title,
      description: form.description,
      location: form.location,
      severity: form.severity,
      status: 'Open',
      assignee_id: form.assignee_id || null,
      assignee_name: assignee?.full_name || null,
      reported_by: profile.id,
      photos: form.photos,
    });
    if (err) { setError(err.message); setSaving(false); return; }
    onSaved();
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-handle" />
        <div className="modal-title">Report New Safety Issue</div>
        {error && <div className="auth-err">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Issue title *</label>
            <input className="form-input" placeholder="Brief description of the issue" value={form.title} onChange={e => set('title', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Full description</label>
            <textarea className="form-textarea" placeholder="Provide details about the safety issue…" value={form.description} onChange={e => set('description', e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input className="form-input" placeholder="e.g. Warehouse, Floor 2" value={form.location} onChange={e => set('location', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select className="form-select" value={form.severity} onChange={e => set('severity', e.target.value)}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Assign to</label>
            <select className="form-select" value={form.assignee_id} onChange={e => set('assignee_id', e.target.value)}>
              <option value="">Unassigned</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Photos</label>
            <div className="photo-area" onClick={() => fileRef.current?.click()}>
              📷 Tap to take or upload a photo
              <input ref={fileRef} type="file" accept="image/*" multiple capture="environment" style={{ display: 'none' }} onChange={handlePhotos} />
            </div>
            {previews.length > 0 && (
              <div className="photo-grid">
                {previews.map((url, i) => <img key={i} src={url} alt="" className="photo-thumb" />)}
              </div>
            )}
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Submit Issue'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function IssueDetailModal({ issue, users, profile, onClose, onSaved }) {
  const [status, setStatus] = useState(issue.status);
  const [assigneeId, setAssigneeId] = useState(issue.assignee_id || '');
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('issue_comments').select('*').eq('issue_id', issue.id).order('created_at')
      .then(({ data }) => setComments(data || []));
  }, [issue.id]);

  async function saveChanges() {
    setSaving(true);
    const assignee = users.find(u => u.id === assigneeId);
    await supabase.from('safety_issues').update({ status, assignee_id: assigneeId || null, assignee_name: assignee?.full_name || null }).eq('id', issue.id);
    setSaving(false);
    onSaved();
  }

  async function addComment() {
    if (!comment.trim()) return;
    await supabase.from('issue_comments').insert({ issue_id: issue.id, author_id: profile.id, author_name: profile.full_name, content: comment.trim() });
    setComment('');
    const { data } = await supabase.from('issue_comments').select('*').eq('issue_id', issue.id).order('created_at');
    setComments(data || []);
  }

  function statusClass(s) {
    if (s === 'Open') return 'badge-open';
    if (s === 'In Progress') return 'badge-progress';
    return 'badge-closed';
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-handle" />
        <div className="modal-title">{issue.title}</div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
          <span className={`badge ${statusClass(issue.status)}`}>{issue.status}</span>
          <span className={`badge badge-${issue.severity?.toLowerCase()}`}>{issue.severity}</span>
        </div>
        {issue.description && (
          <div className="form-group">
            <div className="form-label">Description</div>
            <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.6 }}>{issue.description}</div>
          </div>
        )}
        <div className="form-row">
          <div className="form-group">
            <div className="form-label">Location</div>
            <div style={{ fontSize: 14 }}>{issue.location}</div>
          </div>
          <div className="form-group">
            <div className="form-label">Reported</div>
            <div style={{ fontSize: 14 }}>{issue.created_at?.slice(0,10)}</div>
          </div>
        </div>
        {issue.photos?.length > 0 && (
          <div className="form-group">
            <div className="form-label">Photos</div>
            <div className="photo-grid">
              {issue.photos.map((url, i) => <img key={i} src={url} alt="" className="photo-thumb" onClick={() => window.open(url)} style={{ cursor: 'pointer' }} />)}
            </div>
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Assigned to</label>
          <select className="form-select" value={assigneeId} onChange={e => setAssigneeId(e.target.value)}>
            <option value="">Unassigned</option>
            {users.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
            <option>Open</option><option>In Progress</option><option>Closed</option>
          </select>
        </div>
        <div className="form-group">
          <div className="form-label">Comments</div>
          {comments.map(c => (
            <div key={c.id} className="card" style={{ marginBottom: 6, padding: '10px 14px' }}>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 3 }}>{c.author_name} · {c.created_at?.slice(0,10)}</div>
              <div style={{ fontSize: 14 }}>{c.content}</div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input className="form-input" placeholder="Add a comment…" style={{ flex: 1 }} value={comment} onChange={e => setComment(e.target.value)} onKeyDown={e => e.key === 'Enter' && addComment()} />
            <button className="btn btn-primary" onClick={addComment}>Add</button>
          </div>
        </div>
        <div className="modal-actions">
          {status !== 'Closed' && <button className="btn btn-success" onClick={() => { setStatus('Closed'); }}>Mark Closed</button>}
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={saveChanges} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
        </div>
      </div>
    </div>
  );
}
