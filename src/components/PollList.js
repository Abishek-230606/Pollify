import React from 'react';
import PollCard from './PollCard';
import { Search } from 'lucide-react';

export default function PollList({ polls, onDelete, onClearSearch }) {
  // Show empty state if search returns no results
  if (!polls || polls.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center bg-white rounded-2xl border border-gray-200 shadow-sm min-h-[350px] animate-fade-in">
        
        {/* Search Icon Container */}
        <div className="w-16 h-16 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mb-6">
          <Search className="w-8 h-8 text-[#5B5BD6] opacity-40 stroke-[2.5]" />
        </div>

        {/* Header Title */}
        <h3 className="text-xl font-bold text-charcoal mb-2">
          No polls matched your search
        </h3>

        {/* Subtitle Description */}
        <p className="text-sm text-muted max-w-sm mb-6 leading-relaxed">
          Try a different keyword or clear the search to see all polls.
        </p>

        {/* Action Button */}
        {onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="px-5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-charcoal text-sm font-semibold rounded-xl transition duration-150 shadow-sm"
          >
            Clear search
          </button>
        )}

      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {polls.map((poll) => (
        <PollCard 
          key={poll.id} 
          poll={poll} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}
