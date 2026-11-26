import { coreApi } from './coreApi';
import type { IndustryProject, SupportOffer, SupportType } from '../types/collaboration';

export interface OfferPayload {
  supportTypes: SupportType[];
  fundingAmount: number;
  description: string;
  contact: { name: string; email: string; phone: string };
}

export const industryService = {
  async getProjects(): Promise<IndustryProject[]> {
    const { data } = await coreApi.get<{ projects: IndustryProject[] }>('/industry/projects');
    return data.projects;
  },

  async createOffer(proposalId: string, payload: OfferPayload): Promise<{ message: string }> {
    const { data } = await coreApi.post<{ message: string }>(`/industry/projects/${proposalId}/offers`, payload);
    return data;
  },

  async getMyOffers(): Promise<SupportOffer[]> {
    const { data } = await coreApi.get<{ offers: SupportOffer[] }>('/industry/offers/mine');
    return data.offers;
  },

  async withdrawOffer(id: string): Promise<{ message: string }> {
    const { data } = await coreApi.patch<{ message: string }>(`/industry/offers/${id}/withdraw`);
    return data;
  },
};
