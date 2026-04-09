export default function HotWorkForm({ data, onChange }) {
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
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Hot Work Permit</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 8 }}>Section 33: Compressed Air, Gas Cylinders, Welding and Cutting</div>
      <div className="info-note">Required for any operations involving flames, sparks, or heat. <strong>If required precautions cannot be met, Hot Work is NOT permitted.</strong></div>
      <div className="form-row" style={{ marginTop: 14 }}>
        <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={data.company||''} onChange={e => set('company', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.date||''} onChange={e => set('date', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">Location of work</label><input className="form-input" value={data.location||''} onChange={e => set('location', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Nature of job</label><textarea className="form-textarea" value={data.natureOfJob||''} onChange={e => set('natureOfJob', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Name of person doing the work</label><input className="form-input" value={data.workerName||''} onChange={e => set('workerName', e.target.value)} /></div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Supervisor name (print)</label><input className="form-input" value={data.supName||''} onChange={e => set('supName', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Contact number</label><input className="form-input" value={data.contact||''} onChange={e => set('contact', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Permit starts — date</label><input className="form-input" type="date" value={data.permitStartDate||''} onChange={e => set('permitStartDate', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Permit starts — time</label><input className="form-input" type="time" value={data.permitStartTime||''} onChange={e => set('permitStartTime', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Permit expires — date</label><input className="form-input" type="date" value={data.permitExpDate||''} onChange={e => set('permitExpDate', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Permit expires — time</label><input className="form-input" type="time" value={data.permitExpTime||''} onChange={e => set('permitExpTime', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">JE Dunn supervisor name</label><input className="form-input" value={data.jeDunnSup||''} onChange={e => set('jeDunnSup', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Comments</label><textarea className="form-textarea" value={data.comments||''} onChange={e => set('comments', e.target.value)} /></div>
      <div className="form-group">
        <label className="form-label">Sprinklers, hose streams, and extinguishers are in service/operable</label>
        <div className="yn-row">{['Yes','No'].map(opt => <label key={opt}><input type="radio" name="sprinklersOp" checked={data.sprinklersOp === opt} onChange={() => set('sprinklersOp', opt)} /> {opt}</label>)}</div>
      </div>
      <div className="form-group">
        <label className="form-label">Hot work equipment in good repair</label>
        <div className="yn-row">{['Yes','No'].map(opt => <label key={opt}><input type="radio" name="equipGoodRepair" checked={data.equipGoodRepair === opt} onChange={() => set('equipGoodRepair', opt)} /> {opt}</label>)}</div>
      </div>
      <div className="section-header">Requirements Within 35 Feet of Hot Work</div>
      {cbItem('req35','flamLiquids','Flammable liquids, dust, lint and oil deposits removed')}
      {cbItem('req35','explosive','Explosive atmosphere in area eliminated')}
      {cbItem('req35','floorsSweep','Floors swept clean. Combustible floors wet down or covered with fire-resistant sheets')}
      {cbItem('req35','combustibles','Other combustibles removed or protected with fire-resistant tarpaulins, screens or shields')}
      {cbItem('req35','wallPenetrations','All wall and floor penetrations covered')}
      {cbItem('req35','tarpaulins','Fire-resistant tarpaulins suspended beneath elevated hot work')}
      <div className="section-header">Work in Walls / Ceilings / Enclosed Equipment</div>
      {cbItem('wallWork','noncombustible','Construction is noncombustible and without combustible covering or insulation')}
      {cbItem('wallWork','combustiblesOtherSide','Combustibles on other side of walls moved away')}
      {cbItem('wallWork','noDanger','No danger exists by conduction of heat into another room or area')}
      {cbItem('wallWork','enclosedClean','Enclosed equipment clean of all combustibles')}
      {cbItem('wallWork','containersPurged','Containers purged of flammable liquids and vapors')}
      <div className="section-header">Fire Watch / Hot Work Area Monitoring</div>
      {cbItem('fireWatch','during1hr','Fire watch provided during and continuously for 1 hour after work, including during breaks')}
      {cbItem('fireWatch','extinguishers','Fire watch supplied with suitable extinguishers')}
      {cbItem('fireWatch','trained','Fire watch trained in use of equipment and emergency response')}
      {cbItem('fireWatch','adjoining','Fire watch provided for adjoining areas, above and below hot work floor')}
      {cbItem('fireWatch','reduced30','Watch time reduced to 30 minutes due to absence of fire hazards')}
      <div className="section-header">Other Precautions Taken</div>
      {cbItem('other','occupiedBuildings','Security and building maintenance notified of hot work activities')}
      {cbItem('other','confinedSpace','Confined space entry permit required. Area protected with smoke or heat detection')}
      {cbItem('other','smokeEaters','Smoke-eaters or ventilation introduced to remove smoke/fumes from building')}
      {cbItem('other','lockoutTagout','Lockout/Tagout required')}
      <div className="form-group" style={{ marginTop: 16 }}><label className="form-label">Permit closed by</label><input className="form-input" value={data.closedBy||''} onChange={e => set('closedBy', e.target.value)} /></div>
    </div>
  );
}
