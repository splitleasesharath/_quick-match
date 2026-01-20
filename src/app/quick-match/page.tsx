'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ProposalSummary from '@/components/ProposalSummary';
import CandidateListingsGrid from '@/components/CandidateListingsGrid';
import ProposalChoicePanel from '@/components/ProposalChoicePanel';
import { useProposal } from '@/hooks/useProposal';
import { useCandidateListings } from '@/hooks/useCandidateListings';
import { useProposalChoice } from '@/hooks/useProposalChoice';
import { CandidateListing, FilterState } from '@/types';

const queryClient = new QueryClient();

function QuickMatchContent() {
  const searchParams = useSearchParams();
  const proposalId = searchParams.get('proposal');

  const [filters, setFilters] = useState<FilterState>({
    same_borough: true,
    min_nights_six: true,
    search_text: '',
    qa_robert: false,
    qa_frederick: false,
    qa_igor: false,
  });

  const [selectedListing, setSelectedListing] =
    useState<CandidateListing | null>(null);

  const {
    data: proposal,
    isLoading: proposalLoading,
    error: proposalError,
  } = useProposal(proposalId);

  const {
    data: candidateListings = [],
    isLoading: listingsLoading,
    error: listingsError,
  } = useCandidateListings(proposalId, filters);

  const proposalChoiceMutation = useProposalChoice(proposalId);

  useEffect(() => {
    // Hide Crisp chat on mobile devices
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      // Add script to hide Crisp chat
      const script = document.createElement('script');
      script.innerHTML = `
        if (window.$crisp) {
          window.$crisp.push(['do', 'chat:hide']);
        }
      `;
      document.body.appendChild(script);
    }
  }, []);

  const handleSelectListing = (listing: CandidateListing) => {
    setSelectedListing(listing);
  };

  const handleConfirmChoice = async () => {
    if (selectedListing) {
      try {
        await proposalChoiceMutation.mutateAsync({
          listing_id: selectedListing.id,
        });
        alert('Proposal choice saved successfully!');
        setSelectedListing(null);
      } catch (error) {
        console.error('Error saving proposal choice:', error);
        alert('Failed to save proposal choice. Please try again.');
      }
    }
  };

  if (!proposalId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Invalid Request
          </h1>
          <p className="text-gray-600">
            No proposal ID provided. Please provide a valid proposal ID in the URL.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            URL format: /quick-match?proposal=PROPOSAL_ID
          </p>
        </div>
      </div>
    );
  }

  if (proposalError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600">
            Failed to load proposal. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  if (proposalLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading proposal...</p>
        </div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Not Found
          </h1>
          <p className="text-gray-600">Proposal not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Quick Match</h1>
            <div className="flex gap-4">
              <button className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
                Change Prices
              </button>
              <button className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
                Corporate Pages
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Proposal Summary */}
        <ProposalSummary proposal={proposal} />

        {/* Candidate Listings */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Alternative Listings</h2>
          {listingsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading candidate listings...</p>
            </div>
          ) : listingsError ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-700">
                Failed to load candidate listings. Please try again.
              </p>
            </div>
          ) : (
            <CandidateListingsGrid
              listings={candidateListings}
              onSelectListing={handleSelectListing}
              initialFilters={filters}
            />
          )}
        </div>
      </main>

      {/* Proposal Choice Panel */}
      <ProposalChoicePanel
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onConfirm={handleConfirmChoice}
      />
    </div>
  );
}

export default function QuickMatchPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          </div>
        }
      >
        <QuickMatchContent />
      </Suspense>
    </QueryClientProvider>
  );
}
