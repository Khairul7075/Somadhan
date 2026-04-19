import { useState, useEffect } from 'react';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check on mount
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);

    // Listen for storage changes (works across tabs and windows)
    const handleStorageChange = () => {
      const newToken = localStorage.getItem('access_token');
      setIsLoggedIn(!!newToken);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return isLoggedIn;
}
