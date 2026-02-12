import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

export function FloatingFAQButton() {
  return (
    <Link
      to="/faq"
      className="fixed bottom-6 right-6 bg-[#FFC107] hover:bg-[#FFB300] text-[#1a1a1a] rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 z-50 group"
      aria-label="Perguntas Frequentes"
    >
      <HelpCircle className="w-6 h-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#1a1a1a] text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Precisa de ajuda?
      </span>
    </Link>
  );
}
