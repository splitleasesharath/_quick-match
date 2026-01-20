import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export function useProposalChoice(proposalId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { listing_id: string; notes?: string }) => {
      if (!proposalId) throw new Error('Proposal ID is required');

      const response = await axios.post(
        `/api/proposals/${proposalId}/choice`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch proposal data
      queryClient.invalidateQueries({ queryKey: ['proposal', proposalId] });
    },
  });
}
