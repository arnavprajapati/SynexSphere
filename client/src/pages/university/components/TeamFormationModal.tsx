import React, { useState } from 'react';
import { Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { teamService } from '../../../services/teamService';
import type { IOpenChallenge } from '../../../services/universityService';
import { apiError, type Team, type TeamMember } from '../../../types/collaboration';
import { Modal, ghostButton, inputClass, labelClass, primaryButton } from '../../../components/portal/PortalShell';
import { TeamMembersEditor, validateMembers } from '../../../components/portal/TeamRoster';

interface TeamFormationModalProps {
  challenge: IOpenChallenge;
  onClose: () => void;
  onCreated: (team: Team) => void;
}

export const TeamFormationModal: React.FC<TeamFormationModalProps> = ({ challenge, onClose, onCreated }) => {
  const [name, setName] = useState(`${challenge.referenceId} Research Team`);
  const [members, setMembers] = useState<TeamMember[]>([
    { name: 'Dr. Arnav Sharma', email: 'arnav@iitdhanbad.ac.in', role: 'faculty_mentor', discipline: 'Water Engineering' },
    { name: 'Nidhi', email: 'nidhi@iitdhanbad.ac.in', role: 'student', discipline: 'Biotechnology' },
    { name: 'Rahul', email: 'rahul@iitdhanbad.ac.in', role: 'student', discipline: 'Civil Engineering' },
    { name: 'Radhika', email: 'radhika@iitdhanbad.ac.in', role: 'student', discipline: 'Environmental Science' },
    { name: 'Ridham', email: 'ridham@iitdhanbad.ac.in', role: 'student', discipline: 'Computer Science' },
  ]);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Team name is required');
    const error = validateMembers(members);
    if (error) return toast.error(error);

    setSaving(true);
    try {
      const team = await teamService.createTeam({
        challengeId: challenge._id,
        name: name.trim(),
        members: members.map((m) => ({ ...m, email: m.email.trim().toLowerCase() })),
      });
      toast.success('Challenge accepted and team formed');
      onCreated(team);
    } catch (err) {
      toast.error(apiError(err, 'Could not form the team'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title="Accept challenge and form team" subtitle={`${challenge.referenceId} - ${challenge.title}`} onClose={onClose} wide>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={labelClass} htmlFor="team-name">Team name</label>
          <input id="team-name" className={inputClass} value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <span className={labelClass}>Faculty mentor and members</span>
          <TeamMembersEditor members={members} onChange={setMembers} />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" className={ghostButton} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={primaryButton} disabled={saving}>
            <Users size={13} aria-hidden="true" />
            Accept and form team
          </button>
        </div>
      </form>
    </Modal>
  );
};
