import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

// Fetch users from server on mount
export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('pollify_currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Fetch users from backend on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/users');
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        }
      } catch (error) {
        console.error('Failed to fetch users from server:', error);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('pollify_currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('pollify_currentUser');
    }
  }, [currentUser]);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setCurrentUser(data.user);
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Invalid email or password' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Could not connect to the database server' };
    }
  };

  // Register function
  const register = async (fullName, email, password) => {
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fullName, email, password }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setUsers((prev) => {
          if (Array.isArray(prev)) {
            return [...prev, data.user];
          }
          return [data.user];
        });
        setCurrentUser(data.user); // Automatically log in the user after register
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Could not connect to the database server' };
    }
  };

  // Record user vote on the backend
  const recordUserVote = async (pollId) => {
    if (!currentUser) return { success: false, message: 'Not logged in' };
    try {
      const response = await fetch('http://localhost:5000/api/vote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: currentUser.email, pollId: String(pollId) }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setCurrentUser(data.user);
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Failed to record vote' };
      }
    } catch (error) {
      console.error('Record vote error:', error);
      // Fallback: update local state anyway to ensure responsiveness
      const updatedUser = {
        ...currentUser,
        votedPolls: [...(currentUser.votedPolls || []), String(pollId)]
      };
      setCurrentUser(updatedUser);
      return { success: true };
    }
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, recordUserVote, users }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

