import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onNavigateToAbout?: () => void;
}

export function Hero({ onNavigateToAbout }: HeroProps) {
  return (
    <section id="home" className="relative bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC107] rounded-full blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2196F3] rounded-full blur-3xl opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-[#FFC107] text-[#1a1a1a] px-4 py-2 rounded-full mb-6">
              ⭐ Plataforma #1 para Aulas de Direção
            </div>
            <h1 className="mb-6">
              Encontre seu <span className="text-[#FFC107]">Instrutor</span> Perfeito
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Conecte-se com instrutores autônomos qualificados na sua região. Aprenda a dirigir com confiança e segurança.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all shadow-lg">
                Buscar Instrutores
              </button>
              <button 
                onClick={onNavigateToAbout}
                className="px-8 py-4 border-2 border-[#2196F3] text-white rounded-lg hover:bg-[#2196F3] transition-all"
              >
                Saiba Mais
              </button>
            </div>
            <div className="flex gap-8 mt-12">
              <div>
                <div className="text-3xl text-[#FFC107] mb-1">500+</div>
                <div className="text-gray-400">Instrutores</div>
              </div>
              <div>
                <div className="text-3xl text-[#FFC107] mb-1">10k+</div>
                <div className="text-gray-400">Alunos</div>
              </div>
              <div>
                <div className="text-3xl text-[#FFC107] mb-1">4.8★</div>
                <div className="text-gray-400">Avaliação</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FFC107]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630406144797-821be1f35d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcml2aW5nJTIwaW5zdHJ1Y3RvciUyMGNhcnxlbnwxfHx8fDE3NjY0MTUyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Instrutor de direção"
                className="w-full h-auto"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white text-[#1a1a1a] p-6 rounded-xl shadow-xl z-20">
              <div className="flex items-center gap-4">
                <div className="bg-[#2196F3] p-3 rounded-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl">98%</div>
                  <div className="text-sm text-gray-600">Taxa de Aprovação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}