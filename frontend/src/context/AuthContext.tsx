import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../services/api";
import type { AuthResponse, PublicUser } from "../types/auth";

type AuthContextValue = {
  user: PublicUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("resume_analyzer_token");
    if (!token) {
      setIsLoading(false);
      return;
    }
    api
      .get<{ user: PublicUser }>("/api/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem("resume_analyzer_token"))
      .finally(() => setIsLoading(false));
  }, []);

  const saveSession = useCallback((response: AuthResponse) => {
    localStorage.setItem("resume_analyzer_token", response.token);
    setUser(response.user);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/api/auth/login", {
      email,
      password,
    });
    saveSession(data);
  }, [saveSession]);

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const { data } = await api.post<AuthResponse>("/api/auth/register", {
        name,
        email,
        password,
      });
      saveSession(data);
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("resume_analyzer_token");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, login, register, logout }),
    [user, isLoading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
