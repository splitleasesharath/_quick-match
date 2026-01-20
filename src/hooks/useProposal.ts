import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Proposal } from '@/types';

export function useProposal(proposalId: string | null) {
  return useQuery({
    queryKey: ['proposal', proposalId],
    queryFn: async () => {
      if (!proposalId) throw new Error('Proposal ID is required');

      const response = await axios.get(`/api/proposals/${proposalId}`);
      return response.data.proposal as Proposal;
    },
    enabled: !!proposalId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
