import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MoreHorizontal } from 'lucide-react';

// Color mapping for user initials avatar
const getAvatarColors = (initials) => {
  const colors = {
    JA: 'bg-indigo-50 text-indigo-600',
    TR: 'bg-teal-50 text-teal-600',
    MK: 'bg-amber-50 text-amber-600',
    LP: 'bg-pink-50 text-pink-600',
  };
  return colors[initials] || 'bg-purple-50 text-purple-600';
};

export default function PollCard({ poll, onDelete }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [showDelete, setShowDelete] = useState(false);

  const userHasVoted = (poll.voters && poll.voters.includes(currentUser?.email)) ||
                       (currentUser?.votedPolls && currentUser.votedPolls.includes(String(poll.id)));
  const isClosed = poll.status === 'CLOSED' || userHasVoted;

  const handleDeleteClick = () => {
    onDelete(poll.id);
    setShowDelete(false);
  };

  const avatarClass = getAvatarColors(poll.creatorInitials);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between relative hover:shadow-md transition duration-200">
      
      {/* 1. Top row: Status Badge & Delete Toggle */}
      <div className="flex items-center justify-between mb-4">
        {isClosed ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-500">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            CLOSED
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            ACTIVE
          </span>
        )}

        {/* Toggle option menu to display delete action */}
        <div>
          {showDelete ? (
            <div className="flex items-center gap-2">
              {/* Option controls for cancel and delete */}
              <button
                onClick={handleDeleteClick}
                className="text-danger hover:underline text-xs font-bold"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDelete(false)}
                className="text-muted hover:text-charcoal text-xs font-semibold px-1"
                title="Cancel"
              >
                ×
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDelete(true)}
              className="p-1 text-gray-400 hover:text-charcoal hover:bg-gray-100 rounded-full transition duration-150"
              aria-label="Options"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Middle Row: Question and Creator details */}
      <div className="mb-4">
        <h3 className="text-base font-bold text-charcoal mb-4 leading-snug line-clamp-2">
          {poll.question}
        </h3>
        
        {/* Creator initials avatar and name */}
        <div className="flex items-center gap-2.5">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${avatarClass}`}>
            {poll.creatorInitials}
          </div>
          <span className="text-xs font-semibold text-muted">
            {poll.creator}
          </span>
        </div>
      </div>

      {/* 3. Divider Line */}
      <div className="border-t border-gray-100 my-3"></div>

      {/* 4. Bottom row: Votes count, Date & View button */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted font-medium">
          {poll.votesCount} votes  ·  {poll.date}
        </p>

        {/* Action Link */}
        <button 
          className="text-primary hover:underline font-bold text-xs flex items-center gap-0.5"
          onClick={() => navigate(`/poll/id=${poll.id}`)}
        >
          View →
        </button>
      </div>

    </div>
  );
}
