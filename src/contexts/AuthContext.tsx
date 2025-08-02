import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('sgRemediesUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    const savedUsers = JSON.parse(localStorage.getItem('sgRemediesUsers') || '[]');
    const user = savedUsers.find((u: any) => u.email === email && u.password === password);
    
    if (user) {
      const userToSave = { id: user.id, name: user.name, email: user.email };
      setUser(userToSave);
      localStorage.setItem('sgRemediesUser', JSON.stringify(userToSave));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    const savedUsers = JSON.parse(localStorage.getItem('sgRemediesUsers') || '[]');
    
    if (savedUsers.find((u: any) => u.email === email)) {
      return false; // User already exists
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password
    };

    savedUsers.push(newUser);
    localStorage.setItem('sgRemediesUsers', JSON.stringify(savedUsers));

    const userToSave = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(userToSave);
    localStorage.setItem('sgRemediesUser', JSON.stringify(userToSave));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sgRemediesUser');
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};