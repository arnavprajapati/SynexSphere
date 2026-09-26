export const JHARKHAND_DISTRICTS = [
  'Ranchi',
  'Dhanbad',
  'Bokaro',
  'East Singhbhum (Jamshedpur)',
  'West Singhbhum (Chaibasa)',
  'Hazaribagh',
  'Deoghar',
  'Giridih',
  'Ramgarh',
  'Palamu',
  'Sahebganj',
  'Dumka',
  'Pakur',
  'Latehar',
  'Simdega',
  'Garhwa',
  'Chatra',
  'Koderma',
  'Jamtara',
  'Godda',
  'Khunti',
  'Gumla',
  'Seraikela Kharsawan',
  'Lohardaga',
] as const;

export interface CategoryOption {
  id: string;
  name: string;
  iconName: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  description: string;
}

export const PROBLEM_CATEGORIES: CategoryOption[] = [
  {
    id: 'Water & Sanitation',
    name: 'Water & Sanitation',
    iconName: 'Droplets',
    color: '#0284C7',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-700',
    description: 'Groundwater contamination, water supply, sewage, drinking water purity',
  },
  {
    id: 'Healthcare & Medicine',
    name: 'Healthcare & Medicine',
    iconName: 'HeartPulse',
    color: '#E11D48',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    description: 'Primary health centres, diagnostic access, maternal health, medicine delivery',
  },
  {
    id: 'Agriculture & Rural Economy',
    name: 'Agriculture & Rural Economy',
    iconName: 'Sprout',
    color: '#16A34A',
    badgeBg: 'bg-green-50',
    badgeText: 'text-green-700',
    description: 'Crop diseases, soil health, irrigation efficiency, mandi access, cold storage',
  },
  {
    id: 'Clean Energy & Power',
    name: 'Clean Energy & Power',
    iconName: 'Zap',
    color: '#D97706',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    description: 'Off-grid village electrification, solar microgrids, transmission outages',
  },
  {
    id: 'Quality Education',
    name: 'Quality Education',
    iconName: 'GraduationCap',
    color: '#4F46E5',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    description: 'Rural school infrastructure, digital classrooms, teacher allocation, vocational skills',
  },
  {
    id: 'Environment & Waste',
    name: 'Environment & Waste',
    iconName: 'Trees',
    color: '#0D9488',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-700',
    description: 'Mining residue management, forest conservation, solid waste processing',
  },
  {
    id: 'Infrastructure & Roads',
    name: 'Infrastructure & Roads',
    iconName: 'Road',
    color: '#475569',
    badgeBg: 'bg-slate-50',
    badgeText: 'text-slate-700',
    description: 'Village road connectivity, bridge safety, public transit availability',
  },
  {
    id: 'Digital Literacy & Public Services',
    name: 'Digital Literacy & Public Services',
    iconName: 'Cpu',
    color: '#7C3AED',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-700',
    description: 'CSC centres, broadband connectivity, e-governance service adoption',
  },
];

export const URGENCY_LEVELS = [
  {
    value: 'critical',
    label: 'Critical',
    desc: 'Direct risk to lives, urgent health hazards, severe water crisis',
    color: 'border-red-500 text-red-700 bg-red-50 hover:bg-red-100',
    badge: 'bg-red-100 text-red-800 border-red-200',
  },
  {
    value: 'high',
    label: 'High',
    desc: 'Severe impact on community livelihood, health, or education',
    color: 'border-amber-500 text-amber-700 bg-amber-50 hover:bg-amber-100',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    value: 'medium',
    label: 'Medium',
    desc: 'Important systemic improvement or developmental requirement',
    color: 'border-blue-500 text-blue-700 bg-blue-50 hover:bg-blue-100',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
  },
] as const;

export const STATUS_STEPS = [
  { key: 'pending', label: 'Submitted & Pending Verification', order: 1 },
  { key: 'validated', label: 'Validated by Department', order: 2 },
  { key: 'assigned', label: 'Assigned to University HEI', order: 3 },
  { key: 'in-progress', label: 'R&D Solution in Progress', order: 4 },
  { key: 'resolved', label: 'Solution Field-Tested & Resolved', order: 5 },
] as const;

export const JHARKHAND_DEPARTMENTS = [
  'Dept. of Drinking Water & Sanitation (DWSD)',
  'Dept. of Health, Medical Education & Family Welfare',
  'Dept. of Agriculture, Animal Husbandry & Co-operative',
  'Dept. of Rural Development & Panchayati Raj',
  'Dept. of Energy & JREDA (Renewable Energy)',
  'Dept. of Higher & Technical Education',
  'Dept. of Forest, Environment & Climate Change',
  'Road Construction Department (RCD) & PWD',
  'Dept. of Information Technology & e-Governance',
  'District Magistrate & Administration Cell',
] as const;

export const JHARKHAND_UNIVERSITIES = [
  'BIT Mesra (Birla Institute of Technology)',
  'NIT Jamshedpur (National Institute of Technology)',
  'IIT (ISM) Dhanbad',
  'Ranchi University (RU)',
  'AIIMS Deoghar',
  'XLRI Xavier School of Management',
  'Birsa Agricultural University (BAU Kanke)',
  'Central University of Jharkhand (CUJ)',
  'Jharkhand Rai University (JRU)',
  'Vinoba Bhave University (VBU Hazaribagh)',
  'Kolhan University Chaibasa',
] as const;


