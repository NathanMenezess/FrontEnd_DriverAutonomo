import { Mail, Lock, Award, X } from "lucide-react";
import { useState } from "react";

interface LoginFormProps {
  onClose: () => void;
  onSwitchToSignUp: () => void;
  onLogin?: (userType: "student" | "instructor") => void;
}

export function LoginForm({
  onClose,
  onSwitchToSignUp,
  onLogin,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validar credenciais de teste
    if (email === "aluno.email@gmail.com" && password === "aluno123") {
      // Login como aluno
      if (onLogin) {
        onLogin("student");
      }
      onClose();
    } else if (
      email === "instrutor.email@gmail.com" &&
      password === "instrutor123"
    ) {
      // Login como instrutor
      if (onLogin) {
        onLogin("instructor");
      }
      onClose();
    } else {
      setError("Email ou senha incorretos. Use as credenciais de teste.");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-15 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors z-10 bg-white rounded-full p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] p-5 text-white">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-[#FFC107] p-1.5 rounded-lg">
              <Award className="w-5 h-5 text-[#1a1a1a]" />
            </div>
            <span className="text-lg">
              Autonomo <span className="text-[#FFC107]">Drive</span>
            </span>
          </div>
          <h2 className="mb-1 text-xl">Bem-vindo de volta!</h2>
          <p className="text-gray-300 text-sm">
            Entre para continuar sua jornada
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Credenciais de Teste */}
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs font-medium text-blue-800 mb-2">
              🔐 Credenciais de Teste:
            </p>
            <div className="space-y-1 text-xs text-blue-700">
              <p>
                <strong>Aluno:</strong> aluno.email@gmail.com / aluno123
              </p>
              <p>
                <strong>Instrutor:</strong> instrutor.email@gmail.com /
                instrutor123
              </p>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm mb-1.5 text-gray-700"
            >
              E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
              />
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm mb-1.5 text-gray-700"
            >
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-[#FFC107] focus:ring-[#FFC107]"
              />
              Lembrar-me
            </label>
            <a href="#" className="text-xs text-[#2196F3] hover:underline">
              Esqueceu a senha?
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all mb-4 font-medium"
          >
            Entrar
          </button>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-gray-500">
                ou continue com
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              type="button"
              className="py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              className="py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          <p className="text-center text-xs text-gray-600">
            Não tem uma conta?{" "}
            <button
              type="button"
              onClick={onSwitchToSignUp}
              className="text-[#2196F3] hover:underline font-medium"
            >
              Cadastre-se
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
