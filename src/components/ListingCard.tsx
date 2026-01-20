'use client';

import React from 'react';
import { CandidateListing } from '@/types';
import Imgix from 'react-imgix';
import GoogleMap from './GoogleMap';

interface ListingCardProps {
  listing: CandidateListing;
  onSelect: () => void;
  onIgnore?: () => void;
}

export default function ListingCard({
  listing,
  onSelect,
  onIgnore,
}: ListingCardProps) {
  const heuristics = listing.match_heuristics;

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      {/* Google Map */}
      {listing.latitude && listing.longitude && (
        <div className="h-48 w-full">
          <GoogleMap
            latitude={listing.latitude}
            longitude={listing.longitude}
            zoom={13}
          />
        </div>
      )}

      {/* Listing Photos */}
      <div className="flex gap-2 p-2">
        {listing.features_photos.slice(0, 2).map((photo, index) => (
          <Imgix
            key={photo.id || index}
            src={photo.photo}
            width={150}
            height={100}
            className="rounded object-cover flex-1"
            imgixParams={{ fit: 'crop' }}
          />
        ))}
      </div>

      {/* Listing Details */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{listing.name}</h3>
        <p className="text-sm text-gray-600 mb-1">{listing.borough}</p>
        <p className="text-sm text-gray-600 mb-3">
          {listing.default_min_nights} nights • ${listing.price_per_stay}
        </p>

        {/* Match Heuristics */}
        <div className="space-y-2 mb-4">
          {heuristics.price_drop && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Price Drop</span>
            </div>
          )}
          {heuristics.responsive_landlord && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Responsive Landlord</span>
            </div>
          )}
          {heuristics.duration_match && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Duration Match</span>
            </div>
          )}
          {heuristics.seven_nights_possible && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">7 Nights Possible</span>
            </div>
          )}
          {heuristics.close_in_price && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Close in Price</span>
            </div>
          )}
          {heuristics.overlapping_nights && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Overlapping Nights</span>
            </div>
          )}
          {heuristics.interesting_borough && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="w-4 h-4 text-green-500"
              />
              <span className="text-sm text-green-700">Interesting Borough</span>
            </div>
          )}
        </div>

        {/* Match Score */}
        <div className="mb-4 p-2 bg-blue-50 rounded">
          <p className="text-sm text-blue-900">
            Match Score: <span className="font-bold">{listing.match_score}</span>/100
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onSelect}
            className="flex-1 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
          >
            Interesting
          </button>
          {onIgnore && (
            <button
              onClick={onIgnore}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            >
              Ignore
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
