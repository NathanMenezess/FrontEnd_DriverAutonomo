import { Award, Users, Shield, TrendingUp, CheckCircle, Target, Heart, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC107] rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2196F3] rounded-full blur-3xl opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block bg-[#FFC107] text-[#1a1a1a] px-4 py-2 rounded-full mb-6">
              Sobre Nós
            </div>
            <h1 className="mb-6">
              Revolucionando o Aprendizado de <span className="text-[#FFC107]">Direção</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Conectamos alunos e instrutores autônomos de forma simples, segura e transparente. 
              Nossa missão é tornar o aprendizado de direção mais acessível para todos.
            </p>
            <button 
              onClick={() => onNavigate('home')}
              className="px-8 py-4 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
            >
              Buscar Instrutores
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#1a1a1a]" />
              </div>
              <div className="text-4xl mb-2 text-[#1a1a1a]">500+</div>
              <div className="text-gray-600">Instrutores Ativos</div>
            </div>
            <div className="text-center">
              <div className="bg-[#2196F3] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl mb-2 text-[#1a1a1a]">10k+</div>
              <div className="text-gray-600">Alunos Aprovados</div>
            </div>
            <div className="text-center">
              <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-[#1a1a1a]" />
              </div>
              <div className="text-4xl mb-2 text-[#1a1a1a]">98%</div>
              <div className="text-gray-600">Taxa de Aprovação</div>
            </div>
            <div className="text-center">
              <div className="bg-[#2196F3] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl mb-2 text-[#1a1a1a]">4.8★</div>
              <div className="text-gray-600">Avaliação Média</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-[#1a1a1a]">Nossa Missão</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Acreditamos que aprender a dirigir deve ser uma experiência positiva, acessível e personalizada. 
                Por isso, criamos uma plataforma que conecta alunos diretamente com instrutores autônomos qualificados.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 text-[#1a1a1a]">Transparência</h3>
                    <p className="text-gray-600">Avaliações reais e informações completas sobre cada instrutor</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 text-[#1a1a1a]">Flexibilidade</h3>
                    <p className="text-gray-600">Escolha horários e locais que funcionam para você</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 text-[#1a1a1a]">Qualidade</h3>
                    <p className="text-gray-600">Instrutores verificados com anos de experiência</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1732067718116-0877f8ec29d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnQlMjBkcml2ZXJ8ZW58MXx8fHwxNzY2NDE5MzUxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Aluno feliz"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-4 text-[#1a1a1a]">Por Que Escolher o Autonomo Drive?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Oferecemos vantagens únicas tanto para alunos quanto para instrutores
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="bg-[#FFC107] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">Rápido e Fácil</h3>
              <p className="text-gray-600">
                Encontre e conecte-se com instrutores em poucos cliques. Processo simples e intuitivo.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="bg-[#2196F3] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">Seguro e Confiável</h3>
              <p className="text-gray-600">
                Todos os instrutores são verificados e possuem documentação em dia.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="bg-[#FFC107] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">Comunidade Ativa</h3>
              <p className="text-gray-600">
                Faça parte de uma comunidade crescente de alunos e instrutores apaixonados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-4 text-[#1a1a1a]">Nossos Valores</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Princípios que guiam tudo o que fazemos
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border-l-4 border-[#FFC107] pl-6">
              <h3 className="mb-3 text-[#1a1a1a]">Excelência</h3>
              <p className="text-gray-600">
                Buscamos constantemente melhorar nossa plataforma e a experiência de nossos usuários.
              </p>
            </div>
            <div className="border-l-4 border-[#2196F3] pl-6">
              <h3 className="mb-3 text-[#1a1a1a]">Integridade</h3>
              <p className="text-gray-600">
                Agimos com honestidade e transparência em todas as nossas interações.
              </p>
            </div>
            <div className="border-l-4 border-[#FFC107] pl-6">
              <h3 className="mb-3 text-[#1a1a1a]">Inovação</h3>
              <p className="text-gray-600">
                Abraçamos novas tecnologias para tornar o aprendizado de direção mais eficiente.
              </p>
            </div>
            <div className="border-l-4 border-[#2196F3] pl-6">
              <h3 className="mb-3 text-[#1a1a1a]">Comunidade</h3>
              <p className="text-gray-600">
                Valorizamos o poder da conexão entre pessoas e o aprendizado colaborativo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#2196F3] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4">Pronto para Começar?</h2>
          <p className="mb-8 text-lg">
            Junte-se a milhares de alunos que já encontraram seus instrutores ideais
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => onNavigate('home')}
              className="px-8 py-4 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all text-lg"
            >
              Buscar Instrutores
            </button>
            <button 
              onClick={() => onNavigate('instructors')}
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-[#2196F3] transition-all text-lg"
            >
              Ver Todos os Instrutores
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
