import { useState } from 'react';

const EQ_TYPES = ['76-Skid Loaders', '74-Forklifts', '70-Mini Excavators', '73-Reach Forklifts', '70-Backhoe'];
const EQ_CATS = {
  'Lubrication / Engine': ['Check all Fluid Levels', 'Check all Grease Points', 'Belts', 'Radiator Hoses'],
  'Safety Devices': ['Back-Up Alarm / Horn', 'Beacon Light', 'Decals, Triangle', 'Operator Access, Steps', 'Guards / Covers', 'Fire Extinguisher', "Operator's Manual", 'Seatbelt'],
  'Electrical': ['Switches', 'Connections', 'Cables', 'Interlocks'],
  'Brakes': ['Park Brake', 'Operating Brakes'],
  'Hydraulic System': ['Lines', 'Connections / Couplers', 'Limit Switches'],
  'Boom / Carriage / Mast': ['Wear Pads', 'Rollers', 'Couplers', 'Chains', 'Wire Rope / Hooks'],
  'Tires / Tracks': ['Tires / Tracks'],
  'Forks / Fork Bar': ['Forks / Fork Bar'],
};
const ALL_ITEMS = Object.values(EQ_CATS).flat();

export default function LargeEquipmentForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setCheck(item, v) { onChange(p => ({ ...p, checks: { ...(p.checks||{}), [item]: v } })); }

  const checks = data.checks || {};
  const done = ALL_ITEMS.filter(i => checks[i]).length;
  const deficient = ALL_ITEMS.filter(i => checks[i] === 'deficient').length;
  const pct = Math.round(done / ALL_ITEMS.length * 100);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Large Equipment Inspection</div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>Section 17: Forklifts and Powered Industrial Trucks · Rev. 3/31/17</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {deficient > 0 && <span className="badge badge-high">{deficient} deficient</span>}
          <span style={{ fontSize: 12, color: '#6b7280' }}>{done}/{ALL_ITEMS.length} checked</span>
        </div>
      </div>
      <div className="progress-bar" style={{ marginBottom: 20 }}>
        <div className="progress-fill" style={{ width: pct + '%', background: deficient > 0 ? 'var(--color-bad)' : 'var(--nav-accent)' }} />
      </div>

      <div className="section-header">General Information</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Project</label><input className="form-input" value={data.project||''} onChange={e => set('project', e.target.value)} placeholder="Project name" /></div>
        <div className="form-group"><label className="form-label">Job number</label><input className="form-input" value={data.jobNumber||''} onChange={e => set('jobNumber', e.target.value)} placeholder="Job #" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Today's date</label><input className="form-input" type="date" value={data.date||''} onChange={e => set('date', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Equipment number</label><input className="form-input" value={data.equipmentNumber||''} onChange={e => set('equipmentNumber', e.target.value)} placeholder="Equip #" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Hours (meter reading)</label><input className="form-input" value={data.hours||''} onChange={e => set('hours', e.target.value)} placeholder="e.g. 1234" /></div>
        <div className="form-group"><label className="form-label">Inspected by</label><input className="form-input" value={data.inspectedBy||''} onChange={e => set('inspectedBy', e.target.value)} placeholder="Inspector name" /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Inspection date — from</label><input className="form-input" type="date" value={data.fromDate||''} onChange={e => set('fromDate', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Inspection date — to</label><input className="form-input" type="date" value={data.toDate||''} onChange={e => set('toDate', e.target.value)} /></div>
      </div>

      <div className="section-header">Equipment Type (select one)</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
        {EQ_TYPES.map(t => (
          <button key={t} className={`eq-type-btn ${data.eqType === t ? 'selected' : ''}`} onClick={() => set('eqType', t)} type="button">{t}</button>
        ))}
      </div>

      <div className="section-header">Daily Inspection Items</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingBottom: 6, borderBottom: '1px solid #f3f4f6', marginBottom: 4 }}>
        <div style={{ display: 'flex', gap: 36, fontSize: 12, fontWeight: 600, color: '#9ca3af', paddingRight: 2 }}>
          <span>OK</span><span>Deficient</span>
        </div>
      </div>

      {Object.entries(EQ_CATS).map(([cat, items]) => (
        <div key={cat}>
          <div className="eq-cat-header">{cat}</div>
          {items.map(item => {
            const key = item.replace(/[^a-zA-Z0-9]/g, '_');
            return (
              <div key={item} className="eq-item">
                <div className="eq-item-label">{item}</div>
                <div className="eq-radio-group">
                  <div className="eq-rb">
                    <input type="radio" name={`le_${key}`} id={`ok_${key}`} checked={checks[item] === 'ok'} onChange={() => setCheck(item, 'ok')} />
                    <label htmlFor={`ok_${key}`} className="ok-lbl">OK</label>
                  </div>
                  <div className="eq-rb">
                    <input type="radio" name={`le_${key}`} id={`def_${key}`} checked={checks[item] === 'deficient'} onChange={() => setCheck(item, 'deficient')} />
                    <label htmlFor={`def_${key}`} className="def-lbl">Deficient</label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div className="info-note" style={{ marginTop: 10 }}>ALL items must be marked either OK or Deficient before submitting.</div>

      <div className="section-header">Deficient Comments</div>
      <div className="form-group">
        <textarea className="form-textarea" style={{ minHeight: 90 }} value={data.deficientComments||''} onChange={e => set('deficientComments', e.target.value)} placeholder="Describe any deficiencies found…" />
      </div>

      <div className="section-header">Superintendent Verification</div>
      <div className="form-group">
        <label className="form-label">Verified by superintendent (print name)</label>
        <input className="form-input" value={data.superintendent||''} onChange={e => set('superintendent', e.target.value)} placeholder="Superintendent name" />
      </div>

      {deficient > 0 && (
        <div className="warn-note">⚠ {deficient} deficient item{deficient > 1 ? 's' : ''} noted — equipment should be taken out of service until resolved.</div>
      )}
    </div>
  );
}
