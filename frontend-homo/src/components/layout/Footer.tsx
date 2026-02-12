import { Award, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#FFC107] p-2 rounded-lg">
                <Award className="w-5 h-5 text-[#1a1a1a]" />
              </div>
              <span className="text-xl">
                Autonomo <span className="text-[#FFC107]">Drive</span>
              </span>
            </div>
            <p className="text-gray-400">
              Conectando alunos e instrutores autônomos de direção
            </p>
          </div>
          <div>
            <h3 className="mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/sobre" className="hover:text-[#FFC107]">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-[#FFC107]">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#FFC107]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4">Suporte</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/suporte" className="hover:text-[#FFC107]">
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link to="/termos" className="hover:text-[#FFC107]">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className="hover:text-[#FFC107]">
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4">Contato</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@autonomodrive.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(11) 9999-9999</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Autonomo Drive. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
