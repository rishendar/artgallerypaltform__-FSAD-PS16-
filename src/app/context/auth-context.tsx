import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'visitor' | 'artist' | 'curator' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    // Validate password - must be exactly "saikumar@7862"
    if (password !== 'saikumar@7862') {
      return false;
    }

    // Authenticate with backend based on email
    if (email === 'admin@gallery.com') {
      setUser({ id: '1', name: 'Admin User', email, role: 'admin' });
      return true;
    } else if (email === 'artist@gallery.com') {
      setUser({ id: '2', name: 'Artist User', email, role: 'artist' });
      return true;
    } else if (email === 'curator@gallery.com') {
      setUser({ id: '3', name: 'Curator User', email, role: 'curator' });
      return true;
    } else {
      setUser({ id: '4', name: 'Visitor', email, role: 'visitor' });
      return true;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}