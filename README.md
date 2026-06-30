# Pollify 📊

Pollify is a modern, responsive web application for creating, managing, and participating in community polls. Designed with clean, professional interfaces and smooth user interactions, it provides real-time search, filters, pagination, and details views.

---

## Key Features

- **Split-Screen Authentication**: Elegant, modern Login and Register layouts with validation schemas.
- **Dynamic Dashboard**: View and filter polls across multiple tabs:
  - **All Polls**: Browse all active and closed community questions.
  - **My Polls**: Instantly view questions you have created.
  - **Voted**: Keep track of polls you have participated in.
- **Instant Search**: Search through poll questions in real time with custom search-clear features and empty states.
- **Interactive Card Elements**:
  - Color-coded initials avatars representing the poll creators.
  - Inline option menus to quickly delete polls.
  - Status badges dynamically updating based on user participation.
- **Delete Confirmation Modal**: Fully styled confirmation dialog before permanently removing a poll.
- **Pagination Grid**: Compact 3x2 card grid design with intuitive page navigation.
- **Single Poll View**: Dedicated detail page routing (`/poll/id=:id` and `/poll/:id`) rendering voting choices for unvoted users or detailed results for voted users.
- **Results Distribution Graph**: A beautifully animated Recharts Doughnut chart showing real-time votes distribution.
- **Multi-User Backend Vote Tracking**: Connects to the Node.js server database (`users.json`) to persist voted poll IDs per-user, keeping active polls open globally for other participants.

---

## Tech Stack

- **Frontend**: React, React Router (v6), Recharts (Graphs), Tailwind CSS, Lucide React (Icons), Zod (Validation), Sonner (Toasts).
- **Backend (API)**: Pure Node.js (with JSON file database).

---

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Install frontend and backend dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to `http://localhost:3000`.

---

## Project Structure

```text
├── src/
│   ├── components/       # Reusable UI elements (PollCard, DeletePollModal, CreatePollModal, etc.)
│   ├── context/          # Auth Context for user state and backend communications
│   ├── pages/            # Core views (Dashboard, AuthLayout)
│   ├── App.js            # Router settings and route protection
│   ├── index.css         # Styling system base layer
│   └── polls.js          # Standard dataset containing mock polls
├── package.json          # Dependency configurations
└── README.md             # Project documentation
```
