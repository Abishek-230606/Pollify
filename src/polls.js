// Static polls database containing 18 meaningful developer and community polls
export const polls = [
  {
    id: 1,
    question: "What should we build next quarter?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 312,
    date: "Jun 24",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Mobile app", votes: 143 },
      { id: 2, text: "Public API v2", votes: 103 },
      { id: 3, text: "Dark mode", votes: 66 }
    ],
    voters: ["jordan@acme.io"]
  },
  {
    id: 2,
    question: "Office snack restock — what's missing?",
    creator: "Theo Rin",
    creatorEmail: "theo@acme.io",
    creatorInitials: "TR",
    votesCount: 47,
    date: "Jun 21",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Fresh fruit", votes: 20 },
      { id: 2, text: "Granola bars", votes: 15 },
      { id: 3, text: "Sparkling water", votes: 12 }
    ],
    voters: []
  },
  {
    id: 3,
    question: "Best day for the weekly team sync?",
    creator: "Mara Kells",
    creatorEmail: "mara@acme.io",
    creatorInitials: "MK",
    votesCount: 89,
    date: "Jun 22",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Monday morning", votes: 45 },
      { id: 2, text: "Tuesday afternoon", votes: 30 },
      { id: 3, text: "Friday morning", votes: 14 }
    ],
    voters: []
  },
  {
    id: 4,
    question: "Conference budget priorities for 2026?",
    creator: "Lena Park",
    creatorEmail: "lena@acme.io",
    creatorInitials: "LP",
    votesCount: 156,
    date: "Jun 15",
    status: "CLOSED",
    options: [
      { id: 1, text: "Travel stipends", votes: 80 },
      { id: 2, text: "Virtual passes", votes: 50 },
      { id: 3, text: "Speaker coaching", votes: 26 }
    ],
    voters: []
  },
  {
    id: 5,
    question: "Which logo direction feels right?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 204,
    date: "Jun 18",
    status: "CLOSED",
    options: [
      { id: 1, text: "Option A (Geometric)", votes: 110 },
      { id: 2, text: "Option B (Dynamic)", votes: 64 },
      { id: 3, text: "Option C (Wordmark)", votes: 30 }
    ],
    voters: ["jordan@acme.io"]
  },
  {
    id: 6,
    question: "Preferred name for the new design system?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 73,
    date: "Jun 20",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Nova UI", votes: 35 },
      { id: 2, text: "Aura Design", votes: 25 },
      { id: 3, text: "Core Kit", votes: 13 }
    ],
    voters: []
  },
  {
    id: 7,
    question: "Which CSS styling methodology do you prefer?",
    creator: "Mara Kells",
    creatorEmail: "mara@acme.io",
    creatorInitials: "MK",
    votesCount: 142,
    date: "Jun 26",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Tailwind CSS", votes: 75 },
      { id: 2, text: "CSS Modules", votes: 34 },
      { id: 3, text: "Styled Components", votes: 21 },
      { id: 4, text: "Vanilla CSS", votes: 12 }
    ],
    voters: []
  },
  {
    id: 8,
    question: "What is your primary code editor for web projects?",
    creator: "Theo Rin",
    creatorEmail: "theo@acme.io",
    creatorInitials: "TR",
    votesCount: 231,
    date: "Jun 25",
    status: "ACTIVE",
    options: [
      { id: 1, text: "VS Code", votes: 154 },
      { id: 2, text: "WebStorm", votes: 42 },
      { id: 3, text: "Vim / Neovim", votes: 25 },
      { id: 4, text: "Sublime Text", votes: 10 }
    ],
    voters: []
  },
  {
    id: 9,
    question: "How should we handle state management in the new React app?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 95,
    date: "Jun 10",
    status: "CLOSED",
    options: [
      { id: 1, text: "React Context API", votes: 45 },
      { id: 2, text: "Redux Toolkit", votes: 28 },
      { id: 3, text: "Zustand", votes: 17 },
      { id: 4, text: "Jotai", votes: 5 }
    ],
    voters: ["jordan@acme.io"]
  },
  {
    id: 10,
    question: "Which database should we choose for the new analytics service?",
    creator: "Lena Park",
    creatorEmail: "lena@acme.io",
    creatorInitials: "LP",
    votesCount: 112,
    date: "Jun 28",
    status: "ACTIVE",
    options: [
      { id: 1, text: "PostgreSQL", votes: 55 },
      { id: 2, text: "MongoDB", votes: 27 },
      { id: 3, text: "ClickHouse", votes: 22 },
      { id: 4, text: "Redis", votes: 8 }
    ],
    voters: []
  },
  {
    id: 11,
    question: "What is our target date for the public API release?",
    creator: "Theo Rin",
    creatorEmail: "theo@acme.io",
    creatorInitials: "TR",
    votesCount: 68,
    date: "Jun 08",
    status: "CLOSED",
    options: [
      { id: 1, text: "End of Q3", votes: 35 },
      { id: 2, text: "End of Q4", votes: 23 },
      { id: 3, text: "Early next year", votes: 10 }
    ],
    voters: []
  },
  {
    id: 12,
    question: "Do you prefer Remote Work, Hybrid Work, or On-site Work?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 185,
    date: "Jun 27",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Fully Remote", votes: 102 },
      { id: 2, text: "Hybrid (2-3 days remote)", votes: 68 },
      { id: 3, text: "Fully On-site", votes: 15 }
    ],
    voters: []
  },
  {
    id: 13,
    question: "Which framework should we use for our mobile app?",
    creator: "Mara Kells",
    creatorEmail: "mara@acme.io",
    creatorInitials: "MK",
    votesCount: 124,
    date: "Jun 23",
    status: "ACTIVE",
    options: [
      { id: 1, text: "React Native", votes: 65 },
      { id: 2, text: "Flutter", votes: 44 },
      { id: 3, text: "Swift/Kotlin (Native)", votes: 15 }
    ],
    voters: []
  },
  {
    id: 14,
    question: "What topic should we focus on for our next tech talk?",
    creator: "Lena Park",
    creatorEmail: "lena@acme.io",
    creatorInitials: "LP",
    votesCount: 88,
    date: "Jun 26",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Web Assembly (Wasm)", votes: 32 },
      { id: 2, text: "AI Agents integration", votes: 28 },
      { id: 3, text: "Rust Performance tuning", votes: 18 },
      { id: 4, text: "Next.js Server Components", votes: 10 }
    ],
    voters: []
  },
  {
    id: 15,
    question: "How often should we hold team-building activities?",
    creator: "Theo Rin",
    creatorEmail: "theo@acme.io",
    creatorInitials: "TR",
    votesCount: 52,
    date: "Jun 22",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Once a month", votes: 12 },
      { id: 2, text: "Once a quarter", votes: 28 },
      { id: 3, text: "Twice a year", votes: 10 },
      { id: 4, text: "Never", votes: 2 }
    ],
    voters: []
  },
  {
    id: 16,
    question: "Which version control workflow should we adopt?",
    creator: "Jordan Avery",
    creatorEmail: "jordan@acme.io",
    creatorInitials: "JA",
    votesCount: 110,
    date: "Jun 12",
    status: "CLOSED",
    options: [
      { id: 1, text: "Git Flow", votes: 40 },
      { id: 2, text: "GitHub Flow (Trunk-based)", votes: 55 },
      { id: 3, text: "GitLab Flow", votes: 15 }
    ],
    voters: ["jordan@acme.io"]
  },
  {
    id: 17,
    question: "What is your favorite browser for web debugging?",
    creator: "Mara Kells",
    creatorEmail: "mara@acme.io",
    creatorInitials: "MK",
    votesCount: 173,
    date: "Jun 24",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Google Chrome", votes: 95 },
      { id: 2, text: "Firefox Developer Edition", votes: 48 },
      { id: 3, text: "Safari", votes: 18 },
      { id: 4, text: "Microsoft Edge", votes: 12 }
    ],
    voters: []
  },
  {
    id: 18,
    question: "Which testing framework should we standardize on?",
    creator: "Lena Park",
    creatorEmail: "lena@acme.io",
    creatorInitials: "LP",
    votesCount: 94,
    date: "Jun 27",
    status: "ACTIVE",
    options: [
      { id: 1, text: "Jest", votes: 40 },
      { id: 2, text: "Vitest", votes: 32 },
      { id: 3, text: "Cypress", votes: 14 },
      { id: 4, text: "Playwright", votes: 8 }
    ],
    voters: []
  }
];

export const poll = polls;
