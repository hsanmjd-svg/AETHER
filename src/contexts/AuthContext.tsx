import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  verified: boolean;
  reputation: number;
  badges: string[];
  joinDate: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  verifyEmail: (code: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Changed to false

  // Check for existing session on mount - Auto-login for demo
  useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem("rava_user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        // Auto-login with mock user for demo
        const mockUser: User = {
          id: "1",
          name: "Ahmed Khan",
          username: "ahmed_khi",
          email: "demo@rava.app",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
          bio: "Tech enthusiast from Karachi 🇵🇰",
          verified: true,
          reputation: 1250,
          badges: ["Early Adopter", "Top Contributor", "Verified Expert"],
          joinDate: "2023-08-15",
        };
        setUser(mockUser);
        localStorage.setItem("rava_user", JSON.stringify(mockUser));
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);

    // Simulate API call - instant for demo
    await new Promise((resolve) => setTimeout(resolve, 300));

    const mockUser: User = {
      id: "1",
      name: "Ahmed Khan",
      username: "ahmed_khi",
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      bio: "Tech enthusiast from Karachi 🇵🇰",
      verified: true,
      reputation: 1250,
      badges: ["Early Adopter", "Top Contributor", "Verified Expert"],
      joinDate: "2023-08-15",
    };

    setUser(mockUser);
    localStorage.setItem("rava_user", JSON.stringify(mockUser));
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newUser: User = {
      id: Date.now().toString(),
      name,
      username: email.split("@")[0],
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      bio: "New to the Rava community!",
      verified: false,
      reputation: 0,
      badges: ["New Member"],
      joinDate: new Date().toISOString().split("T")[0],
    };

    setUser(newUser);
    localStorage.setItem("rava_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rava_user");
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem("rava_user", JSON.stringify(updatedUser));
  };

  const sendPasswordReset = async (email: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const verifyEmail = async (code: string) => {
    if (!user) return;
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const updatedUser = { ...user, verified: true };
    setUser(updatedUser);
    localStorage.setItem("rava_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        sendPasswordReset,
        verifyEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}