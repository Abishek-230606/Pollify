import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePolls } from '../context/PollContext';
import { ArrowLeft, Check, Award } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { toast } from 'sonner';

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

const CHART_COLORS = ['#5B5BD6', '#1F8A5B', '#F79E43', '#E5484D', '#0ea5e9', '#a855f7'];

export default function PollDetail() {
  const params = useParams();
  const navigate = useNavigate();
  const { currentUser, recordUserVote } = useAuth();
  const { getPoll, votePoll } = usePolls();

  let id = params.id;
  if (id && id.startsWith('id=')) {
    id = id.substring(3);
  }

  // Find the poll by id
  const poll = getPoll(id);

  // Keep track of the selected option in voting mode
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If poll is not found, show error state
  if (!poll) {
    return (
      <div className="min-h-screen bg-lightBg flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center animate-fade-in">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Poll not found</h2>
          <p className="text-muted mb-6">The poll you are looking for does not exist or has been deleted.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary hover:bg-opacity-90 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition duration-150"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const userHasVoted = (poll.voters && poll.voters.includes(currentUser?.email)) ||
                       (currentUser?.votedPolls && currentUser.votedPolls.includes(String(poll.id)));
  const isClosed = poll.status === 'CLOSED';
  const showResults = isClosed || userHasVoted;

  // Calculate highest vote count to determine the winner(s)
  const maxVotes = Math.max(...poll.options.map((opt) => opt.votes));
  // A winner exists if there is at least one vote
  const hasVotes = poll.votesCount > 0;

  // Prepare chart data
  const chartData = poll.options.map((opt, index) => ({
    name: opt.text,
    value: opt.votes,
    percentage: poll.votesCount > 0 ? Math.round((opt.votes / poll.votesCount) * 100) : 0,
    color: CHART_COLORS[index % CHART_COLORS.length],
  }));

  // Fallback data for 0 votes chart
  const emptyChartData = [{ name: 'No Votes', value: 1, color: '#E5E7EB' }];

  const handleVoteSubmit = async (e) => {
    e.preventDefault();
    if (!selectedOptionId) {
      toast.error('Please select an option to vote.');
      return;
    }

    setIsSubmitting(true);
    try {
      votePoll(poll.id, selectedOptionId, currentUser.email);
      await recordUserVote(poll.id);
      toast.success('Your vote has been cast successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to submit vote. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const avatarClass = getAvatarColors(poll.creatorInitials);

  return (
    <div className="min-h-screen bg-lightBg pb-16">
      
      {/* Header Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
              <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                <g opacity="0.95">
                  <rect y="5" width="3" height="8" rx="1.5" fill="currentColor"/>
                </g>
                <rect x="5.5" width="3" height="13" rx="1.5" fill="currentColor"/>
                <g opacity="0.85">
                  <rect x="11" y="7" width="3" height="6" rx="1.5" fill="currentColor"/>
                </g>
              </svg>
            </div>
            <span className="text-xl font-bold text-charcoal">Pollify</span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-muted hover:text-charcoal flex items-center gap-1.5 text-sm font-semibold transition duration-150"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Navigation back breadcrumb */}
        <button
          onClick={() => navigate('/')}
          className="text-muted hover:text-charcoal flex items-center gap-1 mb-6 text-sm font-semibold transition duration-150"
        >
          ‹ Back to polls
        </button>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-10 shadow-sm animate-fade-in">
          
          {/* Top row: Badges and date */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              {showResults ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500 border border-gray-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                  CLOSED
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  ACTIVE
                </span>
              )}
              {userHasVoted && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  <Check className="w-3.5 h-3.5" />
                  VOTED
                </span>
              )}
            </div>
            
            <p className="text-xs text-muted font-medium font-mono">
              Created on {poll.date}, 2026
            </p>
          </div>

          {/* Question Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal mb-6 leading-tight tracking-tight">
            {poll.question}
          </h1>

          {/* Creator details */}
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${avatarClass}`}>
              {poll.creatorInitials}
            </div>
            <div>
              <p className="text-sm font-bold text-charcoal">{poll.creator}</p>
              <p className="text-xs text-muted font-mono">{poll.creatorEmail}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-8"></div>

          {/* VOTING STATE (Active & Unvoted) */}
          {!showResults && (
            <form onSubmit={handleVoteSubmit} className="space-y-6">
              <h2 className="text-base font-bold text-charcoal uppercase tracking-wider">Select an option</h2>
              
              <div className="space-y-3">
                {poll.options.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                      selectedOptionId === option.id
                        ? 'border-primary bg-indigo-50/30'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="poll-option"
                        value={option.id}
                        checked={selectedOptionId === option.id}
                        onChange={() => setSelectedOptionId(option.id)}
                        className="w-4 h-4 text-primary border-gray-300 focus:ring-primary focus:ring-offset-2"
                      />
                      <span className="text-sm font-semibold text-charcoal">{option.text}</span>
                    </div>
                  </label>
                ))}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !selectedOptionId}
                className="w-full bg-primary hover:bg-opacity-90 disabled:opacity-50 text-white py-3.5 rounded-xl text-sm font-bold shadow-sm transition duration-150 flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Vote'}
              </button>
            </form>
          )}

          {/* RESULTS STATE (Closed or Voted) */}
          {showResults && (
            <div className="space-y-10">
              
              {/* Graphic distribution panel */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#F8F9FA] rounded-2xl p-6 border border-gray-100">
                
                {/* Recharts Pie/Doughnut Chart */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <p className="text-xs font-bold text-muted uppercase tracking-widest mb-2">
                    Votes Distribution
                  </p>
                  
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={hasVotes ? chartData : emptyChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={hasVotes ? 3 : 0}
                          dataKey="value"
                        >
                          {(hasVotes ? chartData : emptyChartData).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        {hasVotes && (
                          <Tooltip
                            formatter={(value, name) => [`${value} votes`, name]}
                            contentStyle={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '12px' }}
                          />
                        )}
                      </PieChart>
                    </ResponsiveContainer>
                    
                    {/* Centered label */}
                    <div className="absolute flex flex-col items-center justify-center text-center">
                      <span className="text-3xl font-extrabold text-charcoal">
                        {poll.votesCount}
                      </span>
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
                        Votes
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress bars explanation side */}
                <div className="md:col-span-7 space-y-4">
                  <h3 className="text-sm font-bold text-charcoal uppercase tracking-wider">
                    Quick Summary
                  </h3>
                  
                  {hasVotes ? (
                    <div className="space-y-3">
                      {chartData.map((data, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-charcoal truncate max-w-[70%]">{data.name}</span>
                            <span className="text-muted">{data.value} votes ({data.percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${data.percentage}%`,
                                backgroundColor: data.color
                              }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted">No votes have been cast yet. Once users vote, the distribution will display here.</p>
                  )}
                </div>

              </div>

              {/* Option Breakdown List */}
              <div className="space-y-4">
                <h2 className="text-base font-bold text-charcoal uppercase tracking-wider">Detailed Results</h2>
                
                <div className="space-y-3">
                  {poll.options.map((option, index) => {
                    const isWinner = hasVotes && option.votes === maxVotes;
                    const percentage = poll.votesCount > 0 ? Math.round((option.votes / poll.votesCount) * 100) : 0;
                    const optionColor = CHART_COLORS[index % CHART_COLORS.length];
                    
                    return (
                      <div
                        key={option.id}
                        className={`flex items-center justify-between p-4 rounded-xl border transition duration-150 ${
                          isWinner
                            ? 'border-emerald-200 bg-emerald-50/15'
                            : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-3 max-w-[70%]">
                          {/* Dot indicator matching chart colors */}
                          <span
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: optionColor }}
                          ></span>
                          <span className="text-sm font-bold text-charcoal">{option.text}</span>
                          
                          {isWinner && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex-shrink-0">
                              <Award className="w-3 h-3" />
                              WINNER
                            </span>
                          )}
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-extrabold text-charcoal">
                            {option.votes}
                          </span>
                          <span className="text-xs text-muted ml-1.5 font-semibold">
                            · {percentage}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

    </div>
  );
}
