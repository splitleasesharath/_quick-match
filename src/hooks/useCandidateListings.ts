import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { CandidateListing, FilterState } from '@/types';

export function useCandidateListings(
  proposalId: string | null,
  filters: FilterState
) {
  return useQuery({
    queryKey: ['candidateListings', proposalId, filters],
    queryFn: async () => {
      if (!proposalId) throw new Error('Proposal ID is required');

      const params = new URLSearchParams({
        same_borough: filters.same_borough.toString(),
        search_text: filters.search_text,
      });

      if (filters.min_nights_six) {
        params.append('min_nights', '6');
      }

      const response = await axios.get(
        `/api/proposals/${proposalId}/candidate-listings?${params}`
      );
      return response.data.listings as CandidateListing[];
    },
    enabled: !!proposalId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
