import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';

const MOCK_USERS = [
  {
    id: 'student',
    username: 'student',
    password: 'traffic',
    name: 'Student',
  },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const isAuthenticated = user !== null;

  function login({ username, password }) {
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === username.trim() && candidate.password === password
    );

    if (!matchedUser) {
      return false;
    }

    setUser({
      id: matchedUser.id,
      name: matchedUser.name,
    });

    return true;
  }

  function logout() {
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error('useAuth має використовуватися всередині AuthProvider');
  }

  return context;
}