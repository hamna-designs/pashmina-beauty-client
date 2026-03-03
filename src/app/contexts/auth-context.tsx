import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, phone: string, password: string) => Promise<void>;
  verifyOTP: (otp: string) => Promise<void>;
  logout: () => void;
  pendingServiceId: string | null;
  setPendingServiceId: (id: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [pendingServiceId, setPendingServiceId] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    // Mock login - in production, this would call your API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      name: 'Jane Doe',
      email,
      phone: '+1234567890',
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  const signup = async (name: string, email: string, phone: string, password: string) => {
    // Mock signup - in production, this would call your API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      name,
      email,
      phone,
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  const verifyOTP = async (otp: string) => {
    // Mock OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        signup,
        verifyOTP,
        logout,
        pendingServiceId,
        setPendingServiceId,
      }}
    >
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
