export default function FallProtectionForm({ data, onChange }) {
  function set(f, v) { onChange(p => ({ ...p, [f]: v })); }
  function setCb(group, key, v) { onChange(p => ({ ...p, [group]: { ...(p[group]||{}), [key]: v } })); }
  function setEmp(idx, f, v) {
    const emps = [...(data.employees || Array(5).fill(null).map(() => ({ name: '', sig: '', date: '' })))];
    emps[idx] = { ...emps[idx], [f]: v };
    onChange(p => ({ ...p, employees: emps }));
  }
  const employees = data.employees || Array(5).fill(null).map(() => ({ name: '', sig: '', date: '' }));

  function cbRow(group, key, label) {
    return (
      <label key={key} style={{ fontSize: 13, display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', lineHeight: 1.5 }}>
        <input type="checkbox" checked={!!(data[group]||{})[key]} onChange={e => setCb(group, key, e.target.checked)} style={{ marginTop: 2, accentColor: 'var(--nav-accent)', flexShrink: 0 }} />
        {label}
      </label>
    );
  }

  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Fall Protection Work Plan</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>JE Dunn Construction · Safety Everyone, Everywhere, All the Time.</div>

      <div className="form-row">
        <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={data.company||''} onChange={e => set('company', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Site location</label><input className="form-input" value={data.siteLocation||''} onChange={e => set('siteLocation', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">Job task</label><input className="form-input" value={data.jobTask||''} onChange={e => set('jobTask', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Job location / description</label><textarea className="form-textarea" value={data.jobLocation||''} onChange={e => set('jobLocation', e.target.value)} /></div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Plan prepared by</label><input className="form-input" value={data.preparedBy||''} onChange={e => set('preparedBy', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.date||''} onChange={e => set('date', e.target.value)} /></div>
      </div>
      <div className="info-note">Workers must review and sign this plan prior to starting work. This plan must be posted at the worksite for the duration of work activities.</div>

      <div className="section-header">1. Identify Potential Fall Hazards (check all that apply)</div>
      <div className="cb-grid">
        {[['mewp','Mobile elevating work platforms'],['excavations','Excavations / trenches'],['floorOpenings','Floor openings'],['wallOpenings','Wall openings'],['skylightOpenings','Skylight openings'],['roofOpenings','Roof openings'],['elevatorShaft','Elevator shaft'],['ladders','Ladders (fixed or portable)'],['scaffold','Scaffold'],['stairways','Stairways'],['roofSteep','Roof steep slope (>4:12)'],['roofLow','Roof low slope (4:12 or less)'],['swingFall','Swing fall'],['hazardousProcess','Hazardous process / equipment'],['debrisFalling','Debris / objects falling to lower level'],['sharpEdges','Sharp edges'],['reinforcingSteel','Reinforcing steel installation']].map(([key, label]) => cbRow('hazards', key, label))}
      </div>
      <div className="form-group" style={{ marginTop: 10 }}>
        <label className="form-label">Other hazard</label>
        <input className="form-input" value={data.hazardOther||''} onChange={e => set('hazardOther', e.target.value)} placeholder="Describe other hazard" />
      </div>

      <div className="section-header">2. Describe the Fall Hazard(s) Details</div>
      <div className="form-group"><textarea className="form-textarea" style={{ minHeight: 80 }} value={data.hazardDetails||''} onChange={e => set('hazardDetails', e.target.value)} placeholder="Describe fall hazard details…" /></div>

      <div className="section-header">3. Identify Fall Protection Systems to Be Used</div>
      <div className="cb-grid">
        {[['guardrail','Guardrail system'],['covers','Covers (holes and openings)'],['anchors','Appropriate anchors for systems used'],['pfas','Personal fall arrest system'],['restraint','Personal fall restraint system'],['positioning','Positioning device system'],['scaffoldGuardrail','Scaffold with guardrail'],['scissorLift','Scissor lift'],['aerialLift','Aerial lift'],['horizontalLifeline','Horizontal lifeline'],['verticalLifeline','Vertical lifeline and rope grab'],['warningLine','Warning line'],['mobileFPU','Mobile Fall Protection Unit']].map(([key, label]) => cbRow('systems', key, label))}
      </div>

      <div className="section-header">4. Describe Procedures for Assembly, Maintenance, Inspection, Disassembly of Fall Protection System</div>
      <div className="form-group"><textarea className="form-textarea" style={{ minHeight: 80 }} value={data.systemProcedures||''} onChange={e => set('systemProcedures', e.target.value)} placeholder="Describe procedures…" /></div>

      <div className="section-header">5. Describe Procedures for Handling, Storage, Securing Tools and Materials</div>
      <div className="form-group"><textarea className="form-textarea" style={{ minHeight: 80 }} value={data.toolsStorage||''} onChange={e => set('toolsStorage', e.target.value)} placeholder="Describe handling and storage procedures…" /></div>

      <div className="section-header">6. Identify Methods of Overhead Protection for Workers Below Worksite</div>
      <div className="cb-grid">
        {[['barricading','Barricading'],['hardHat','Hard hat lanyard'],['catchNet','Catch net'],['warningSigns','Warning signs'],['toolBelts','Tool belts'],['toolLanyards','Tool lanyards'],['toeboardsScaffolds','Toeboards / screens on scaffolds'],['toeboardsFloor','Toeboards / covers on floor openings'],['screensGuardrails','Screens on guardrails'],['secureLargeTools','Secure large tools']].map(([key, label]) => cbRow('overheadMethods', key, label))}
      </div>

      <div className="section-header">7. Identify Method for Prompt, Safe Removal of Injured Workers</div>
      <div className="cb-grid">
        {[['writtenAgreement','Written agreement'],['siteFirstAid','Site first aid'],['elevatorStairs','Elevator / stairs'],['selfRescue','Self-rescue'],['otherEmployees','Other employees']].map(([key, label]) => cbRow('rescueMethod', key, label))}
      </div>

      <div className="section-header">8. Identify Method to Determine Adequacy of Anchorage Points</div>
      <div className="cb-grid">
        {[['profEngineer','Evaluation by professional engineer'],['existingDocs','Existing engineering / design documents'],['mfgData',"Manufacturer's data"]].map(([key, label]) => cbRow('anchorageMethod', key, label))}
      </div>

      <div className="section-header">9. Describe and Identify Locations of Anchorage Points</div>
      <div className="form-group"><textarea className="form-textarea" value={data.anchorageLocations||''} onChange={e => set('anchorageLocations', e.target.value)} placeholder="Describe anchorage point locations…" /></div>

      <div className="section-header">11 &amp; 12. Fall Clearance Calculations</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Distance from anchor to ground / lower level (ft)</label><input className="form-input" type="number" value={data.distanceAnchor||''} onChange={e => set('distanceAnchor', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Calculated minimum fall clearance (ft)</label><input className="form-input" type="number" value={data.minFallClearance||''} onChange={e => set('minFallClearance', e.target.value)} /></div>
      </div>

      <div className="section-header">13. Inspection Checklist</div>
      <div className="cb-grid">
        {[['idTags','Identification tags'],['hlTension','Horizontal lifeline tension is correct'],['shockStitching','Integrity of stitching in shock absorber'],['harnessStitching','Integrity of stitching in harness / lanyard'],['mfgInstructions',"Manufacturer's assembly / disassembly instructions"],['retractableLocking','Locking capability of retractable lanyards assured'],['carabinerLocking','Locking capability of carabiners assured'],['snapHookLocking','Locking capability of snap hooks assured'],['knotsStrength','Knots and connections do not weaken lifeline'],['lifelineProtected','Lifelines installed and protected from cuts'],['ropeCondition','Rope (wear, fraying, damage, mildew)'],['lanyardCondition','Lanyards (wear, fraying, damage, mildew)'],['dRings','D-rings adequate strength, not cracked or deformed'],['guardrailsSound','Guardrails are sound and of adequate strength'],['hlDevices','Horizontal lifeline devices lock in both directions'],['anchorageStrength','Anchorage points provide adequate strength'],['holeCovers','Hole covers secured, marked, capable of weight loads'],['warningLineSt','Warning line meets strength requirements'],['overheadProt','Inspection of overhead protection']].map(([key, label]) => cbRow('inspection', key, label))}
      </div>

      <div className="section-header">14. Employees Trained to Work Under This Plan</div>
      <div className="emp-hdr"><span>Name (print)</span><span>Signature</span><span>Date</span></div>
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

      <div className="section-header">15. Work Plan Approvals</div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Lead worker / supervisor name</label><input className="form-input" value={data.leadWorker||''} onChange={e => set('leadWorker', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.leadDate||''} onChange={e => set('leadDate', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Designed engineered system (qualified person)</label><input className="form-input" value={data.engineeredSystem||''} onChange={e => set('engineeredSystem', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.engDate||''} onChange={e => set('engDate', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Designated competent person on-site</label><input className="form-input" value={data.competentPerson||''} onChange={e => set('competentPerson', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={data.compDate||''} onChange={e => set('compDate', e.target.value)} /></div>
      </div>
      <div className="form-group">
        <label className="form-label">Competent person who provided training under this plan</label>
        <input className="form-input" value={data.competentTrainer||''} onChange={e => set('competentTrainer', e.target.value)} />
      </div>
    </div>
  );
}
