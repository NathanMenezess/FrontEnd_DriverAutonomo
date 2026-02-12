import { User, LogOut, LayoutDashboard } from 'lucide-react';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

interface UserProfileMenuProps {
  userType: 'student' | 'instructor';
  userName?: string;
  onViewProfile: () => void;
  onLogout: () => void;
}

export function UserProfileMenu({ userType, userName, onViewProfile, onLogout }: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const displayName = userName || (userType === 'student' ? 'Aluno Teste' : 'Instrutor Teste');
  const bgColor = userType === 'student' ? 'bg-[#FFC107]' : 'bg-[#2196F3]';
  const hoverColor = userType === 'student' ? 'hover:bg-[#ffcd38]' : 'hover:bg-[#1976D2]';

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`flex items-center gap-2 px-4 py-2 ${bgColor} text-white rounded-lg ${hoverColor} transition-all`}
      >
        <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
        <span className="hidden md:inline">{displayName}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
          <div className="p-3 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900">{displayName}</p>
            <p className="text-xs text-gray-500">
              {userType === 'student' ? 'Aluno' : 'Instrutor'}
            </p>
          </div>
          
          <div className="py-1">
            <Link
              to={userType === 'student' ? '/perfil-aluno' : '/dashboard-instrutor'}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <LayoutDashboard className="w-4 h-4" />
              {userType === 'student' ? 'Meu Perfil' : 'Dashboard'}
            </Link>
            
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  );
}