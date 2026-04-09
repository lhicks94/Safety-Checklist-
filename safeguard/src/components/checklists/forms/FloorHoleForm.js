import { useState } from 'react';

const NUM_WEEKS = 12;

function makeHoles(n) {
  return Array.from({ length: n }, (_, i) => ({
    number: `H${i + 1}`,
    weeks: Array(NUM_WEEKS).fill(''),
  }));
}

export default function FloorHoleForm({ data, onChange }) {
  const holes = data.holes || makeHoles(12);
  const inspectors = data.inspectors || Array(NUM_WEEKS).fill('');
  const weekDates = data.weekDates || Array(NUM_WEEKS).fill('');

  function setHole(hIdx, wIdx, v) {
    const updated = holes.map((h, i) => i === hIdx ? { ...h, weeks: h.weeks.map((w, j) => j === wIdx ? v : w) } : h);
    onChange(p => ({ ...p, holes: updated }));
  }
  function setInspector(wIdx, v) {
    const updated = [...inspectors]; updated[wIdx] = v;
    onChange(p => ({ ...p, inspectors: updated }));
  }
  function setWeekDate(wIdx, v) {
    const updated = [...weekDates]; updated[wIdx] = v;
    onChange(p => ({ ...p, weekDates: updated }));
  }
  function setHoleNumber(hIdx, v) {
    const updated = holes.map((h, i) => i === hIdx ? { ...h, number: v } : h);
    onChange(p => ({ ...p, holes: updated }));
  }
  function addRow() {
    const n = holes.length + 1;
    onChange(p => ({ ...p, holes: [...holes, { number: `H${n}`, weeks: Array(NUM_WEEKS).fill('') }] }));
  }

  return (
    <div className="card">
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Floor Hole Inspection Form</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 16 }}>Section 37: Floor Holes and Openings · Rev. 3/31/2017</div>
      <div className="info-note">Enter the week-ending date in each column header. For each hole, enter inspector initials or a checkmark (✓) for each week inspected.</div>

      <div style={{ overflowX: 'auto', marginTop: 14 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #e5e7eb', padding: '6px 8px', background: '#f9fafb', textAlign: 'left', minWidth: 60, fontSize: 11, color: '#6b7280' }}>Hole #</th>
              {Array.from({ length: NUM_WEEKS }, (_, i) => (
                <th key={i} style={{ border: '1px solid #e5e7eb', padding: '4px', background: '#1a3a2a', color: '#e8f5ee', textAlign: 'center', minWidth: 70 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, marginBottom: 3 }}>WE {i + 1}</div>
                  <input
                    type="date"
                    value={weekDates[i] || ''}
                    onChange={e => setWeekDate(i, e.target.value)}
                    style={{ width: '100%', border: 'none', background: 'transparent', color: '#e8f5ee', fontSize: 9, textAlign: 'center', outline: 'none' }}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holes.map((hole, hIdx) => (
              <tr key={hIdx}>
                <td style={{ border: '1px solid #e5e7eb', padding: '4px 6px' }}>
                  <input
                    value={hole.number}
                    onChange={e => setHoleNumber(hIdx, e.target.value)}
                    style={{ width: 50, border: 'none', background: 'transparent', fontSize: 12, color: '#374151', fontFamily: 'inherit' }}
                  />
                </td>
                {hole.weeks.map((w, wIdx) => (
                  <td key={wIdx} style={{ border: '1px solid #e5e7eb', padding: '4px' }}>
                    <input
                      value={w}
                      onChange={e => setHole(hIdx, wIdx, e.target.value)}
                      placeholder="✓"
                      style={{ width: '100%', border: 'none', background: 'transparent', fontSize: 12, textAlign: 'center', color: '#374151', fontFamily: 'inherit', outline: 'none' }}
                    />
                  </td>
                ))}
              </tr>
            ))}
            <tr style={{ background: '#f9fafb' }}>
              <td style={{ border: '1px solid #e5e7eb', padding: '6px 8px', fontSize: 11, fontWeight: 700, color: '#374151' }}>Inspector Initials</td>
              {Array.from({ length: NUM_WEEKS }, (_, i) => (
                <td key={i} style={{ border: '1px solid #e5e7eb', padding: '4px' }}>
                  <input
                    value={inspectors[i] || ''}
                    onChange={e => setInspector(i, e.target.value)}
                    style={{ width: '100%', border: 'none', background: 'transparent', fontSize: 12, textAlign: 'center', color: '#374151', fontFamily: 'inherit', outline: 'none' }}
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <button className="btn btn-sm" style={{ marginTop: 12 }} type="button" onClick={addRow}>
        + Add hole row
      </button>
    </div>
  );
}
