'use client';

import React from 'react';
import { FilterState } from '@/types';

interface FilterControlsProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalMatches: number;
}

export default function FilterControls({
  filters,
  onFilterChange,
  totalMatches,
}: FilterControlsProps) {
  const handleCheckboxChange = (key: keyof FilterState) => {
    onFilterChange({
      ...filters,
      [key]: !filters[key],
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      search_text: e.target.value,
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        {/* Primary Filters */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="same-borough"
            checked={filters.same_borough}
            onChange={() => handleCheckboxChange('same_borough')}
            className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
          />
          <label htmlFor="same-borough" className="text-sm font-medium">
            Same Borough
          </label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="min-nights"
            checked={filters.min_nights_six}
            onChange={() => handleCheckboxChange('min_nights_six')}
            className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
          />
          <label htmlFor="min-nights" className="text-sm font-medium">
            6 nights+
          </label>
        </div>

        {/* Search Field */}
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search listings..."
            value={filters.search_text}
            onChange={handleSearchChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Total Matches */}
        <div className="text-sm font-medium text-gray-700">
          Total Matches: <span className="text-primary">{totalMatches}</span>
        </div>

        {/* QA Toggles (Hidden in production) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="flex items-center gap-4 ml-auto border-l pl-4">
            <span className="text-xs text-gray-500">QA:</span>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="qa-robert"
                checked={filters.qa_robert}
                onChange={() => handleCheckboxChange('qa_robert')}
                className="w-3 h-3"
              />
              <label htmlFor="qa-robert" className="text-xs">
                robert
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="qa-frederick"
                checked={filters.qa_frederick}
                onChange={() => handleCheckboxChange('qa_frederick')}
                className="w-3 h-3"
              />
              <label htmlFor="qa-frederick" className="text-xs">
                frederick
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="qa-igor"
                checked={filters.qa_igor}
                onChange={() => handleCheckboxChange('qa_igor')}
                className="w-3 h-3"
              />
              <label htmlFor="qa-igor" className="text-xs">
                igor
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
