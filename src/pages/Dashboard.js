import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { polls as initialPolls } from '../polls';
import PollList from '../components/PollList';
import Pagination from '../components/Pagination';
import CreatePollModal from '../components/CreatePollModal';
import DeletePollModal from '../components/DeletePollModal';
import { Search, Plus } from 'lucide-react';
import { toast } from 'sonner';

// Dashboard component 
export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  
  // Dashboard states
  const [allPolls, setAllPolls] = useState(initialPolls);
  const [activeTab, setActiveTab] = useState('All Polls'); // 'All Polls' | 'My Polls' | 'Voted'
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const [pollToDelete, setPollToDelete] = useState(null); // Controls delete confirmation modal

  const pollsPerPage = 6; // Number of polls displayed per page

  // Reset page number back to 1 when search query or tab filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeTab]);

  // Handle opening the delete confirmation modal
  const handleDeletePoll = (id) => {
    const poll = allPolls.find((p) => p.id === id);
    if (poll) {
      setPollToDelete(poll);
    }
  };

  // Handle confirming the deletion from the modal
  const handleConfirmDelete = () => {
    if (pollToDelete) {
      setAllPolls(allPolls.filter((p) => p.id !== pollToDelete.id));
      toast.success('Poll deleted successfully!');
      setPollToDelete(null);
    }
  };

  // Handle creating a new poll
  const handleCreatePoll = ({ question, options }) => {
    // Generate Initials from current logged in user name
    const initials = currentUser.fullName
      ? currentUser.fullName
          .split(' ')
          .map((name) => name[0])
          .join('')
          .toUpperCase()
      : 'U';

    const newPoll = {
      id: Date.now(),
      question,
      creator: currentUser.fullName || 'User',
      creatorEmail: currentUser.email,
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

    // Requirement: Console log the created poll
    console.log('created a poll:', newPoll);

    // Prepend new poll to list
    setAllPolls([newPoll, ...allPolls]);
    toast.success('Poll created successfully!');
  };

  // Get filtered polls based on current Tab and Search Query
  const getFilteredPolls = () => {
    let filtered = [...allPolls];

    // 1. Filter by Active Tab
    if (activeTab === 'My Polls') {
      filtered = filtered.filter((p) => p.creatorEmail === currentUser.email);
    } else if (activeTab === 'Voted') {
      filtered = filtered.filter((p) => p.voters && p.voters.includes(currentUser.email));
    }

    // 2. Filter by Search Query
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter((p) =>
        p.question.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredPolls = getFilteredPolls();

  // Pagination calculations
  const totalPages = Math.ceil(filteredPolls.length / pollsPerPage);
  
  // Slice polls to display only the ones for the current page
  const startIndex = (currentPage - 1) * pollsPerPage;
  const currentPolls = filteredPolls.slice(startIndex, startIndex + pollsPerPage);

  // Extract logged in user initials
  const userInitials = currentUser?.fullName
    ? currentUser.fullName
        .split(' ')
        .map((name) => name[0])
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <div className="min-h-screen bg-lightBg pb-16">
      
      {/* 1. Header Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* App Logo */}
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

          {/* Header search input field */}
          <div className="flex-1 max-w-sm mx-auto px-4 hidden md:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search polls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-transparent bg-lightBg text-charcoal text-sm focus:outline-none focus:bg-white focus:border-gray-200 transition duration-150"
              />
            </div>
          </div>

          {/* User Profile Avatar with drop-down and down arrow caret */}
          <div className="relative">
            <button
              onClick={() => setShowAvatarMenu(!showAvatarMenu)}
              className="flex items-center gap-1.5 text-charcoal hover:opacity-80 transition duration-150"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center font-semibold text-sm shadow-sm">
                {userInitials}
              </div>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showAvatarMenu && (
              <>
                {/* Overlay background to close avatar dropdown on click outside */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowAvatarMenu(false)}
                ></div>

                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-2xl shadow-lg p-1.5 z-20 animate-fade-in">
                  <div className="px-4 py-3">
                    <p className="text-sm font-bold text-charcoal truncate">{currentUser?.fullName}</p>
                    <p className="text-xs text-muted truncate mt-0.5 font-mono">{currentUser?.email}</p>
                  </div>
                  
                  <div className="border-b border-gray-100 my-1"></div>
                  
                  <div className="space-y-1">
                    {/* My Polls shortcut */}
                    <button
                      onClick={() => {
                        setActiveTab('My Polls');
                        setShowAvatarMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-charcoal hover:bg-gray-50 flex items-center font-medium rounded-lg transition duration-150"
                    >
                      My Polls
                    </button>

                    {/* Logout button */}
                    <button
                      onClick={() => {
                        logout();
                        setShowAvatarMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-red-50 bg-[#F5F5F7] flex items-center font-semibold rounded-lg transition duration-150"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </header>

      {/* 2. Main content container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Header panel with page title and Create button */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-charcoal tracking-tight">All Polls</h1>
            <p className="text-muted mt-2">Create and participate in community polls.</p>
          </div>
          
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-opacity-90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm flex items-center gap-1 transition duration-150"
          >
            <Plus className="w-4 h-4" />
            Create Poll
          </button>
        </div>

        {/* 3. Search Bar for mobile only */}
        <div className="md:hidden mb-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search polls..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white text-charcoal text-sm focus:outline-none focus:border-primary transition duration-150"
            />
          </div>
        </div>

        {/* Filter tab controls */}
        <div className="mb-8">
          <div className="inline-flex gap-1 bg-[#EBEBEF] p-1.5 rounded-xl">
            {['All Polls', 'My Polls', 'Voted'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition duration-150 ${
                  activeTab === tab
                    ? 'bg-white text-charcoal shadow-sm'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Display Poll Cards (Passed as props!) */}
        <PollList 
          polls={currentPolls} 
          onDelete={handleDeletePoll} 
          onClearSearch={() => setSearchQuery('')}
        />

        {/* 6. Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

      </main>

      {/* 7. Modal for creating new polls */}
      <CreatePollModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreatePoll}
      />

      {/* Delete poll confirmation modal */}
      <DeletePollModal
        isOpen={pollToDelete !== null}
        poll={pollToDelete}
        onClose={() => setPollToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

    </div>
  );
}
