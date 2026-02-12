import { Shield, Lock, Eye, Database, UserCheck, AlertCircle } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-[#1a1a1a]" />
            </div>
            <h1 className="mb-4">Política de Privacidade</h1>
            <p className="text-xl text-gray-300">
              Última atualização: 22 de dezembro de 2024
            </p>
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-center mb-8 text-[#1a1a1a]">Compromisso com sua Privacidade</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-[#2196F3] bg-opacity-10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-7 h-7 text-[#2196F3]" />
                </div>
                <h3 className="mb-2 text-[#1a1a1a]">Dados Seguros</h3>
                <p className="text-gray-600 text-sm">
                  Usamos criptografia e medidas de segurança avançadas
                </p>
              </div>
              <div className="text-center">
                <div className="bg-[#FFC107] bg-opacity-20 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-7 h-7 text-[#1a1a1a]" />
                </div>
                <h3 className="mb-2 text-[#1a1a1a]">Transparência</h3>
                <p className="text-gray-600 text-sm">
                  Você sabe exatamente como seus dados são usados
                </p>
              </div>
              <div className="text-center">
                <div className="bg-[#2196F3] bg-opacity-10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-7 h-7 text-[#2196F3]" />
                </div>
                <h3 className="mb-2 text-[#1a1a1a]">Seu Controle</h3>
                <p className="text-gray-600 text-sm">
                  Você controla seus dados e pode deletá-los a qualquer momento
                </p>
              </div>
            </div>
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
                A privacidade dos nossos usuários é fundamental para o Autonomo Drive. Esta Política de Privacidade 
                descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais.
              </p>
              <p className="text-gray-600">
                Ao usar nossa Plataforma, você concorda com as práticas descritas nesta política. Se você não 
                concordar, por favor, não use nossos serviços.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">2. Informações que Coletamos</h2>
              
              <h3 className="mb-3 text-[#1a1a1a]">2.1 Informações Fornecidas por Você</h3>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-start gap-3 mb-3">
                  <Database className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Dados de Cadastro:</strong></p>
                    <ul className="space-y-1 text-gray-600 text-sm ml-4">
                      <li>• Nome completo</li>
                      <li>• Email</li>
                      <li>• Telefone</li>
                      <li>• Cidade/Estado</li>
                      <li>• Senha (armazenada de forma criptografada)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-start gap-3 mb-3">
                  <Database className="w-5 h-5 text-[#2196F3] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Informações de Instrutores:</strong></p>
                    <ul className="space-y-1 text-gray-600 text-sm ml-4">
                      <li>• Documentação profissional (CNH, certificados)</li>
                      <li>• Experiência e especialidades</li>
                      <li>• Preços e disponibilidade</li>
                      <li>• Informações bancárias (se aplicável)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h3 className="mb-3 text-[#1a1a1a]">2.2 Informações Coletadas Automaticamente</h3>
              <p className="text-gray-600 mb-4">
                Quando você usa nossa Plataforma, coletamos automaticamente:
              </p>
              <ul className="space-y-2 text-gray-600 ml-4">
                <li>• Endereço IP</li>
                <li>• Tipo de navegador e dispositivo</li>
                <li>• Páginas visitadas e tempo de permanência</li>
                <li>• Localização aproximada (baseada em IP)</li>
                <li>• Cookies e tecnologias similares</li>
              </ul>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">3. Como Usamos suas Informações</h2>
              <p className="text-gray-600 mb-4">
                Utilizamos suas informações para:
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] bg-opacity-20 p-2 rounded-lg flex-shrink-0">
                    <UserCheck className="w-5 h-5 text-[#1a1a1a]" />
                  </div>
                  <div>
                    <p className="text-gray-700 mb-1"><strong>Fornecer e Melhorar Serviços</strong></p>
                    <p className="text-gray-600 text-sm">
                      Criar e gerenciar sua conta, conectar alunos e instrutores, processar buscas e filtros
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#2196F3] bg-opacity-10 p-2 rounded-lg flex-shrink-0">
                    <Shield className="w-5 h-5 text-[#2196F3]" />
                  </div>
                  <div>
                    <p className="text-gray-700 mb-1"><strong>Segurança e Verificação</strong></p>
                    <p className="text-gray-600 text-sm">
                      Verificar identidade de instrutores, prevenir fraudes e garantir segurança da Plataforma
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] bg-opacity-20 p-2 rounded-lg flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-[#1a1a1a]" />
                  </div>
                  <div>
                    <p className="text-gray-700 mb-1"><strong>Comunicação</strong></p>
                    <p className="text-gray-600 text-sm">
                      Enviar notificações importantes, atualizações de serviço e suporte ao cliente
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#2196F3] bg-opacity-10 p-2 rounded-lg flex-shrink-0">
                    <Database className="w-5 h-5 text-[#2196F3]" />
                  </div>
                  <div>
                    <p className="text-gray-700 mb-1"><strong>Análise e Pesquisa</strong></p>
                    <p className="text-gray-600 text-sm">
                      Entender como os usuários usam a Plataforma para melhorar nossos serviços
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sharing Information */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">4. Compartilhamento de Informações</h2>
              <p className="text-gray-600 mb-4">
                Não vendemos suas informações pessoais. Podemos compartilhar suas informações apenas nas seguintes situações:
              </p>
              <div className="space-y-3">
                <div className="pl-4 border-l-4 border-[#FFC107]">
                  <p className="text-gray-700 mb-1"><strong>Entre Usuários</strong></p>
                  <p className="text-gray-600 text-sm">
                    Informações de perfil de instrutores são visíveis para alunos e vice-versa (informações públicas apenas)
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#2196F3]">
                  <p className="text-gray-700 mb-1"><strong>Prestadores de Serviço</strong></p>
                  <p className="text-gray-600 text-sm">
                    Com empresas que nos ajudam a operar a Plataforma (hospedagem, analytics, etc.)
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#FFC107]">
                  <p className="text-gray-700 mb-1"><strong>Requisitos Legais</strong></p>
                  <p className="text-gray-600 text-sm">
                    Quando exigido por lei, ordem judicial ou processo legal
                  </p>
                </div>
                <div className="pl-4 border-l-4 border-[#2196F3]">
                  <p className="text-gray-700 mb-1"><strong>Proteção de Direitos</strong></p>
                  <p className="text-gray-600 text-sm">
                    Para proteger nossos direitos, propriedade ou segurança, ou de nossos usuários
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">5. Segurança dos Dados</h2>
              <p className="text-gray-600 mb-4">
                Implementamos medidas técnicas e organizacionais para proteger suas informações:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Lock className="w-6 h-6 text-[#2196F3] mb-2" />
                  <p className="text-gray-700 text-sm mb-1"><strong>Criptografia</strong></p>
                  <p className="text-gray-600 text-xs">
                    Dados sensíveis são criptografados em trânsito e em repouso
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Shield className="w-6 h-6 text-[#2196F3] mb-2" />
                  <p className="text-gray-700 text-sm mb-1"><strong>Acesso Restrito</strong></p>
                  <p className="text-gray-600 text-xs">
                    Apenas funcionários autorizados têm acesso aos dados
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Database className="w-6 h-6 text-[#2196F3] mb-2" />
                  <p className="text-gray-700 text-sm mb-1"><strong>Backups Seguros</strong></p>
                  <p className="text-gray-600 text-xs">
                    Realizamos backups regulares em servidores seguros
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-[#2196F3] mb-2" />
                  <p className="text-gray-700 text-sm mb-1"><strong>Monitoramento</strong></p>
                  <p className="text-gray-600 text-xs">
                    Monitoramos sistemas para detectar atividades suspeitas
                  </p>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">6. Seus Direitos (LGPD)</h2>
              <p className="text-gray-600 mb-4">
                De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#1a1a1a] text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong className="text-gray-700">Acesso:</strong> Solicitar cópia de seus dados pessoais
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#1a1a1a] text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong className="text-gray-700">Correção:</strong> Atualizar ou corrigir informações imprecisas
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#1a1a1a] text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong className="text-gray-700">Exclusão:</strong> Solicitar a remoção de seus dados
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#1a1a1a] text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong className="text-gray-700">Portabilidade:</strong> Receber seus dados em formato estruturado
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFC107] w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#1a1a1a] text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong className="text-gray-700">Oposição:</strong> Opor-se ao processamento de seus dados
                  </p>
                </div>
              </div>
              <p className="text-gray-600 mt-4">
                Para exercer esses direitos, entre em contato conosco através do email{' '}
                <a href="mailto:privacidade@autonomodrive.com" className="text-[#2196F3] hover:underline">
                  privacidade@autonomodrive.com
                </a>
              </p>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">7. Cookies e Tecnologias Similares</h2>
              <p className="text-gray-600 mb-4">
                Usamos cookies e tecnologias similares para melhorar sua experiência na Plataforma. Você pode 
                gerenciar suas preferências de cookies através das configurações do seu navegador.
              </p>
              <p className="text-gray-600">
                Tipos de cookies que usamos: essenciais (necessários para o funcionamento), analytics (para 
                entender o uso da Plataforma) e preferências (para lembrar suas escolhas).
              </p>
            </div>

            {/* Data Retention */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">8. Retenção de Dados</h2>
              <p className="text-gray-600 mb-4">
                Mantemos suas informações pessoais apenas pelo tempo necessário para:
              </p>
              <ul className="space-y-2 text-gray-600 ml-4">
                <li>• Fornecer nossos serviços</li>
                <li>• Cumprir obrigações legais</li>
                <li>• Resolver disputas</li>
                <li>• Fazer cumprir nossos acordos</li>
              </ul>
              <p className="text-gray-600 mt-4">
                Quando você solicitar a exclusão de sua conta, removeremos seus dados dentro de 30 dias, 
                exceto informações que devemos reter por obrigação legal.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">9. Privacidade de Menores</h2>
              <p className="text-gray-600">
                Nossa Plataforma não é destinada a menores de 18 anos. Não coletamos intencionalmente informações 
                de menores. Se você é pai/mãe ou responsável e acredita que seu filho forneceu informações pessoais, 
                entre em contato conosco.
              </p>
            </div>

            {/* Changes to Policy */}
            <div className="mb-12">
              <h2 className="mb-4 text-[#1a1a1a]">10. Alterações nesta Política</h2>
              <p className="text-gray-600">
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre mudanças 
                significativas através de email ou aviso na Plataforma. A data da última atualização está 
                indicada no topo desta página.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-lg p-6 text-white">
              <h3 className="mb-3">Dúvidas sobre Privacidade?</h3>
              <p className="mb-4 text-blue-50">
                Se você tiver qualquer dúvida sobre esta Política de Privacidade ou sobre como tratamos seus dados:
              </p>
              <div className="space-y-2">
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:privacidade@autonomodrive.com" className="text-[#FFC107] hover:underline">
                    privacidade@autonomodrive.com
                  </a>
                </p>
                <p>
                  <strong>Telefone:</strong> (11) 9999-9999
                </p>
                <p>
                  <strong>Encarregado de Dados (DPO):</strong> dpo@autonomodrive.com
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => onNavigate('terms')}
              className="px-6 py-3 bg-white text-[#2196F3] border-2 border-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all"
            >
              Ver Termos de Uso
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
