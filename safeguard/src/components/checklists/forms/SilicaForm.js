export default function SilicaForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setCb(group, key, v) { onChange(p => ({ ...p, [group]: { ...(p[group]||{}), [key]: v } })); }
  function cbItem(group, key, label) {
    return (
      <label key={key} style={{ fontSize: 13, display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', marginBottom: 8, lineHeight: 1.5 }}>
        <input type="checkbox" checked={!!(data[group]||{})[key]} onChange={e => setCb(group, key, e.target.checked)} style={{ marginTop: 2, accentColor: 'var(--nav-accent)', flexShrink: 0 }} />
        {label}
      </label>
    );
  }
  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Silica Exposure Control Plan</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>Section 14: Employee Health Hazards and Prevention · Rev. 3/31/2017</div>
      <div className="form-group">
        <label className="form-label">Date plan established and implemented</label>
        <input className="form-input" type="date" value={data.datePlan||''} onChange={e => set('datePlan', e.target.value)} />
      </div>
      <div className="section-header">1. Tasks That May Involve Exposure to Silica Dust</div>
      <div className="cb-grid">
        {[['sandBlasting','Sand blasting'],['tuckPointing','Tuck pointing'],['masonryCutting','Masonry cutting'],['surfaceGrinding','Surface grinding'],['concreteMixing','Concrete mixing'],['walkBehindSaw','Walk-behind saw'],['sweeping','Sweeping'],['chippingJack','Chipping / jackhammering'],['mortarMixing','Mortar mixing'],['abrasiveDrilling','Abrasive drilling'],['demolition','Demolition'],['blasting','Blasting'],['sawing','Sawing'],['rockStoneCutting','Rock / stone cutting'],['tunneling','Tunneling'],['earthMoving','Earth moving (backhoe)']].map(([key, label]) => (
          <label key={key} style={{ fontSize: 13, display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', lineHeight: 1.5 }}>
            <input type="checkbox" checked={!!(data.tasks||{})[key]} onChange={e => setCb('tasks', key, e.target.checked)} style={{ marginTop: 2, accentColor: 'var(--nav-accent)', flexShrink: 0 }} />
            {label}
          </label>
        ))}
      </div>
      <div className="form-row" style={{ marginTop: 10 }}>
        <div className="form-group"><label className="form-label">Other task</label><input className="form-input" value={data.taskOther1||''} onChange={e => set('taskOther1', e.target.value)} placeholder="Other task" /></div>
        <div className="form-group"><label className="form-label">Other task</label><input className="form-input" value={data.taskOther2||''} onChange={e => set('taskOther2', e.target.value)} placeholder="Other task" /></div>
      </div>
      <div className="section-header">2. Engineering Controls, Work Practices, and Respiratory Protection</div>
      <div className="form-group">
        <textarea className="form-textarea" style={{ minHeight: 100 }} value={data.engineeringControls||''} onChange={e => set('engineeringControls', e.target.value)} placeholder="Describe all engineering controls, work practices, and respiratory protection that will be used to limit employee exposure to silica dust for each task (refer to Table 1)…" />
      </div>
      <div className="section-header">3. Cleaning and Housekeeping Measures</div>
      {cbItem('housekeeping','wetSweeping','Wet sweeping will be used')}
      {cbItem('housekeeping','hepaVacuum','HEPA-filter vacuum system will be used')}
      {cbItem('housekeeping','sweepingCompound','Sweeping compound will be used to limit exposure of airborne crystalline silica dust')}
      <div className="form-group" style={{ marginTop: 8 }}>
        <label className="form-label">Additional housekeeping description</label>
        <textarea className="form-textarea" value={data.housekeepingDesc||''} onChange={e => set('housekeepingDesc', e.target.value)} placeholder="Describe additional measures and respirator use requirements…" />
      </div>
      <div className="info-note">Dry sweeping, dry brushing, and use of compressed air are NOT allowed unless part of a ventilation system that captures dust.</div>
      <div className="section-header">4. Procedures to Restrict Employee Access</div>
      {cbItem('access','postSigns','Post signs at entrances: DANGER – RESPIRABLE CRYSTALLINE SILICA. MAY CAUSE CANCER. WEAR RESPIRATORY PROTECTION IN THIS AREA. AUTHORIZED PERSONNEL ONLY.')}
      {cbItem('access','erectBarricading','Erect barricading to restrict access')}
      {cbItem('access','briefEmployees','Brief/tell employees on site when scheduling high-exposure tasks and intention for mitigating exposure to respirable crystalline silica')}
      <div className="form-group" style={{ marginTop: 8 }}>
        <label className="form-label">Employee control method</label>
        <textarea className="form-textarea" value={data.employeeControl||''} onChange={e => set('employeeControl', e.target.value)} placeholder="Describe employee control…" />
      </div>
      <div className="section-header">5. Competent Person Responsible for Implementing This Plan</div>
      <div className="form-group">
        <textarea className="form-textarea" value={data.competentPerson||''} onChange={e => set('competentPerson', e.target.value)} placeholder="Name and phone number of competent person…" />
      </div>
    </div>
  );
}
