'use client';

import React, { useState } from 'react';
import { CandidateListing } from '@/types';
import ListingCard from './ListingCard';
import FilterControls from './FilterControls';
import { FilterState } from '@/types';

interface CandidateListingsGridProps {
  listings: CandidateListing[];
  onSelectListing: (listing: CandidateListing) => void;
  onIgnoreListing?: (listing: CandidateListing) => void;
  initialFilters?: Partial<FilterState>;
}

export default function CandidateListingsGrid({
  listings,
  onSelectListing,
  onIgnoreListing,
  initialFilters = {},
}: CandidateListingsGridProps) {
  const [filters, setFilters] = useState<FilterState>({
    same_borough: true,
    min_nights_six: true,
    search_text: '',
    qa_robert: false,
    qa_frederick: false,
    qa_igor: false,
    ...initialFilters,
  });

  const [ignoredListings, setIgnoredListings] = useState<Set<string>>(
    new Set()
  );

  const handleIgnoreListing = (listing: CandidateListing) => {
    setIgnoredListings((prev) => new Set(prev).add(listing.id));
    if (onIgnoreListing) {
      onIgnoreListing(listing);
    }
  };

  // Filter out ignored listings
  const visibleListings = listings.filter(
    (listing) => !ignoredListings.has(listing.id)
  );

  return (
    <div>
      <FilterControls
        filters={filters}
        onFilterChange={setFilters}
        totalMatches={visibleListings.length}
      />

      {visibleListings.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <p className="text-gray-500 text-lg">
            No matching listings found. Try adjusting your filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onSelect={() => onSelectListing(listing)}
              onIgnore={() => handleIgnoreListing(listing)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
