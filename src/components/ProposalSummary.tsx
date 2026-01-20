'use client';

import React from 'react';
import { Proposal } from '@/types';
import Imgix from 'react-imgix';

interface ProposalSummaryProps {
  proposal: Proposal;
}

export default function ProposalSummary({ proposal }: ProposalSummaryProps) {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateRange = (range: { start: Date; end: Date }) => {
    return `${formatDate(range.start)} - ${formatDate(range.end)}`;
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      {/* Guest Information */}
      <div className="flex items-start gap-6 mb-6 pb-6 border-b">
        <div className="flex-shrink-0">
          {proposal.guest.profile_photo ? (
            <Imgix
              src={proposal.guest.profile_photo}
              width={80}
              height={80}
              className="rounded-full"
              imgixParams={{ fit: 'crop', ar: '1:1' }}
            />
          ) : (
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-2xl text-gray-500">
                {proposal.guest.name_first[0]}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">
            {proposal.guest.name_first} {proposal.guest.name_last || ''}
          </h2>
          <p className="text-gray-600 mb-1">{proposal.guest.email}</p>
          {proposal.guest.phone_number && (
            <p className="text-gray-600 mb-3">{proposal.guest.phone_number}</p>
          )}

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition">
              View Rental Application
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
              View Profile
            </button>
          </div>
        </div>
      </div>

      {/* Proposal Metadata */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b">
        <div>
          <label className="text-sm text-gray-500 block mb-1">Duration</label>
          <p className="font-medium">{proposal.nights_selected} nights</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">
            Anticipated Move-in
          </label>
          <p className="font-medium">
            {formatDateRange(proposal.move_in_range)}
          </p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">
            Listing Start
          </label>
          <p className="font-medium">{formatDate(proposal.listing_start_date)}</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">
            Listing End
          </label>
          <p className="font-medium">{formatDate(proposal.listing_end_date)}</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">Created</label>
          <p className="font-medium">{formatDate(proposal.creation_date)}</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">Modified</label>
          <p className="font-medium">{formatDate(proposal.modified_date)}</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">Status</label>
          <p className="font-medium">{proposal.status_display}</p>
        </div>
        <div>
          <label className="text-sm text-gray-500 block mb-1">Proposal ID</label>
          <p className="font-medium text-sm">{proposal.id}</p>
        </div>
      </div>

      {/* Listing Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Current Listing</h3>
        <div className="flex gap-4">
          {/* Listing Photos */}
          <div className="flex gap-2">
            {proposal.listing.features_photos.slice(0, 2).map((photo, index) => (
              <Imgix
                key={photo.id || index}
                src={photo.photo}
                width={150}
                height={150}
                className="rounded object-cover"
                imgixParams={{ fit: 'crop', ar: '1:1' }}
              />
            ))}
          </div>

          {/* Listing Details */}
          <div className="flex-1">
            <h4 className="font-semibold text-lg mb-2">
              {proposal.listing.name}
            </h4>
            <p className="text-gray-600 mb-1">{proposal.listing.location}</p>
            <p className="text-gray-600 mb-1">
              {proposal.listing.rental_type} • {proposal.listing.borough}
            </p>
            <p className="text-sm text-gray-500">
              Listing ID: {proposal.listing.id}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
