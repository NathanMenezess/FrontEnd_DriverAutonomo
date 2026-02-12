import { HelpCircle, ChevronDown, ChevronUp, Search, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    category: 'Alunos',
    question: 'Como funciona o Autonomo Drive?',
    answer: 'O Autonomo Drive é uma plataforma que conecta alunos diretamente com instrutores autônomos de direção. Você pode buscar instrutores por localização, comparar preços e avaliações, e entrar em contato diretamente para agendar suas aulas.'
  },
  {
    id: 2,
    category: 'Alunos',
    question: 'O cadastro é gratuito?',
    answer: 'Sim! O cadastro tanto para alunos quanto para instrutores é 100% gratuito. Não cobramos nenhuma taxa de inscrição ou mensalidade.'
  },
  {
    id: 3,
    category: 'Alunos',
    question: 'Como escolho o melhor instrutor para mim?',
    answer: 'Você pode filtrar instrutores por localização, especialidade, avaliações e preço. Recomendamos ler as avaliações de outros alunos e verificar as especialidades do instrutor para encontrar aquele que melhor atende suas necessidades.'
  },
  {
    id: 4,
    category: 'Alunos',
    question: 'Como funciona o pagamento das aulas?',
    answer: 'O pagamento é combinado diretamente entre você e o instrutor. O Autonomo Drive não processa pagamentos - você paga diretamente ao instrutor pelo método acordado entre vocês.'
  },
  {
    id: 5,
    category: 'Alunos',
    question: 'Posso cancelar uma aula agendada?',
    answer: 'A política de cancelamento é definida por cada instrutor individualmente. Recomendamos verificar a política de cancelamento do seu instrutor antes de agendar e sempre avisar com antecedência caso precise cancelar.'
  },
  {
    id: 6,
    category: 'Alunos',
    question: 'Os instrutores são verificados?',
    answer: 'Sim! Todos os instrutores passam por um processo de verificação onde checamos documentação, habilitação e certificações necessárias para dar aulas de direção.'
  },
  {
    id: 7,
    category: 'Instrutores',
    question: 'Como me cadastro como instrutor?',
    answer: 'Clique em "Cadastrar" no topo da página e selecione a opção "Sou Instrutor". Preencha seus dados, informações profissionais e faça upload da sua documentação. Nossa equipe irá verificar e aprovar seu cadastro em até 48 horas.'
  },
  {
    id: 8,
    category: 'Instrutores',
    question: 'Quais documentos preciso para me cadastrar?',
    answer: 'Você precisará de: CNH válida (categoria adequada), certificado de instrutor de trânsito, documento de identidade e comprovante de endereço. Alguns estados podem exigir documentação adicional.'
  },
  {
    id: 9,
    category: 'Instrutores',
    question: 'Quanto custa anunciar na plataforma?',
    answer: 'O cadastro e anúncio na plataforma são totalmente gratuitos. Não cobramos comissão sobre suas aulas ou taxas mensais. Você mantém 100% do valor que cobra de seus alunos.'
  },
  {
    id: 10,
    category: 'Instrutores',
    question: 'Como recebo as avaliações dos alunos?',
    answer: 'Após cada aula, o aluno pode deixar uma avaliação no seu perfil. As avaliações ajudam outros alunos a conhecerem seu trabalho e aumentam sua credibilidade na plataforma.'
  },
  {
    id: 11,
    category: 'Instrutores',
    question: 'Posso atualizar meus preços e disponibilidade?',
    answer: 'Sim! Você pode atualizar suas informações, preços, disponibilidade e especialidades a qualquer momento através do seu painel de instrutor.'
  },
  {
    id: 12,
    category: 'Segurança',
    question: 'Como o Autonomo Drive garante minha segurança?',
    answer: 'Todos os instrutores são verificados e precisam manter documentação válida. Recomendamos sempre fazer a primeira aula em local público e verificar a identificação do instrutor antes de iniciar.'
  },
  {
    id: 13,
    category: 'Segurança',
    question: 'Posso reportar um problema ou instrutor?',
    answer: 'Sim! Se você tiver qualquer problema, pode nos contatar através do email contato@autonomodrive.com ou usar o formulário de contato. Levamos todas as reclamações a sério.'
  },
  {
    id: 14,
    category: 'Técnico',
    question: 'Não consigo fazer login, o que faço?',
    answer: 'Tente usar a opção "Esqueci minha senha" na tela de login. Se o problema persistir, entre em contato com nosso suporte através do email contato@autonomodrive.com.'
  },
  {
    id: 15,
    category: 'Técnico',
    question: 'Como atualizo meu perfil?',
    answer: 'Após fazer login, acesse "Meu Perfil" no menu do usuário. Lá você pode editar suas informações pessoais, foto e preferências.'
  }
];

export function FAQPage({ onNavigate }: FAQPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = ['Todos', 'Alunos', 'Instrutores', 'Segurança', 'Técnico'];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-[#1a1a1a]" />
            </div>
            <h1 className="mb-4">Perguntas Frequentes</h1>
            <p className="text-xl text-gray-300">
              Encontre respostas rápidas para as dúvidas mais comuns
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="bg-white shadow-md -mt-8 relative z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar perguntas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === category
                    ? 'bg-[#FFC107] text-[#1a1a1a]'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-4">
              {filteredFAQs.map(faq => (
                <div
                  key={faq.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:shadow-lg"
                >
                  <button
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <span className="inline-block px-3 py-1 bg-[#2196F3] bg-opacity-10 text-[#2196F3] rounded-full text-xs mb-2">
                        {faq.category}
                      </span>
                      <h3 className="text-[#1a1a1a]">{faq.question}</h3>
                    </div>
                    {expandedId === faq.id ? (
                      <ChevronUp className="w-6 h-6 text-gray-400 flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0 ml-4" />
                    )}
                  </button>
                  {expandedId === faq.id && (
                    <div className="px-6 pb-5 text-gray-600 border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="mb-2 text-gray-700">Nenhuma pergunta encontrada</h3>
              <p className="text-gray-500 mb-6">
                Tente buscar com outros termos ou escolher outra categoria
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Todos');
                }}
                className="px-6 py-3 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <MessageCircle className="w-12 h-12 text-[#2196F3] mx-auto mb-4" />
          <h2 className="mb-4 text-[#1a1a1a]">Não encontrou sua resposta?</h2>
          <p className="text-gray-600 mb-6">
            Nossa equipe de suporte está pronta para ajudar você
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => onNavigate('help')}
              className="px-8 py-4 bg-[#2196F3] text-white rounded-lg hover:bg-[#1976D2] transition-all"
            >
              Central de Ajuda
            </button>
            <a
              href="mailto:contato@autonomodrive.com"
              className="px-8 py-4 border-2 border-[#2196F3] text-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all inline-block"
            >
              Enviar Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
