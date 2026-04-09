export default function FloorCoverForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setEmp(idx, f, v) {
    const emps = [...(data.employees || Array(5).fill(null).map(() => ({ name: '', sig: '', date: '' })))];
    emps[idx] = { ...emps[idx], [f]: v };
    onChange(p => ({ ...p, employees: emps }));
  }
  const employees = data.employees || Array(5).fill(null).map(() => ({ name: '', sig: '', date: '' }));

  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Floor Cover / Protection Removal Permit</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>Section 37: Floor Holes and Openings · Rev. 3/31/17</div>

      <div className="form-group">
        <label className="form-label">Check which applies</label>
        <div className="yn-row">
          {['Floor Cover Removal', 'Floor Cover Modification'].map(opt => (
            <label key={opt}>
              <input type="radio" name="coverType" checked={data.coverType === opt} onChange={() => set('coverType', opt)} /> {opt}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Describe specific location, floor level, size of opening and preventive measures</label>
        <textarea className="form-textarea" style={{ minHeight: 80 }} value={data.locationDesc||''} onChange={e => set('locationDesc', e.target.value)} placeholder="Describe location details…" />
      </div>

      <div className="form-row">
        <div className="form-group"><label className="form-label">Company performing work</label><input className="form-input" value={data.company||''} onChange={e => set('company', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Supervisor / foreman name</label><input className="form-input" value={data.supervisor||''} onChange={e => set('supervisor', e.target.value)} /></div>
      </div>

      <div className="form-row">
        <div className="form-group"><label className="form-label">Cell phone #</label><input className="form-input" value={data.cell||''} onChange={e => set('cell', e.target.value)} placeholder="Phone number" /></div>
        <div className="form-group"><label className="form-label">Start date</label><input className="form-input" type="date" value={data.startDate||''} onChange={e => set('startDate', e.target.value)} /></div>
      </div>

      <div className="form-row">
        <div className="form-group"><label className="form-label">Finish date</label><input className="form-input" type="date" value={data.finishDate||''} onChange={e => set('finishDate', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Time work started</label><input className="form-input" value={data.timeStarted||''} onChange={e => set('timeStarted', e.target.value)} placeholder="HH:MM AM/PM" /></div>
      </div>

      <div className="form-group">
        <label className="form-label">Time work completed</label>
        <input className="form-input" value={data.timeCompleted||''} onChange={e => set('timeCompleted', e.target.value)} placeholder="HH:MM AM/PM" />
      </div>

      <div className="warn-note">
        Alternate fall protection must be implemented during removal. The potential fall hazard must not be left unattended.
        Guardrails shall be put in place, or the floor cover properly reinstalled before leaving the area.
      </div>

      <div className="form-group" style={{ marginTop: 14 }}>
        <label className="form-label">Describe the fall protection that will be utilized while removing the cover/protection</label>
        <textarea className="form-textarea" style={{ minHeight: 80 }} value={data.fallProtectionDesc||''} onChange={e => set('fallProtectionDesc', e.target.value)} placeholder="Describe fall protection measures…" />
      </div>

      <div className="form-group">
        <label className="form-label">Define how the area will be guarded or protected to prevent employees from getting close to the hazard</label>
        <textarea className="form-textarea" style={{ minHeight: 80 }} value={data.guardingDesc||''} onChange={e => set('guardingDesc', e.target.value)} placeholder="Describe guarding measures…" />
      </div>

      <div className="info-note">Job Safety Analysis (JSA) is required before beginning this activity. The JSA and permit must be shared with all supervisors and workers who may be affected.</div>

      <div className="section-header">Superintendent's Approval</div>
      <div className="form-group">
        <label className="form-label">Superintendent name (or competent JE Dunn designee)</label>
        <input className="form-input" value={data.supApproval||''} onChange={e => set('supApproval', e.target.value)} />
      </div>
      <div className="form-row-3">
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.apprDate||''} onChange={e => set('apprDate', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Time issued</label><input className="form-input" value={data.timeIssued||''} onChange={e => set('timeIssued', e.target.value)} placeholder="HH:MM AM/PM" /></div>
        <div className="form-group"><label className="form-label">Time returned</label><input className="form-input" value={data.timeReturned||''} onChange={e => set('timeReturned', e.target.value)} placeholder="HH:MM AM/PM" /></div>
      </div>

      <div className="section-header">Employee Sign-off</div>
      <div className="emp-hdr"><span>Employee name (print)</span><span>Signature</span><span>Date</span></div>
      {employees.map((emp, idx) => (
        <div key={idx} className="emp-row">
          <input className="form-input" style={{ fontSize: 13 }} value={emp.name||''} onChange={e => setEmp(idx, 'name', e.target.value)} placeholder="Full name" />
          <input className="form-input" style={{ fontSize: 13, fontStyle: 'italic' }} value={emp.sig||''} onChange={e => setEmp(idx, 'sig', e.target.value)} placeholder="Initials" />
          <input className="form-input" type="date" style={{ fontSize: 12 }} value={emp.date||''} onChange={e => setEmp(idx, 'date', e.target.value)} />
        </div>
      ))}
      <button className="btn btn-sm" style={{ marginTop: 10 }} type="button"
        onClick={() => onChange(p => ({ ...p, employees: [...employees, { name: '', sig: '', date: '' }] }))}>
        + Add employee
      </button>

      <div className="warn-note" style={{ marginTop: 14 }}>
        This permit is a project record and must be returned to the JE Dunn Superintendent once the area is returned to a safe state.
      </div>
    </div>
  );
}
