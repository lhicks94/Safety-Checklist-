export default function OverheadProtectionForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setEmp(idx, f, v) { const emps = [...(data.employees || Array(8).fill(null).map(() => ({ name: '', sig: '', date: '' })))]; emps[idx] = { ...emps[idx], [f]: v }; onChange(p => ({ ...p, employees: emps })); }
  const employees = data.employees || Array(8).fill(null).map(() => ({ name: '', sig: '', date: '' }));
  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Overhead Protection Entry Permit</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>JE Dunn Construction</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Project name</label><input className="form-input" value={data.projectName||''} onChange={e => set('projectName', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Project number</label><input className="form-input" value={data.projectNumber||''} onChange={e => set('projectNumber', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Supervisor's name</label><input className="form-input" value={data.supervisorName||''} onChange={e => set('supervisorName', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Company name</label><input className="form-input" value={data.companyName||''} onChange={e => set('companyName', e.target.value)} /></div>
      </div>
      <div className="form-row-3">
        <div className="form-group"><label className="form-label">Date of entry</label><input className="form-input" type="date" value={data.dateEntry||''} onChange={e => set('dateEntry', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Time of entry</label><input className="form-input" type="time" value={data.timeEntry||''} onChange={e => set('timeEntry', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Time of completion</label><input className="form-input" type="time" value={data.timeCompletion||''} onChange={e => set('timeCompletion', e.target.value)} /></div>
      </div>
      <div className="section-header">General Information</div>
      {[['locationEntry','1. Location of entry'],['reasonEntry','2. Reason for performing entry'],['workDescription','3. Description of work to be completed'],['preventWork','4. Description of what has been done to prevent work from occurring above your work location'],['safeZone','5. Description of how a designated safe work zone will be established inside the fall zone perimeter']].map(([field, label]) => (
        <div key={field} className="form-group"><label className="form-label">{label}</label><textarea className="form-textarea" value={data[field]||''} onChange={e => set(field, e.target.value)} placeholder="Describe…" /></div>
      ))}
      <div className="section-header">Employee Info — All Employees Must Complete Below</div>
      <div className="emp-hdr"><span>Employee name (print)</span><span>Signature / initials</span><span>Date</span></div>
      {employees.map((emp, idx) => (
        <div key={idx} className="emp-row">
          <input className="form-input" style={{ fontSize: 13 }} value={emp.name||''} onChange={e => setEmp(idx, 'name', e.target.value)} placeholder="Full name" />
          <input className="form-input" style={{ fontSize: 13, fontStyle: 'italic' }} value={emp.sig||''} onChange={e => setEmp(idx, 'sig', e.target.value)} placeholder="Initials" />
          <input className="form-input" type="date" style={{ fontSize: 12 }} value={emp.date||''} onChange={e => setEmp(idx, 'date', e.target.value)} />
        </div>
      ))}
      <button className="btn btn-sm" style={{ marginTop: 10 }} type="button" onClick={() => onChange(p => ({ ...p, employees: [...(p.employees || employees), { name: '', sig: '', date: '' }] }))}>+ Add employee row</button>
      <div className="warn-note" style={{ marginTop: 14 }}>** This permit is a project record and must be returned to the JE Dunn Superintendent once the area is returned to a safe state. **</div>
      <div className="sup-box">
        <div className="sup-box-label">JE Dunn Superintendent's Approval</div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Name (print)</label><input className="form-input" value={data.supName||''} onChange={e => set('supName', e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.supDate||''} onChange={e => set('supDate', e.target.value)} /></div>
        </div>
      </div>
    </div>
  );
}
