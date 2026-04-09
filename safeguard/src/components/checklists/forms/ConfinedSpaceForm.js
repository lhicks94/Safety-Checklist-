// ConfinedSpaceForm.js
export default function ConfinedSpaceForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function nya(field, val, setter) {
    return (
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', margin: '4px 0 10px' }}>
        {['N/A', 'Yes', 'No'].map(opt => (
          <label key={opt} style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
            <input type="radio" name={field} checked={data[field] === opt} onChange={() => setter(field, opt)} /> {opt}
          </label>
        ))}
      </div>
    );
  }
  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Confined Space Entry Check List</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>JE Dunn Construction</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.date||''} onChange={e => set('date', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Jobsite</label><input className="form-input" value={data.jobsite||''} onChange={e => set('jobsite', e.target.value)} placeholder="Jobsite name" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Job supervisor</label><input className="form-input" value={data.supervisor||''} onChange={e => set('supervisor', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Equipment to be worked on</label><input className="form-input" value={data.equipment||''} onChange={e => set('equipment', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">Work to be performed</label><textarea className="form-textarea" value={data.workPerformed||''} onChange={e => set('workPerformed', e.target.value)} placeholder="Describe work…" /></div>
      <div className="section-header">Pre-Entry — Atmospheric Checks</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Time</label><input className="form-input" value={data.atmTime||''} onChange={e => set('atmTime', e.target.value)} placeholder="HH:MM" /></div>
        <div className="form-group"><label className="form-label">AM / PM</label>
          <select className="form-select" value={data.atmAmPm||'AM'} onChange={e => set('atmAmPm', e.target.value)}><option>AM</option><option>PM</option></select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Oxygen %</label><input className="form-input" value={data.oxygen||''} onChange={e => set('oxygen', e.target.value)} placeholder="%" /></div>
        <div className="form-group"><label className="form-label">Flammability % LFL</label><input className="form-input" value={data.flammability||''} onChange={e => set('flammability', e.target.value)} placeholder="%" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">H₂S PPM</label><input className="form-input" value={data.h2s||''} onChange={e => set('h2s', e.target.value)} placeholder="PPM" /></div>
        <div className="form-group"><label className="form-label">CO PPM</label><input className="form-input" value={data.co||''} onChange={e => set('co', e.target.value)} placeholder="PPM" /></div>
      </div>
      <div className="section-header">Source Isolation (NO Entry)</div>
      <div className="form-label">Pumps or lines blanked, disconnected or locked out</div>
      {nya('sourceIsolation', data.sourceIsolation, set)}
      <div className="section-header">Ventilation Modification</div>
      <div className="form-label">Mechanical</div>{nya('ventMech', data.ventMech, set)}
      <div className="form-label">Natural ventilation only</div>{nya('ventNatural', data.ventNatural, set)}
      <div className="section-header">Atmospheric Check After Isolation and Ventilation</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Oxygen % (must be 19.5–23.5%)</label><input className="form-input" value={data.postOxygen||''} onChange={e => set('postOxygen', e.target.value)} placeholder="%" /></div>
        <div className="form-group"><label className="form-label">Explosive % LFL (must be &lt;10%)</label><input className="form-input" value={data.postExplosive||''} onChange={e => set('postExplosive', e.target.value)} placeholder="%" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Toxic PPM H₂S (&lt;10 PPM)</label><input className="form-input" value={data.postToxic||''} onChange={e => set('postToxic', e.target.value)} placeholder="PPM" /></div>
        <div className="form-group"><label className="form-label">CO PPM (&lt;50 PPM)</label><input className="form-input" value={data.postCO||''} onChange={e => set('postCO', e.target.value)} placeholder="PPM" /></div>
      </div>
      <div className="section-header">Entry</div>
      <div className="form-label">1. Has toolbox talk been held with all entry and monitoring personnel?</div>
      <div className="yn-row" style={{ marginBottom: 14 }}>
        {['Yes', 'No'].map(opt => <label key={opt}><input type="radio" name="toolboxTalk" checked={data.toolboxTalk === opt} onChange={() => set('toolboxTalk', opt)} /> {opt}</label>)}
      </div>
      <div className="form-label" style={{ fontWeight: 600 }}>2. Equipment (N/A · Yes · No)</div>
      {[['eqGasMonitor','Direct reading gas monitor tester'],['eqHarness','Safety harness and lifelines for entry'],['eqHoisting','Hoisting equipment'],['eqComm','Communication equipment'],['eqPPE','Personal protective equipment'],['eqClothing','Protective clothing']].map(([field, label]) => (
        <div key={field}><div className="form-label" style={{ marginTop: 6 }}>{label}</div>{nya(field, data[field], set)}</div>
      ))}
      <div className="info-note">If in compliance and no adverse conditions expected, proceed with work. Otherwise do NOT authorize entry — contact Safety Department.</div>
      <div className="form-row" style={{ marginTop: 12 }}>
        <div className="form-group"><label className="form-label">Checklist prepared by</label><input className="form-input" value={data.preparedBy||''} onChange={e => set('preparedBy', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Approved by (Superintendent)</label><input className="form-input" value={data.approvedBy||''} onChange={e => set('approvedBy', e.target.value)} /></div>
      </div>
    </div>
  );
}
