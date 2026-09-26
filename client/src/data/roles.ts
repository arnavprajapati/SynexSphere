import { type UserRole } from '../context/AuthContext';

export interface RoleOption {
  value: UserRole;
  label: string;
  desc: string;
}

export const ROLES: RoleOption[] = [
  { value: 'citizen', label: 'Citizen', desc: 'Report problems & track solutions' },
  { value: 'government', label: 'Government', desc: 'Validate challenges & oversee solution deployment' },
  { value: 'university', label: 'University', desc: 'Research & collaborate on challenges' },
  { value: 'industry', label: 'Industry', desc: 'Provide solutions & partnerships' },
];
