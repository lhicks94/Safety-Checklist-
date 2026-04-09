// MewpForm.js
const MEWP_ITEMS = [
  { key: 'emergencyStop',      label: 'Emergency stop and brakes' },
  { key: 'auxiliaryControls',  label: 'Auxiliary operation controls' },
  { key: 'basketControls',     label: 'Basket operation controls' },
  { key: 'horn',               label: 'Horn' },
  { key: 'controlLabels',      label: 'Control labels legible' },
  { key: 'footControls',       label: 'Foot controls (if applicable)' },
  { key: 'operatorsManual',    label: "Operator's manual" },
  { key: 'hydraulicHoses',     label: 'Hydraulic hoses' },
  { key: 'extensionChains',    label: 'Extension chains / pivot pins' },
  { key: 'cylinderPinLocks',   label: 'Cylinders and pin locks' },
  { key: 'articulatedJoints',  label: 'Articulated joints' },
  { key: 'gate',               label: 'Gate' },
  { key: 'securityChain',      label: 'Security chain or bar' },
  { key: 'guardrails',         label: 'Guardrails and anchorage points' },
  { key: 'fireExtinguisher',   label: 'Fire extinguisher' },
  { key: 'hosesAndBelts',      label: 'Hoses and belts' },
  { key: 'electricalComponents',label: 'Electrical components' },
  { key: 'fuel',               label: 'Fuel' },
  { key: 'hydraulicOil',       label: 'Hydraulic oil' },
  { key: 'engineOil',          label: 'Engine oil' },
  { key: 'turret',             label: 'Turret' },
  { key: 'warningLabels',      label: 'Warning labels' },
  { key: 'tires',              label: 'Tires, wheels, lug nuts' },
  { key: 'backupAlarm',        label: 'Back-up alarm' },
  { key: 'stabilizers',        label: 'Stabilizers / pothole protection' },
  { key: 'groundHazards',      label: 'Ground or floor hazards covered or removed from travel path' },
];

export function MewpForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setItem(key, v) { onChange(p => ({ ...p, items: { ...(p.items||{}), [key]: v } })); }
  const items = data.items || {};
  const done = MEWP_ITEMS.filter(m => items[m.key]).length;
  const deficient = MEWP_ITEMS.filter(m => items[m.key] === 'deficient').length;
  const pct = Math.round(done / MEWP_ITEMS.length * 100);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Mobile Elevated Work Platform (MEWP)</div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>Pre-use inspection checklist</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {deficient > 0 && <span className="badge badge-high">{deficient} deficient</span>}
          <span style={{ fontSize: 12, color: '#6b7280' }}>{done}/{MEWP_ITEMS.length} checked</span>
        </div>
      </div>
      <div className="progress-bar" style={{ marginBottom: 20 }}>
        <div className="progress-fill" style={{ width: pct + '%', background: deficient > 0 ? 'var(--color-bad)' : 'var(--nav-accent)' }} />
      </div>
      <div className="section-header">General Information</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Project</label><input className="form-input" value={data.project||''} onChange={e => set('project', e.target.value)} placeholder="Project name" /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.date||''} onChange={e => set('date', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Inspected by</label><input className="form-input" value={data.inspectedBy||''} onChange={e => set('inspectedBy', e.target.value)} placeholder="Inspector name" /></div>
        <div className="form-group"><label className="form-label">MEWP type</label><input className="form-input" value={data.mewpType||''} onChange={e => set('mewpType', e.target.value)} placeholder="e.g. Scissor lift, Boom lift" /></div>
      </div>
      <div className="section-header">Inspection Items</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingBottom: 6, borderBottom: '1px solid #f3f4f6', marginBottom: 4 }}>
        <div style={{ display: 'flex', gap: 36, fontSize: 12, fontWeight: 600, color: '#9ca3af', paddingRight: 2 }}><span>OK</span><span>Deficient</span></div>
      </div>
      {MEWP_ITEMS.map(item => (
        <div key={item.key} className="eq-item">
          <div className="eq-item-label">{item.label}</div>
          <div className="eq-radio-group">
            <div className="eq-rb">
              <input type="radio" name={`mewp_${item.key}`} id={`mewp_ok_${item.key}`} checked={items[item.key] === 'ok'} onChange={() => setItem(item.key, 'ok')} />
              <label htmlFor={`mewp_ok_${item.key}`} className="ok-lbl">OK</label>
            </div>
            <div className="eq-rb">
              <input type="radio" name={`mewp_${item.key}`} id={`mewp_def_${item.key}`} checked={items[item.key] === 'deficient'} onChange={() => setItem(item.key, 'deficient')} />
              <label htmlFor={`mewp_def_${item.key}`} className="def-lbl">Deficient</label>
            </div>
          </div>
        </div>
      ))}
      <div className="section-header">Comments</div>
      <div className="form-group">
        <textarea className="form-textarea" style={{ minHeight: 80 }} value={data.comments||''} onChange={e => set('comments', e.target.value)} placeholder="Note any defects or follow-up actions…" />
      </div>
      {deficient > 0 && <div className="warn-note">⚠ {deficient} deficient item{deficient > 1 ? 's' : ''} — equipment should be taken out of service until resolved.</div>}
    </div>
  );
}

export default MewpForm;
