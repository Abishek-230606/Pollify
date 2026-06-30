import React, { createContext, useState, useEffect, useContext } from 'react';
import { polls as initialPolls } from '../polls';

const PollContext = createContext();

export function PollProvider({ children }) {
  const [polls, setPolls] = useState(() => {
    const saved = localStorage.getItem('pollify_polls');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved polls from localStorage:', e);
      }
    }
    return initialPolls;
  });

  // Keep localStorage in sync with state changes
  useEffect(() => {
    localStorage.setItem('pollify_polls', JSON.stringify(polls));
  }, [polls]);

  // Create a new poll
  const createPoll = ({ question, options, creatorName, creatorEmail }) => {
    // Generate initials from creator's name
    const initials = creatorName
      ? creatorName
          .split(' ')
          .map((name) => name[0])
          .join('')
          .toUpperCase()
      : 'U';

    const newPoll = {
      id: Date.now(),
      question,
      creator: creatorName || 'User',
      creatorEmail,
      creatorInitials: initials,
      votesCount: 0,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      status: 'ACTIVE',
      options: options.map((opt, index) => ({
        id: index + 1,
        text: opt,
        votes: 0,
      })),
      voters: [],
    };

    console.log('created a poll:', newPoll);
    setPolls((prevPolls) => [newPoll, ...prevPolls]);
    return newPoll;
  };

  // Delete a poll
  const deletePoll = (pollId) => {
    setPolls((prevPolls) => prevPolls.filter((p) => String(p.id) !== String(pollId)));
  };

  // Vote on a poll
  const votePoll = (pollId, optionId, voterEmail) => {
    setPolls((prevPolls) =>
      prevPolls.map((p) => {
        if (String(p.id) === String(pollId)) {
          // Double-check if already voted to prevent duplicate votes
          if (p.voters && p.voters.includes(voterEmail)) {
            return p;
          }

          const updatedOptions = p.options.map((opt) => {
            if (String(opt.id) === String(optionId)) {
              return { ...opt, votes: opt.votes + 1 };
            }
            return opt;
          });

          return {
            ...p,
            votesCount: p.votesCount + 1,
            voters: [...(p.voters || []), voterEmail],
            options: updatedOptions,
          };
        }
        return p;
      })
    );
  };

  // Get a single poll by ID
  const getPoll = (pollId) => {
    return polls.find((p) => String(p.id) === String(pollId));
  };

  return (
    <PollContext.Provider value={{ polls, createPoll, deletePoll, votePoll, getPoll }}>
      {children}
    </PollContext.Provider>
  );
}

export function usePolls() {
  return useContext(PollContext);
}
