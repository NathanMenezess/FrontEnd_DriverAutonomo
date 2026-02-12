import { FileText, CheckCircle, AlertTriangle } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-[#1a1a1a]" />
            </div>
            <h1 className="mb-4">Termos de Uso</h1>
            <p className="text-xl text-gray-300">
              Última atualização: 22 de dezembro de 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Introduction */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">1. Introdução</h2>
              <p className="text-gray-600 mb-4">
                Bem-vindo ao Autonomo Drive! Estes Termos de Uso regem o uso de nossa plataforma que conecta alunos 
                e instrutores autônomos de direção. Ao acessar ou usar nossos serviços, você concorda em cumprir 
                estes termos.
              </p>
              <p className="text-gray-600">
                Se você não concordar com qualquer parte destes termos, não deverá usar nossos serviços.
              </p>
            </div>

            {/* Definitions */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">2. Definições</h2>
              <div className="space-y-4">
                <div className="pl-4 border-l-4 border-[#FFC107]">
                  <p className="text-gray-700 mb-1"><strong>"Plataforma"</strong></p>
                  <p className="text-gray-600">
                    Refere-se ao website e aplicativo Autonomo Drive e todos os seus serviços associados.
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#2196F3]">
                  <p className="text-gray-700 mb-1"><strong>"Usuário"</strong></p>
                  <p className="text-gray-600">
                    Qualquer pessoa que acesse ou use a Plataforma, seja como aluno ou instrutor.
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#FFC107]">
                  <p className="text-gray-700 mb-1"><strong>"Instrutor"</strong></p>
                  <p className="text-gray-600">
                    Profissional autônomo habilitado que oferece aulas de direção através da Plataforma.
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#2196F3]">
                  <p className="text-gray-700 mb-1"><strong>"Aluno"</strong></p>
                  <p className="text-gray-600">
                    Pessoa que busca e contrata serviços de instrutores através da Plataforma.
                  </p>
                </div>
              </div>
            </div>

            {/* User Responsibilities */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">3. Responsabilidades dos Usuários</h2>
              
              <h3 className="mb-3 text-[#1a1a1a]">3.1 Para Todos os Usuários</h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Fornecer informações verdadeiras, precisas e atualizadas durante o cadastro</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Manter a confidencialidade de suas credenciais de acesso</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Notificar imediatamente sobre qualquer uso não autorizado de sua conta</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Respeitar os direitos de outros usuários e da Plataforma</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Não usar a Plataforma para atividades ilegais ou não autorizadas</span>
                </li>
              </ul>

              <h3 className="mb-3 text-[#1a1a1a]">3.2 Para Instrutores</h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Manter documentação válida e em dia (CNH, certificados, etc.)</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Cumprir com todas as leis e regulamentos aplicáveis ao ensino de direção</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Fornecer serviços profissionais e de qualidade aos alunos</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Manter informações sobre disponibilidade e preços atualizadas</span>
                </li>
              </ul>

              <h3 className="mb-3 text-[#1a1a1a]">3.3 Para Alunos</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Comparecer às aulas agendadas ou cancelar com antecedência adequada</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Respeitar as políticas e regras estabelecidas pelo instrutor</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Efetuar pagamentos conforme acordado com o instrutor</span>
                </li>
              </ul>
            </div>

            {/* Platform Services */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">4. Serviços da Plataforma</h2>
              <p className="text-gray-600 mb-4">
                O Autonomo Drive é uma plataforma de conexão que facilita o encontro entre alunos e instrutores. 
                Importante notar que:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-gray-600">
                  <AlertTriangle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
                  <span>Não somos uma autoescola e não empregamos instrutores</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <AlertTriangle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
                  <span>Não intermediamos pagamentos entre alunos e instrutores</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <AlertTriangle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
                  <span>Não nos responsabilizamos por disputas entre usuários</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <AlertTriangle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
                  <span>Não garantimos a disponibilidade ou qualidade específica dos serviços</span>
                </li>
              </ul>
            </div>

            {/* Payment */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">5. Pagamentos</h2>
              <p className="text-gray-600 mb-4">
                Os pagamentos pelas aulas são negociados e realizados diretamente entre alunos e instrutores. 
                A Plataforma não processa ou retém valores.
              </p>
              <p className="text-gray-600">
                O cadastro na Plataforma é gratuito tanto para alunos quanto para instrutores. Reservamo-nos o 
                direito de introduzir taxas no futuro, com aviso prévio de 30 dias.
              </p>
            </div>

            {/* Intellectual Property */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">6. Propriedade Intelectual</h2>
              <p className="text-gray-600 mb-4">
                Todo o conteúdo da Plataforma, incluindo mas não limitado a textos, gráficos, logos, ícones, imagens 
                e software, é propriedade do Autonomo Drive e está protegido por leis de direitos autorais.
              </p>
              <p className="text-gray-600">
                Você não pode copiar, reproduzir, distribuir ou criar trabalhos derivados sem nossa autorização 
                expressa por escrito.
              </p>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">7. Limitação de Responsabilidade</h2>
              <p className="text-gray-600 mb-4">
                A Plataforma é fornecida "como está" e "conforme disponível". Não garantimos que a Plataforma será 
                ininterrupta, segura ou livre de erros.
              </p>
              <p className="text-gray-600 mb-4">
                Não nos responsabilizamos por:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                  <span>Danos diretos, indiretos, incidentais ou consequenciais</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                  <span>Ações ou omissões de instrutores ou alunos</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                  <span>Acidentes, lesões ou danos ocorridos durante as aulas</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                  <span>Perda de dados ou interrupções de serviço</span>
                </li>
              </ul>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">8. Rescisão</h2>
              <p className="text-gray-600 mb-4">
                Reservamo-nos o direito de suspender ou encerrar sua conta a qualquer momento, sem aviso prévio, 
                se acreditarmos que você violou estes Termos de Uso.
              </p>
              <p className="text-gray-600">
                Você pode encerrar sua conta a qualquer momento entrando em contato conosco através do email 
                contato@autonomodrive.com.
              </p>
            </div>

            {/* Changes to Terms */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">9. Alterações nos Termos</h2>
              <p className="text-gray-600 mb-4">
                Podemos modificar estes Termos de Uso a qualquer momento. Notificaremos os usuários sobre mudanças 
                significativas através de email ou aviso na Plataforma.
              </p>
              <p className="text-gray-600">
                O uso continuado da Plataforma após alterações constitui aceitação dos novos termos.
              </p>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">10. Lei Aplicável</h2>
              <p className="text-gray-600">
                Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Qualquer disputa 
                será resolvida nos tribunais competentes de São Paulo, SP.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <h3 className="mb-3 text-[#1a1a1a]">Dúvidas sobre os Termos?</h3>
              <p className="text-gray-600 mb-4">
                Se você tiver qualquer dúvida sobre estes Termos de Uso, entre em contato conosco:
              </p>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <strong>Email:</strong> <a href="mailto:legal@autonomodrive.com" className="text-[#2196F3] hover:underline">legal@autonomodrive.com</a>
                </p>
                <p className="text-gray-700">
                  <strong>Telefone:</strong> (11) 9999-9999
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex gap-4 justify-center">
            <button
              onClick={() => onNavigate('privacy')}
              className="px-6 py-3 bg-white text-[#2196F3] border-2 border-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all"
            >
              Ver Política de Privacidade
            </button>
            <button
              onClick={() => onNavigate('help')}
              className="px-6 py-3 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
            >
              Central de Ajuda
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
