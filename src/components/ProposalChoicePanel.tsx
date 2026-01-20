'use client';

import React from 'react';
import { CandidateListing } from '@/types';
import Imgix from 'react-imgix';

interface ProposalChoicePanelProps {
  listing: CandidateListing | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ProposalChoicePanel({
  listing,
  onClose,
  onConfirm,
}: ProposalChoicePanelProps) {
  if (!listing) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Proposal Choice Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Listing Photos */}
          <div className="flex gap-2 mb-6">
            {listing.features_photos.slice(0, 2).map((photo, index) => (
              <Imgix
                key={photo.id || index}
                src={photo.photo}
                width={300}
                height={200}
                className="rounded object-cover flex-1"
                imgixParams={{ fit: 'crop' }}
              />
            ))}
          </div>

          {/* Listing Details */}
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Listing Name
              </label>
              <p className="font-semibold text-lg">{listing.name}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500 block mb-1">
                  Rental Type
                </label>
                <p className="font-medium">{listing.rental_type}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">
                  Borough
                </label>
                <p className="font-medium">{listing.borough}</p>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Location
              </label>
              <p className="font-medium">{listing.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500 block mb-1">
                  Minimum Nights
                </label>
                <p className="font-medium">{listing.default_min_nights}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">
                  Price per Stay
                </label>
                <p className="font-medium">${listing.price_per_stay}</p>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Listing ID
              </label>
              <p className="font-medium text-sm">{listing.id}</p>
            </div>

            {/* Match Score */}
            <div className="bg-blue-50 p-4 rounded">
              <p className="text-sm text-blue-900 mb-2">
                Match Score: <span className="font-bold text-lg">{listing.match_score}</span>/100
              </p>
              <div className="space-y-1">
                {listing.match_heuristics.price_drop && (
                  <p className="text-xs text-green-700">✓ Price Drop</p>
                )}
                {listing.match_heuristics.responsive_landlord && (
                  <p className="text-xs text-green-700">✓ Responsive Landlord</p>
                )}
                {listing.match_heuristics.duration_match && (
                  <p className="text-xs text-green-700">✓ Duration Match</p>
                )}
                {listing.match_heuristics.seven_nights_possible && (
                  <p className="text-xs text-green-700">✓ 7 Nights Possible</p>
                )}
                {listing.match_heuristics.close_in_price && (
                  <p className="text-xs text-green-700">✓ Close in Price</p>
                )}
                {listing.match_heuristics.overlapping_nights && (
                  <p className="text-xs text-green-700">✓ Overlapping Nights</p>
                )}
                {listing.match_heuristics.interesting_borough && (
                  <p className="text-xs text-green-700">✓ Interesting Borough</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
          >
            Confirm Selection
          </button>
        </div>
      </div>
    </div>
  );
}
