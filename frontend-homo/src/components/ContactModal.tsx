import { X, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

interface Instructor {
  id: number;
  name: string;
  photo: string;
  rating: number;
  reviews: number;
  experience: string;
  location: string;
  price: string;
  specialties: string[];
  available: boolean;
}

interface ContactModalProps {
  isOpen: boolean;
  instructor: Instructor;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  instructor,
  onClose,
}: ContactModalProps) {
  const [message, setMessage] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<
    "whatsapp" | "email" | "message"
  >("whatsapp");

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedMethod === "whatsapp") {
      const whatsappNumber = "5511999999999"; // Número mock
      const whatsappMessage = encodeURIComponent(
        message || `Olá ${instructor.name}, gostaria de agendar uma aula!`,
      );
      window.open(
        `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
        "_blank",
      );
    } else if (selectedMethod === "email") {
      const emailSubject = encodeURIComponent(
        `Interesse em aulas - Autônomo Drive`,
      );
      const emailBody = encodeURIComponent(
        message ||
          `Olá ${instructor.name},\n\nGostaria de agendar uma aula de direção.`,
      );
      window.open(
        `mailto:instrutor@autonomodrive.com?subject=${emailSubject}&body=${emailBody}`,
        "_blank",
      );
    } else {
      alert(`Mensagem enviada para ${instructor.name}: ${message}`);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl mb-2 text-[#1a1a1a]">Contatar Instrutor</h2>
        <p className="text-gray-600 mb-6">
          Escolha como deseja entrar em contato com {instructor.name}
        </p>

        <form onSubmit={handleSend} className="space-y-6">
          {/* Contact Method Selection */}
          <div>
            <label className="block mb-3 text-gray-700">
              Método de Contato
            </label>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setSelectedMethod("whatsapp")}
                className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                  selectedMethod === "whatsapp"
                    ? "border-[#25D366] bg-[#25D366] bg-opacity-10"
                    : "border-gray-200 hover:border-[#25D366]"
                }`}
              >
                <Phone
                  className={`w-5 h-5 ${selectedMethod === "whatsapp" ? "text-[#25D366]" : "text-gray-400"}`}
                />
                <div className="flex-1 text-left">
                  <p
                    className={`${selectedMethod === "whatsapp" ? "text-[#25D366]" : "text-gray-700"}`}
                  >
                    WhatsApp
                  </p>
                  <p className="text-sm text-gray-500">
                    {instructor.phone || "(11) 99999-9999"}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMethod("email")}
                className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                  selectedMethod === "email"
                    ? "border-[#2196F3] bg-[#2196F3] bg-opacity-10"
                    : "border-gray-200 hover:border-[#2196F3]"
                }`}
              >
                <Mail
                  className={`w-5 h-5 ${selectedMethod === "email" ? "text-[#2196F3]" : "text-gray-400"}`}
                />
                <div className="flex-1 text-left">
                  <p
                    className={`${selectedMethod === "email" ? "text-[#2196F3]" : "text-gray-700"}`}
                  >
                    E-mail
                  </p>
                  <p className="text-sm text-gray-500">
                    {instructor.email || "instrutor@autonomodrive.com"}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMethod("message")}
                className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                  selectedMethod === "message"
                    ? "border-[#FFC107] bg-[#FFC107] bg-opacity-10"
                    : "border-gray-200 hover:border-[#FFC107]"
                }`}
              >
                <MessageCircle
                  className={`w-5 h-5 ${selectedMethod === "message" ? "text-[#FFC107]" : "text-gray-400"}`}
                />
                <div className="flex-1 text-left">
                  <p
                    className={`${selectedMethod === "message" ? "text-[#FFC107]" : "text-gray-700"}`}
                  >
                    Mensagem na Plataforma
                  </p>
                  <p className="text-sm text-gray-500">
                    Enviar mensagem direta
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 text-gray-700">
              Mensagem (opcional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Olá ${instructor.name}, gostaria de agendar uma aula!`}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFC107] resize-none"
              rows={4}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all flex items-center justify-center gap-2"
            >
              {selectedMethod === "whatsapp" && <Phone className="w-4 h-4" />}
              {selectedMethod === "email" && <Mail className="w-4 h-4" />}
              {selectedMethod === "message" && (
                <MessageCircle className="w-4 h-4" />
              )}
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
