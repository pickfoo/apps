import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User, UserRole } from "@pickfoo/shared-types";
import { AuthService, clearTokens } from "./AuthService";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (mobileNumber: string, otp: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  requestOtp: (mobileNumber: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Failed to load user", e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (mobileNumber: string, otp: string, role: UserRole) => {
    const data = await AuthService.verifyOtp({ mobileNumber, otp, role });
    setUser(data.user);
  };

  const logout = async () => {
    await clearTokens();
    setUser(null);
  };

  const requestOtp = async (mobileNumber: string) => {
    await AuthService.requestOtp({ mobileNumber });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, requestOtp }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
