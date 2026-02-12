import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { LoginForm } from "../LoginForm";
import { SignUpForm } from "../SignUpForm";
import { FloatingFAQButton } from "../FloatingFAQButton";
import { useAuth } from "../../contexts/AuthContext";

export function Layout() {
  const {
    showLogin,
    showSignUp,
    setShowLogin,
    setShowSignUp,
    handleLoginSuccess,
  } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Login Modal */}
      {showLogin && (
        <LoginForm
          onClose={() => setShowLogin(false)}
          onSwitchToSignUp={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
          onLogin={handleLoginSuccess}
        />
      )}

      {/* SignUp Modal */}
      {showSignUp && (
        <SignUpForm
          onClose={() => setShowSignUp(false)}
          onSwitchToLogin={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
          onSignUp={handleLoginSuccess}
        />
      )}

      <Header />
      <Outlet />
      <Footer />
      
      {/* Botão flutuante de FAQ */}
      <FloatingFAQButton />
    </div>
  );
}