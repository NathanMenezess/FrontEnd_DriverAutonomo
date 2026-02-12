import { Mail, Lock, User, Phone, MapPin, Award, X } from "lucide-react";
import { useState } from "react";

interface SignUpFormProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
  onSignUp?: (userType: "student" | "instructor") => void;
}

export function SignUpForm({
  onClose,
  onSwitchToLogin,
  onSignUp,
}: SignUpFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
    userType: "student", // student or instructor
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria a lógica de cadastro
    console.log("Sign up:", formData);

    // Chama o callback de sucesso de cadastro
    if (onSignUp) {
      onSignUp(formData.userType as "student" | "instructor");
    }
    onClose();
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-15 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden relative my-4 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors z-10 bg-white rounded-full p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] p-5 text-white flex-shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-[#FFC107] p-1.5 rounded-lg">
              <Award className="w-5 h-5 text-[#1a1a1a]" />
            </div>
            <span className="text-lg">
              Autonomo <span className="text-[#FFC107]">Drive</span>
            </span>
          </div>
          <h2 className="mb-1 text-xl">Criar Conta</h2>
          <p className="text-gray-300 text-sm">
            Junte-se à nossa comunidade hoje
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto flex-1">
          {/* User Type Selection */}
          <div className="mb-4">
            <label className="block text-sm mb-2 text-gray-700">Eu sou:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateField("userType", "student")}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.userType === "student"
                    ? "border-[#FFC107] bg-[#FFC107] bg-opacity-10"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      formData.userType === "student"
                        ? "border-[#FFC107] bg-[#FFC107]"
                        : "border-gray-300"
                    }`}
                  ></div>
                  <span className="font-medium text-sm">Aluno</span>
                </div>
                <p className="text-xs text-gray-600 mt-1 text-left">
                  Quero aprender a dirigir
                </p>
              </button>
              <button
                type="button"
                onClick={() => updateField("userType", "instructor")}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.userType === "instructor"
                    ? "border-[#2196F3] bg-[#2196F3] bg-opacity-10"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      formData.userType === "instructor"
                        ? "border-[#2196F3] bg-[#2196F3]"
                        : "border-gray-300"
                    }`}
                  ></div>
                  <span className="font-medium text-sm">Instrutor</span>
                </div>
                <p className="text-xs text-gray-600 mt-1 text-left">
                  Quero ensinar alunos
                </p>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {/* Name */}
            <div className="mb-3">
              <label
                htmlFor="name"
                className="block text-sm mb-1.5 text-gray-700"
              >
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="João Silva"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label
                htmlFor="phone"
                className="block text-sm mb-1.5 text-gray-700"
              >
                Telefone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="(11) 99999-9999"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {/* Email */}
            <div className="mb-3">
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
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>

            {/* City */}
            <div className="mb-3">
              <label
                htmlFor="city"
                className="block text-sm mb-1.5 text-gray-700"
              >
                Cidade
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="city"
                  type="text"
                  value={formData.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="São Paulo, SP"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {/* Password */}
            <div className="mb-3">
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
                  value={formData.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <label
                htmlFor="confirmPassword"
                className="block text-sm mb-1.5 text-gray-700"
              >
                Confirmar Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    updateField("confirmPassword", e.target.value)
                  }
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className="flex items-start gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                required
                className="w-4 h-4 rounded border-gray-300 text-[#FFC107] focus:ring-[#FFC107] mt-0.5"
              />
              <span>
                Concordo com os{" "}
                <a href="#" className="text-[#2196F3] hover:underline">
                  Termos de Uso
                </a>{" "}
                e{" "}
                <a href="#" className="text-[#2196F3] hover:underline">
                  Política de Privacidade
                </a>
              </span>
            </label>
          </div>

          <button
            type="submit"
            className={`w-full py-2.5 rounded-lg transition-all mb-4 font-medium ${
              formData.userType === "instructor"
                ? "bg-[#2196F3] hover:bg-[#1976D2] text-white"
                : "bg-[#FFC107] hover:bg-[#ffcd38] text-[#1a1a1a]"
            }`}
          >
            Criar Conta
          </button>

          <p className="text-center text-xs text-gray-600">
            Já tem uma conta?{" "}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-[#2196F3] hover:underline font-medium"
            >
              Faça login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
