import { type UserRole } from '../context/AuthContext';

export interface RoleOption {
  value: UserRole;
  label: string;
  desc: string;
}

export const ROLES: RoleOption[] = [
  { value: 'citizen', label: 'Citizen', desc: 'Report problems & track solutions' },
  { value: 'government', label: 'Government', desc: 'Authorised officials only: validate challenges & oversee deployment' },
  { value: 'university', label: 'University', desc: 'Accept challenges & form research teams' },
  { value: 'faculty', label: 'Faculty', desc: 'Mentor a team and submit solution proposals' },
  { value: 'student', label: 'Student', desc: 'Research, design and prototype with your team' },
  { value: 'industry', label: 'Industry / Startup', desc: 'Optionally support awarded projects' },
];
