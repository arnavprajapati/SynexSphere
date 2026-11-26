import { coreApi } from './coreApi';
import type {
  OfferMessage,
  ProposalDraft,
  SupportOffer,
  SupportType,
  Team,
  TeamDetail,
  TeamMember,
  TeamStage,
} from '../types/collaboration';

export interface ProgressUpdatePayload {
  stage: TeamStage;
  title: string;
  note: string;
  percent: number;
  link: string;
}

export const teamService = {
  async createTeam(payload: { challengeId: string; name: string; members: TeamMember[] }): Promise<Team> {
    const { data } = await coreApi.post<{ team: Team }>('/teams', payload);
    return data.team;
  },

  async getMyTeams(): Promise<Team[]> {
    const { data } = await coreApi.get<{ teams: Team[] }>('/teams/mine');
    return data.teams;
  },

  async getTeam(id: string): Promise<TeamDetail> {
    const { data } = await coreApi.get<TeamDetail>(`/teams/${id}`);
    return data;
  },

  async updateTeam(id: string, payload: { name?: string; members?: TeamMember[] }): Promise<Team> {
    const { data } = await coreApi.patch<{ team: Team }>(`/teams/${id}`, payload);
    return data.team;
  },

  async saveDraft(id: string, draft: ProposalDraft): Promise<void> {
    await coreApi.put(`/teams/${id}/draft`, draft);
  },

  async advanceDraftStage(id: string, action: 'send_to_mentor' | 'approve' | 'reset'): Promise<void> {
    await coreApi.post(`/teams/${id}/draft-stage`, { action });
  },

  async submitProposal(id: string): Promise<{ message: string }> {
    const { data } = await coreApi.post<{ message: string }>(`/teams/${id}/submit`);
    return data;
  },

  async addUpdate(id: string, payload: ProgressUpdatePayload): Promise<Team> {
    const { data } = await coreApi.post<{ team: Team }>(`/teams/${id}/updates`, payload);
    return data.team;
  },

  async updateSupportNeeds(id: string, payload: { types: SupportType[]; note: string }): Promise<Team> {
    const { data } = await coreApi.patch<{ team: Team }>(`/teams/${id}/support-needs`, payload);
    return data.team;
  },

  async advanceSupportNeedsStage(
    id: string,
    action: 'send_to_faculty' | 'faculty_approve' | 'university_publish' | 'reset'
  ): Promise<void> {
    await coreApi.post(`/teams/${id}/support-needs-stage`, { action });
  },

  async getUniversityOffers(): Promise<SupportOffer[]> {
    const { data } = await coreApi.get<{ offers: SupportOffer[] }>('/university/support-offers');
    return data.offers;
  },

  async respondToOffer(id: string, decision: 'accepted' | 'declined', note: string): Promise<{ message: string }> {
    const { data } = await coreApi.post<{ message: string }>(`/university/support-offers/${id}/respond`, {
      decision,
      note,
    });
    return data;
  },

  async postOfferMessage(offerId: string, text: string): Promise<OfferMessage[]> {
    const { data } = await coreApi.post<{ messages: OfferMessage[] }>(`/teams/offers/${offerId}/messages`, { text });
    return data.messages;
  },

  async getCollaboration(proposalId: string): Promise<{ team: Team | null; offers: SupportOffer[] }> {
    const { data } = await coreApi.get<{ team: Team | null; offers: SupportOffer[] }>(
      `/government/proposals/${proposalId}/collaboration`
    );
    return data;
  },
};
