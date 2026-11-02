export interface ILinkedCitizenReport {
  citizenId?: any;
  citizenName?: string;
  citizenEmail?: string;
  title: string;
  description: string;
  village?: string;
  block?: string;
  images?: string[];
  submittedAt: string;
}

export interface IChallenge {
  _id: string;
  referenceId: string;
  title: string;
  category: string;
  description: string;
  urgency: 'critical' | 'high' | 'medium';
  district: string;
  block?: string;
  village?: string;
  pinCode?: string;
  images?: string[];
  submittedBy?: any;
  status: 'pending' | 'validated' | 'open_for_bidding' | 'assigned' | 'in-progress' | 'resolved';
  isOpenForBidding?: boolean;
  proposalCount?: number;
  resolutionType?: 'GOVERNMENT' | 'UNIVERSITY' | 'OPEN_FOR_PROPOSALS' | null;
  assignedDepartment?: string | null;
  assignedTo?: string | null;
  governmentNotes?: string | null;
  isClusterMaster?: boolean;
  duplicateCount?: number;
  linkedReports?: ILinkedCitizenReport[];
  similarityScore?: number;
  createdAt: string;
  updatedAt: string;
}
