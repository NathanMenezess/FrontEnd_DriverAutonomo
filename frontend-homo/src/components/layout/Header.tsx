import { Award } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { UserProfileMenu } from "../UserProfileMenu";

export function Header() {
  const location = useLocation();
  const { isLoggedIn, userType, setShowLogin, setShowSignUp, handleLogout } = useAuth();

  const handleViewProfile = () => {
    // A navegação será feita pelo UserProfileMenu via Link
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-[#1a1a1a] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="bg-[#FFC107] p-2 rounded-lg">
            <Award className="w-6 h-6 text-[#1a1a1a]" />
          </div>
          <span className="text-2xl font-bold">
            Autônomo <span className="text-[#FFC107]">Drive</span>
          </span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link
            to="/"
            className={`transition-colors ${
              isActive("/") ? "text-[#FFC107]" : "hover:text-[#FFC107]"
            }`}
          >
            Início
          </Link>
          <Link
            to="/instrutores"
            className={`transition-colors ${
              isActive("/instrutores") ? "text-[#FFC107]" : "hover:text-[#FFC107]"
            }`}
          >
            Instrutores
          </Link>
          <Link
            to="/sobre"
            className={`transition-colors ${
              isActive("/sobre") ? "text-[#FFC107]" : "hover:text-[#FFC107]"
            }`}
          >
            Saiba Mais
          </Link>
          <Link
            to="/suporte"
            className={`transition-colors ${
              isActive("/suporte") ? "text-[#FFC107]" : "hover:text-[#FFC107]"
            }`}
          >
            Suporte
          </Link>
        </nav>
        <div className="flex gap-3">
          {isLoggedIn ? (
            <UserProfileMenu
              userName={userType === "student" ? "João Silva" : "Carlos Silva"}
              userType={userType!}
              onLogout={handleLogout}
              onViewProfile={handleViewProfile}
            />
          ) : (
            <>
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 border border-[#FFC107] text-[#FFC107] rounded-lg hover:bg-[#FFC107] hover:text-[#1a1a1a] transition-all"
              >
                Entrar
              </button>
              <button
                onClick={() => setShowSignUp(true)}
                className="px-4 py-2 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
              >
                Cadastrar
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
