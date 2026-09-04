export interface Challenge {
  id: number;
  title: string;
  category: string;
  status: 'OPEN' | 'IN PROGRESS' | 'RESOLVED';
  location: string;
  submittedDaysAgo: number;
  assignedTo?: string;
  impactMetric?: string;
}

export const challenges: Challenge[] = [
  {
    id: 1,
    title: 'Arsenic Contamination in Groundwater Sources',
    category: 'Water',
    status: 'IN PROGRESS',
    location: 'Sahebganj, Jharkhand',
    submittedDaysAgo: 12,
    assignedTo: 'BIT Mesra',
  },
  {
    id: 2,
    title: 'Lack of Accessible Diagnostic Facilities in Tribal Areas',
    category: 'Healthcare',
    status: 'OPEN',
    location: 'Simdega, Jharkhand',
    submittedDaysAgo: 3,
  },
  {
    id: 3,
    title: 'Crop Yield Prediction for Small-Scale Farmers',
    category: 'Agriculture',
    status: 'RESOLVED',
    location: 'Dumka, Jharkhand',
    submittedDaysAgo: 45,
    assignedTo: 'Ranchi University',
    impactMetric: '2,400 farmers impacted',
  },
  {
    id: 4,
    title: 'Solar Microgrid Design for Off-Grid Villages',
    category: 'Energy',
    status: 'OPEN',
    location: 'Latehar, Jharkhand',
    submittedDaysAgo: 7,
  },
  {
    id: 5,
    title: 'Digital Literacy Program for Rural Women',
    category: 'Education',
    status: 'IN PROGRESS',
    location: 'Pakur, Jharkhand',
    submittedDaysAgo: 21,
    assignedTo: 'XLRI Jamshedpur',
  },
  {
    id: 6,
    title: 'Waste Management System for Urban Municipalities',
    category: 'Environment',
    status: 'RESOLVED',
    location: 'Dhanbad, Jharkhand',
    submittedDaysAgo: 60,
    assignedTo: 'NIT Jamshedpur',
    impactMetric: '15,000 residents benefited',
  },
];

export const categories = [
  'All',
  'Agriculture',
  'Water',
  'Healthcare',
  'Education',
  'Environment',
  'Accessibility',
  'Rural Development',
  'Urban Infrastructure',
  'Energy',
  'Public Services',
];
