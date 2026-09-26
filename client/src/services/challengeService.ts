import axios from 'axios';
import Cookies from 'js-cookie';

const CORE_BASE = (import.meta.env.VITE_CORE_SERVICE_URL as string) || 'http://localhost:5002';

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
  images?: string[];
  submittedBy?: any;
  status: 'pending' | 'validated' | 'open_for_bidding' | 'assigned' | 'in-progress' | 'resolved';
  isOpenForBidding?: boolean;
  proposalCount?: number;
  resolutionType?: 'GOVERNMENT' | 'UNIVERSITY' | 'OPEN_FOR_PROPOSALS' | null;
  assignedDepartment?: string | null;
  assignedTo?: string | null;
  governmentNotes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateChallengePayload {
  title: string;
  category: string;
  description: string;
  urgency: 'critical' | 'high' | 'medium';
  district: string;
  block?: string;
  village?: string;
  pinCode?: string;
  images?: File[];
}

export const challengeService = {
  /**
   * Submit a new challenge to core-service (POST /api/v1/citizen/challenges)
   * Supports multipart/form-data for up to 3 image attachments
   */
  async createChallenge(payload: CreateChallengePayload): Promise<{ message: string; challenge: IChallenge }> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const formData = new FormData();
    formData.append('title', payload.title);
    formData.append('category', payload.category);
    formData.append('description', payload.description);
    formData.append('urgency', payload.urgency);
    formData.append('district', payload.district);
    if (payload.block) formData.append('block', payload.block);
    if (payload.village) formData.append('village', payload.village);
    if (payload.pinCode) formData.append('pinCode', payload.pinCode);

    if (payload.images && payload.images.length > 0) {
      payload.images.slice(0, 3).forEach((file) => {
        formData.append('images', file);
      });
    }

    const response = await axios.post<{ message: string; challenge: IChallenge }>(
      `${CORE_BASE}/api/v1/citizen/challenges`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  },

  /**
   * Fetch all challenges submitted by the logged-in citizen (GET /api/v1/citizen/challenges/mine)
   */
  async getMyChallenges(): Promise<IChallenge[]> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ challenges: IChallenge[] }>(
      `${CORE_BASE}/api/v1/citizen/challenges/mine`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.challenges;
  },

  /**
   * Fetch a single challenge by ID (GET /api/v1/citizen/challenges/:id)
   */
  async getChallengeById(id: string): Promise<IChallenge> {
    const token = Cookies.get('token');
    if (!token) {
      throw new Error('Authentication required. Please login again.');
    }

    const response = await axios.get<{ challenge: IChallenge }>(
      `${CORE_BASE}/api/v1/citizen/challenges/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data.challenge;
  },
};
