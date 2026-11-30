import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import { Modal, inputClass, labelClass, primaryButton } from '../../../components/portal/PortalShell';

interface IndustryProfileModalProps {
  canDismiss: boolean;
  onClose: () => void;
}

export const IndustryProfileModal: React.FC<IndustryProfileModalProps> = ({ canDismiss, onClose }) => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    institutionName: user?.institutionName ?? '',
    department: user?.department ?? '',
    designation: user?.designation ?? '',
    phone: user?.phone ?? '',
  });
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.institutionName.trim()) return toast.error('Please enter your company or startup name');
    setSaving(true);
    try {
      const res = await updateProfile(form);
      if (res.success) {
        toast.success('Company profile saved');
        onClose();
      } else {
        toast.error(res.message || 'Failed to update profile');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title="Company profile"
      subtitle="Shown to universities when you offer support"
      onClose={canDismiss ? onClose : undefined}
    >
      <form onSubmit={save} className="space-y-3">
        <div>
          <label className={labelClass} htmlFor="company-name">Company / startup name *</label>
          <input
            id="company-name"
            className={inputClass}
            value={form.institutionName}
            onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="company-sector">Sector</label>
          <input
            id="company-sector"
            className={inputClass}
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            placeholder="e.g. Clean energy, Agritech"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="company-designation">Your designation</label>
            <input
              id="company-designation"
              className={inputClass}
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="company-phone">Phone</label>
            <input
              id="company-phone"
              className={inputClass}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" className={primaryButton} disabled={saving}>
            Save profile
          </button>
        </div>
      </form>
    </Modal>
  );
};
