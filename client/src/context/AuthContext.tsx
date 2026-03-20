import { createContext, useState, type ReactNode } from "react";

// 1. Define the type
type AuthContextType = {
  token: string | null;
  setToken: (token: string | null) => void;
};

// 2. Create context with default values
export const AuthContext = createContext<AuthContextType>({
  token: null,
  setToken: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setTokenState] = useState<string | null>(
    localStorage.getItem("token")
  );

  const setToken = (token: string | null) => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
    setTokenState(token);
  };

  return (
  <AuthContext.Provider value={{ token, setToken }}>
    {children}
  </AuthContext.Provider>
  );
};