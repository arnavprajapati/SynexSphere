import React from 'react';
import { GraduationCap, Plus, Trash2, UserRound } from 'lucide-react';
import { MEMBER_ROLE_LABELS, type TeamMember, type TeamMemberRole } from '../../types/collaboration';
import { ghostButton, inputClass } from './PortalShell';
import CustomSelect from '../common/CustomSelect';

export const MAX_TEAM_MEMBERS = 12;

export const blankMember = (role: TeamMemberRole = 'student'): TeamMember => ({
  name: '',
  email: '',
  role,
  discipline: '',
});

export const validateMembers = (members: TeamMember[]): string | null => {
  if (members.length === 0) return 'Add at least one team member';
  const emails = new Set<string>();
  for (const member of members) {
    if (!member.name.trim()) return 'Every team member needs a name';
    const email = member.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return `Enter a valid email for ${member.name}`;
    if (emails.has(email)) return `${email} is added more than once`;
    emails.add(email);
  }
  if (!members.some((m) => m.role === 'faculty_mentor')) return 'A team needs at least one faculty mentor';
  return null;
};

export const TeamRoster: React.FC<{ members: TeamMember[] }> = ({ members }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {members.map((member) => {
      const isMentor = member.role === 'faculty_mentor';
      return (
        <li
          key={member.email}
          className={`p-3 rounded-xl border flex items-start gap-3 ${
            isMentor ? 'border-[#FF6B00]/40 bg-[#FF6B00]/5' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
              isMentor ? 'bg-[#FF6B00] text-white' : 'bg-[#1A3A6B]/10 text-[#1A3A6B]'
            }`}
          >
            {member.role === 'student' ? <GraduationCap size={16} aria-hidden="true" /> : <UserRound size={16} aria-hidden="true" />}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-slate-900 truncate">{member.name}</div>
            <div className="text-xs text-slate-500 truncate">{member.email}</div>
            <div className="text-[11px] font-semibold text-slate-600 mt-0.5">
              {MEMBER_ROLE_LABELS[member.role]}
              {member.discipline ? ` - ${member.discipline}` : ''}
            </div>
          </div>
        </li>
      );
    })}
  </ul>
);

interface TeamMembersEditorProps {
  members: TeamMember[];
  onChange: (members: TeamMember[]) => void;
}

export const TeamMembersEditor: React.FC<TeamMembersEditorProps> = ({ members, onChange }) => {
  const update = (index: number, patch: Partial<TeamMember>) =>
    onChange(members.map((m, i) => (i === index ? { ...m, ...patch } : m)));

  return (
    <div className="space-y-2">
      {members.map((member, index) => (
        <div key={index} className="p-3 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            aria-label={`Member ${index + 1} name`}
            className={inputClass}
            value={member.name}
            onChange={(e) => update(index, { name: e.target.value })}
            placeholder="Full name"
          />
          <input
            aria-label={`Member ${index + 1} email`}
            type="email"
            className={inputClass}
            value={member.email}
            onChange={(e) => update(index, { email: e.target.value })}
            placeholder="Login email"
          />
          <CustomSelect
            value={member.role}
            onChange={(val) => update(index, { role: val as TeamMemberRole })}
            options={(Object.keys(MEMBER_ROLE_LABELS) as TeamMemberRole[]).map((role) => ({
              value: role,
              label: MEMBER_ROLE_LABELS[role],
            }))}
            compact
          />
          <div className="flex gap-2">
            <input
              aria-label={`Member ${index + 1} discipline`}
              className={inputClass}
              value={member.discipline}
              onChange={(e) => update(index, { discipline: e.target.value })}
              placeholder="Discipline (e.g. Civil Engg.)"
            />
            <button
              type="button"
              aria-label={`Remove member ${index + 1}`}
              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer shrink-0"
              onClick={() => onChange(members.filter((_, i) => i !== index))}
            >
              <Trash2 size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
      {members.length < MAX_TEAM_MEMBERS && (
        <button type="button" className={ghostButton} onClick={() => onChange([...members, blankMember()])}>
          <Plus size={13} aria-hidden="true" />
          Add member
        </button>
      )}
      <p className="text-[11px] text-slate-500 leading-relaxed">
        Members sign in with exactly this email and choose the Faculty or Student role to open the team workspace.
        No invitation email is sent, so share the portal link with them yourself.
      </p>
    </div>
  );
};
