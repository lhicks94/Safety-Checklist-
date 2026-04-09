// Simple form stub - same field pattern for remaining forms
// Each exports a default functional component

export default function ExcavationForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function yn(field, label) {
    return (
      <div className="form-group">
        <label className="form-label">{label}</label>
        <div className="yn-row">
          {['Yes', 'No'].map(opt => <label key={opt}><input type="radio" name={field} checked={data[field] === opt} onChange={() => set(field, opt)} /> {opt}</label>)}
        </div>
      </div>
    );
  }
  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Excavation Checklist</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>Section 27: Excavation and Trenching · Rev. 3/31/2017</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Project name</label><input className="form-input" value={data.projectName||''} onChange={e => set('projectName', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Project number</label><input className="form-input" value={data.projectNumber||''} onChange={e => set('projectNumber', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Competent person</label><input className="form-input" value={data.competentPerson||''} onChange={e => set('competentPerson', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Excavation contractor</label><input className="form-input" value={data.contractor||''} onChange={e => set('contractor', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">Contractor(s) working in excavation</label><input className="form-input" value={data.contractorsWorking||''} onChange={e => set('contractorsWorking', e.target.value)} /></div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Date of inspection</label><input className="form-input" type="date" value={data.dateInspection||''} onChange={e => set('dateInspection', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Time of inspection</label><input className="form-input" type="time" value={data.timeInspection||''} onChange={e => set('timeInspection', e.target.value)} /></div>
      </div>
      <div className="section-header">Dimensions of Excavation</div>
      <div className="form-row-3">
        <div className="form-group"><label className="form-label">Feet long</label><input className="form-input" type="number" value={data.feetLong||''} onChange={e => set('feetLong', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Feet wide</label><input className="form-input" type="number" value={data.feetWide||''} onChange={e => set('feetWide', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Feet deep</label><input className="form-input" type="number" value={data.feetDeep||''} onChange={e => set('feetDeep', e.target.value)} /></div>
      </div>
      <div className="section-header">General Checks</div>
      {yn('utilitiesMarked', '2. Have all utility locations been made and marked accordingly?')}
      {yn('overheadLines', '3. Are there overhead power lines in the general area?')}
      {yn('knownObstructions', '4. Are there other known obstructions in the area?')}
      <div className="form-group">
        <label className="form-label">5. Soil classification method</label>
        <div className="radio-group">
          {['Visual Testing', 'Manual Testing'].map(opt => <label key={opt}><input type="radio" name="soilMethod" checked={data.soilMethod === opt} onChange={() => set('soilMethod', opt)} /> {opt}</label>)}
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">6. Soil type</label>
        <div className="radio-group">
          {['Stable Rock', 'Type A', 'Type B', 'Type C'].map(opt => <label key={opt}><input type="radio" name="soilType" checked={data.soilType === opt} onChange={() => set('soilType', opt)} /> {opt}</label>)}
        </div>
        <div className="info-note">* Soil Type A or Stable Rock must be classified and documented by a Soils Engineer.</div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">7. Rainfall amount (inches)</label><input className="form-input" type="number" step="0.1" value={data.rainfallAmount||''} onChange={e => set('rainfallAmount', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Standing water depth (inches)</label><input className="form-input" type="number" step="0.1" value={data.standingWater||''} onChange={e => set('standingWater', e.target.value)} /></div>
      </div>
      {yn('spoilPiles', "8. Spoil piles located minimum 2' back from edge?")}
      {yn('egress', "9. Adequate means of egress established every 25'?")}
      {yn('barricading', '10. Has barricading been installed around perimeter?')}
      {yn('employeesTrained', '11. Have employees been trained in excavation safety?')}
      <div className="form-row" style={{ marginTop: 12 }}>
        <div className="form-group"><label className="form-label">Competent person (print)</label><input className="form-input" value={data.compPerson||''} onChange={e => set('compPerson', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.compDate||''} onChange={e => set('compDate', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Superintendent (print)</label><input className="form-input" value={data.superName||''} onChange={e => set('superName', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.superDate||''} onChange={e => set('superDate', e.target.value)} /></div>
      </div>
    </div>
  );
}
