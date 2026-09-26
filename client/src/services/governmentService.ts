import axios from 'axios';
import Cookies from 'js-cookie';
import type { IChallenge } from '../types/challenge';
import type { IProposal } from './universityService';

const CORE_BASE = (import.meta.env.VITE_CORE_SERVICE_URL as string) || 'http://localhost:5002';

export interface IGovernmentChallenge extends IChallenge {
  resolutionType?: 'GOVERNMENT' | 'UNIVERSITY' | 'OPEN_FOR_PROPOSALS' | null;
  assignedDepartment?: string | null;
  assignedTo?: string | null;
  governmentNotes?: string | null;
  isOpenForBidding?: boolean;
  proposalCount?: number;
}

export interface GovernmentActionPayload {
  actionType: 'GOVERNMENT' | 'OPEN_FOR_PROPOSALS' | 'UNIVERSITY';
  assignedDepartment?: string;
  assignedUniversity?: string;
  assignedTo?: string;
  governmentNotes?: string;
  status?: 'pending' | 'validated' | 'assigned' | 'in-progress' | 'resolved' | 'open_for_bidding';
}

export const governmentService = {
  /**
   * Fetch all challenges across Jharkhand for Government official
   */
  async getGovernmentChallenges(): Promise<IGovernmentChallenge[]> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ challenges: IGovernmentChallenge[] }>(
      `${CORE_BASE}/api/v1/government/challenges`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.challenges;
  },

  /**
   * Submit decision action: Direct Govt Dept or Open Call for University R&D
   */
  async takeGovernmentAction(
    id: string,
    payload: GovernmentActionPayload
  ): Promise<{ message: string; challenge: IGovernmentChallenge }> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.post<{ message: string; challenge: IGovernmentChallenge }>(
      `${CORE_BASE}/api/v1/government/challenges/${id}/action`,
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
   * Fetch all university proposals submitted for a specific challenge
   */
  async getProposalsForChallenge(challengeId: string): Promise<IProposal[]> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ proposals: IProposal[] }>(
      `${CORE_BASE}/api/v1/government/challenges/${challengeId}/proposals`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.proposals;
  },

  /**
   * Approve or reject a university proposal
   */
  async reviewProposal(
    proposalId: string,
    decision: 'accepted' | 'rejected',
    feedback?: string
  ): Promise<{ message: string; proposal: IProposal; challenge: IGovernmentChallenge }> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.post<{
      message: string;
      proposal: IProposal;
      challenge: IGovernmentChallenge;
    }>(
      `${CORE_BASE}/api/v1/government/proposals/${proposalId}/review`,
      { decision, feedback },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  },
};
