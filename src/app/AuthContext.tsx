import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'maintenance' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; role?: UserRole }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<{ success: boolean; role?: UserRole }> => {
    // Mock authentication - in production, this would call a real API
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock users
    const mockUsers = {
      'admin@airwatch.com': {
        id: '1',
        name: 'John Doe',
        email: 'admin@airwatch.com',
        role: 'admin' as UserRole,
      },
      'worker@airwatch.com': {
        id: '2',
        name: 'Mike Johnson',
        email: 'worker@airwatch.com',
        role: 'maintenance' as UserRole,
      },
    };

    const foundUser = mockUsers[email as keyof typeof mockUsers];

    if (foundUser && password === 'password123') {
      setUser(foundUser);
      return { success: true, role: foundUser.role };
    }

    return { success: false };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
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
