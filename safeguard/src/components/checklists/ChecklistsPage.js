import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import LargeEquipmentForm from './forms/LargeEquipmentForm';
import MewpForm from './forms/MewpForm';
import ConfinedSpaceForm from './forms/ConfinedSpaceForm';
import ExcavationForm from './forms/ExcavationForm';
import OverheadProtectionForm from './forms/OverheadProtectionForm';
import FallProtectionForm from './forms/FallProtectionForm';
import FloorCoverForm from './forms/FloorCoverForm';
import HotWorkForm from './forms/HotWorkForm';
import SilicaForm from './forms/SilicaForm';
import FloorHoleForm from './forms/FloorHoleForm';

const CHECKLISTS = [
  { id: 'large-equipment',    label: 'Large Equipment Inspection' },
  { id: 'mewp',              label: 'MEWP Inspection' },
  { id: 'confined-space',    label: 'Confined Space Entry' },
  { id: 'excavation',        label: 'Excavation Checklist' },
  { id: 'overhead-protection',label: 'Overhead Protection Permit' },
  { id: 'fall-protection',   label: 'Fall Protection Work Plan' },
  { id: 'floor-cover',       label: 'Floor Cover Removal Permit' },
  { id: 'floor-hole',        label: 'Floor Hole Inspection' },
  { id: 'hot-work',          label: 'Hot Work Permit' },
  { id: 'silica',            label: 'Silica Exposure Control Plan' },
];

export default function ChecklistsPage() {
  const { profile } = useAuth();
  const [activeId, setActiveId] = useState('large-equipment');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [formData, setFormData] = useState({});

  async function saveSubmission(status = 'draft') {
    setSaving(true);
    const label = CHECKLISTS.find(c => c.id === activeId)?.label || activeId;
    const { error } = await supabase.from('checklist_submissions').insert({
      checklist_type: activeId,
      title: label,
      submitted_by: profile.id,
      submitter_name: profile.full_name,
      form_data: formData,
      status,
    });
    setSaving(false);
    if (!error) {
      setSavedMsg(status === 'submitted' ? 'Submitted successfully!' : 'Draft saved!');
      setTimeout(() => setSavedMsg(''), 3000);
      if (status === 'submitted') setFormData({});
    }
  }

  function renderForm() {
    const props = { data: formData, onChange: setFormData };
    switch (activeId) {
      case 'large-equipment':     return <LargeEquipmentForm {...props} />;
      case 'mewp':                return <MewpForm {...props} />;
      case 'confined-space':      return <ConfinedSpaceForm {...props} />;
      case 'excavation':          return <ExcavationForm {...props} />;
      case 'overhead-protection': return <OverheadProtectionForm {...props} />;
      case 'fall-protection':     return <FallProtectionForm {...props} />;
      case 'floor-cover':         return <FloorCoverForm {...props} />;
      case 'floor-hole':          return <FloorHoleForm {...props} />;
      case 'hot-work':            return <HotWorkForm {...props} />;
      case 'silica':              return <SilicaForm {...props} />;
      default:                    return null;
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Safety Checklists</div>
          <div className="page-sub">Select a form, fill it out, and submit</div>
        </div>
      </div>

      {/* Tab strip */}
      <div className="cl-tabs">
        {CHECKLISTS.map(c => (
          <span key={c.id} className={`cl-tab ${activeId === c.id ? 'active' : ''}`}
            onClick={() => { setActiveId(c.id); setFormData({}); setSavedMsg(''); }}>
            {c.label}
          </span>
        ))}
      </div>

      {/* Form */}
      {renderForm()}

      {/* Save/Submit bar */}
      <div style={{ display: 'flex', gap: 10, marginTop: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => saveSubmission('draft')} disabled={saving}>
          {saving ? 'Saving…' : '💾 Save Draft'}
        </button>
        <button className="btn btn-primary" onClick={() => saveSubmission('submitted')} disabled={saving}>
          {saving ? 'Submitting…' : '✅ Submit Form'}
        </button>
        {savedMsg && <span style={{ fontSize: 13, color: 'var(--color-good)', fontWeight: 600 }}>✓ {savedMsg}</span>}
      </div>
    </div>
  );
}
