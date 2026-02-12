import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  userType: "student" | "instructor" | null;
  showLogin: boolean;
  showSignUp: boolean;
  setShowLogin: (show: boolean) => void;
  setShowSignUp: (show: boolean) => void;
  handleLoginSuccess: (type: "student" | "instructor") => void;
  handleLogout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"student" | "instructor" | null>(
    null,
  );
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleLoginSuccess = (type: "student" | "instructor") => {
    setIsLoggedIn(true);
    setUserType(type);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        userType,
        showLogin,
        showSignUp,
        setShowLogin,
        setShowSignUp,
        handleLoginSuccess,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
