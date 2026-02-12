import { LifeBuoy, Mail, Phone, MessageSquare, Book, FileText, Clock, Send } from 'lucide-react';
import { useState } from 'react';

interface HelpCenterPageProps {
  onNavigate: (page: string) => void;
}

export function HelpCenterPage({ onNavigate }: HelpCenterPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'geral'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria o envio real do formulário
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        category: 'geral'
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <LifeBuoy className="w-8 h-8 text-[#1a1a1a]" />
            </div>
            <h1 className="mb-4">Central de Ajuda</h1>
            <p className="text-xl text-gray-300">
              Como podemos ajudar você hoje?
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <button
              onClick={() => onNavigate('faq')}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-left group"
            >
              <div className="bg-[#FFC107] w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Book className="w-6 h-6 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">FAQ</h3>
              <p className="text-gray-600">
                Respostas rápidas para perguntas frequentes
              </p>
            </button>

            <button
              onClick={() => onNavigate('terms')}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-left group"
            >
              <div className="bg-[#2196F3] w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">Termos de Uso</h3>
              <p className="text-gray-600">
                Políticas e diretrizes da plataforma
              </p>
            </button>

            <button
              onClick={() => onNavigate('privacy')}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-left group"
            >
              <div className="bg-[#FFC107] w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">Privacidade</h3>
              <p className="text-gray-600">
                Como protegemos seus dados
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-4 text-[#1a1a1a]">Entre em Contato</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Escolha a melhor forma de falar conosco
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-[#2196F3] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-[#2196F3]" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">Email</h3>
              <p className="text-gray-600 mb-3">
                Resposta em até 24 horas
              </p>
              <a 
                href="mailto:contato@autonomodrive.com"
                className="text-[#2196F3] hover:underline"
              >
                contato@autonomodrive.com
              </a>
            </div>

            <div className="text-center">
              <div className="bg-[#FFC107] bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">Telefone</h3>
              <p className="text-gray-600 mb-3">
                Seg-Sex: 9h às 18h
              </p>
              <a 
                href="tel:+5511999999999"
                className="text-[#2196F3] hover:underline"
              >
                (11) 9999-9999
              </a>
            </div>

            <div className="text-center">
              <div className="bg-[#2196F3] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-[#2196F3]" />
              </div>
              <h3 className="mb-2 text-[#1a1a1a]">Horário de Atendimento</h3>
              <p className="text-gray-600">
                Segunda a Sexta<br/>
                09:00 - 18:00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <MessageSquare className="w-12 h-12 text-[#FFC107] mx-auto mb-4" />
              <h2 className="mb-2 text-[#1a1a1a]">Envie sua Mensagem</h2>
              <p className="text-gray-600">
                Preencha o formulário abaixo e nossa equipe entrará em contato
              </p>
            </div>

            {submitted ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
                <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-green-800">Mensagem Enviada!</h3>
                <p className="text-green-700">
                  Recebemos sua mensagem e responderemos em breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Categoria *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
                  >
                    <option value="geral">Dúvida Geral</option>
                    <option value="tecnico">Problema Técnico</option>
                    <option value="instrutor">Questão sobre Instrutor</option>
                    <option value="aluno">Questão sobre Aluno</option>
                    <option value="pagamento">Pagamento</option>
                    <option value="sugestao">Sugestão</option>
                    <option value="reclamacao">Reclamação</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Assunto *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
                    placeholder="Resumo do seu problema ou dúvida"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Mensagem *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors resize-none"
                    placeholder="Descreva sua dúvida ou problema em detalhes..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-12 text-[#1a1a1a]">Tópicos Populares</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button 
              onClick={() => onNavigate('faq')}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-5 transition-all text-left"
            >
              <h3 className="mb-2 text-[#1a1a1a]">Como começar</h3>
              <p className="text-gray-600 text-sm">
                Primeiros passos na plataforma
              </p>
            </button>

            <button 
              onClick={() => onNavigate('faq')}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-5 transition-all text-left"
            >
              <h3 className="mb-2 text-[#1a1a1a]">Segurança</h3>
              <p className="text-gray-600 text-sm">
                Como mantemos você protegido
              </p>
            </button>

            <button 
              onClick={() => onNavigate('faq')}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-5 transition-all text-left"
            >
              <h3 className="mb-2 text-[#1a1a1a]">Pagamentos</h3>
              <p className="text-gray-600 text-sm">
                Como funcionam os pagamentos
              </p>
            </button>

            <button 
              onClick={() => onNavigate('faq')}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-5 transition-all text-left"
            >
              <h3 className="mb-2 text-[#1a1a1a]">Avaliações</h3>
              <p className="text-gray-600 text-sm">
                Sistema de reviews e feedback
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
