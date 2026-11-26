import axios from 'axios';
import Cookies from 'js-cookie';
import type { IChallenge } from './challengeService';

const CORE_BASE = (import.meta.env.VITE_CORE_SERVICE_URL as string) || 'http://localhost:5002';

export interface IProposalMilestone {
  phase: string;
  duration: string;
  description: string;
}

export interface IProposalBudget {
  totalBudget: number;
  hardwareCost?: number;
  softwareCost?: number;
  fieldTestingCost?: number;
  manpowerCost?: number;
  justification?: string;
}

export interface ILeadResearcher {
  name: string;
  designation?: string;
  email?: string;
  phone?: string;
  department?: string;
}

export interface IProposal {
  _id: string;
  challengeId: string | IChallenge;
  universityId: string;
  universityName: string;
  title: string;
  executiveSummary: string;
  leadResearcher: ILeadResearcher;
  methodology: string;
  mvpPlan: {
    techStack: string[];
    prototypeDescription: string;
    milestones: IProposalMilestone[];
  };
  budget: IProposalBudget;
  estimatedDuration: string;
  expectedImpact: string;
  status: 'submitted' | 'under_review' | 'accepted' | 'rejected';
  governmentFeedback?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProposalPayload {
  title: string;
  executiveSummary: string;
  leadResearcher: ILeadResearcher;
  methodology: string;
  mvpPlan: {
    techStack: string[];
    prototypeDescription: string;
    milestones: IProposalMilestone[];
  };
  budget: IProposalBudget;
  estimatedDuration: string;
  expectedImpact: string;
  universityName?: string;
}

export interface IOpenChallenge extends IChallenge {
  isOpenForBidding?: boolean;
  proposalCount?: number;
  myProposalStatus?: 'submitted' | 'under_review' | 'accepted' | 'rejected' | null;
  myTeamId?: string | null;
}

export const universityService = {
  /**
   * Fetch all challenges open for University R&D proposals
   */
  async getOpenChallenges(params?: {
    district?: string;
    category?: string;
    urgency?: string;
    search?: string;
  }): Promise<IOpenChallenge[]> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ challenges: IOpenChallenge[] }>(
      `${CORE_BASE}/api/v1/university/challenges/open`,
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.challenges;
  },

  /**
   * Submit a full solution proposal with MVP plan and budget
   */
  async submitProposal(
    challengeId: string,
    payload: CreateProposalPayload
  ): Promise<{ message: string; proposal: IProposal }> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.post<{ message: string; proposal: IProposal }>(
      `${CORE_BASE}/api/v1/university/challenges/${challengeId}/proposals`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  },

  /**
   * Fetch all proposals submitted by this university
   */
  async getMyProposals(): Promise<IProposal[]> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ proposals: IProposal[] }>(
      `${CORE_BASE}/api/v1/university/proposals/mine`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.proposals;
  },

  /**
   * Get single proposal details
   */
  async getProposalById(id: string): Promise<IProposal> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ proposal: IProposal }>(
      `${CORE_BASE}/api/v1/university/proposals/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.proposal;
  },
};

