import { Calendar, Clock, MapPin, Star, User, Mail, Phone, DollarSign, TrendingUp, Users, CheckCircle, Settings, Award, CalendarDays, TrendingDown, X } from "lucide-react";
import { useState } from "react";

interface InstructorDashboardProps {
  onBack: () => void;
}

interface UpcomingClass {
  id: number;
  student: {
    name: string;
    photo: string;
  };
  date: string;
  time: string;
  hours: number;
  price: number;
  location: string;
  status: "confirmed" | "pending";
}

const mockInstructor = {
  name: "Carlos Mendes",
  email: "carlos.mendes@email.com",
  phone: "(11) 98765-1234",
  photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop",
  rating: 4.9,
  reviews: 127,
  experience: "8 anos",
  location: "Zona Norte, São Paulo",
  specialties: ["Primeira Habilitação", "Direção Defensiva", "Baliza"],
  memberSince: "Março 2016",
  totalStudents: 156,
  activeStudents: 12,
  completedClasses: 1240,
  upcomingClasses: 5,
  monthlyEarnings: 4850,
  availability: true,
};

const mockUpcomingClasses: UpcomingClass[] = [
  {
    id: 1,
    student: {
      name: "João Silva",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    date: "2024-12-28",
    time: "09:00 - 11:00",
    hours: 2,
    price: 180,
    location: "Zona Norte, São Paulo",
    status: "confirmed",
  },
  {
    id: 2,
    student: {
      name: "Maria Santos",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    date: "2024-12-28",
    time: "14:00 - 16:00",
    hours: 2,
    price: 180,
    location: "Zona Norte, São Paulo",
    status: "confirmed",
  },
  {
    id: 3,
    student: {
      name: "Pedro Costa",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    date: "2024-12-29",
    time: "10:00 - 11:00",
    hours: 1,
    price: 90,
    location: "Centro, São Paulo",
    status: "pending",
  },
  {
    id: 4,
    student: {
      name: "Ana Paula",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    date: "2024-12-30",
    time: "15:00 - 17:00",
    hours: 2,
    price: 180,
    location: "Zona Norte, São Paulo",
    status: "confirmed",
  },
  {
    id: 5,
    student: {
      name: "Lucas Oliveira",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    },
    date: "2024-12-31",
    time: "09:00 - 10:00",
    hours: 1,
    price: 90,
    location: "Zona Norte, São Paulo",
    status: "confirmed",
  },
];

export function InstructorDashboard({ onBack }: InstructorDashboardProps) {
  const [isAvailable, setIsAvailable] = useState(mockInstructor.availability);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [showFinanceModal, setShowFinanceModal] = useState(false);
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            Confirmada
          </span>
        );
      case "pending":
        return (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Pendente
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2196F3] to-[#42a5f5] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-4 px-4 py-2 bg-white text-[#2196F3] rounded-lg hover:bg-gray-100 transition-all"
          >
            ← Voltar
          </button>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <img
                src={mockInstructor.photo}
                alt={mockInstructor.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                <Award className="w-6 h-6 text-[#FFC107]" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-white">{mockInstructor.name}</h1>
                <div className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                  <div className="flex items-center gap-0.5">
                    <Star className="w-4 h-4 text-[#FFC107] fill-[#FFC107]" />
                  </div>
                  <span className="text-[rgb(0,0,0)] ml-1">{mockInstructor.rating}</span>
                  <span className="text-[rgb(0,0,0)] text-sm">({mockInstructor.reviews})</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-white mb-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span>{mockInstructor.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>{mockInstructor.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{mockInstructor.location}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 rounded-[-2px] text-left mx-[0px] my-[5px] mt-[0px] mr-[0px] mb-[5px] ml-[0px]">
                {mockInstructor.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-[#FFC107] text-[#1a1a1a] rounded-full text-sm font-medium shadow-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button className="px-6 py-3 bg-white text-[#2196F3] rounded-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Editar Perfil
              </button>
              <button
                onClick={() => setIsAvailable(!isAvailable)}
                className={`px-6 py-3 rounded-lg transition-all flex items-center gap-2 ${
                  isAvailable
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "bg-gray-500 text-white hover:bg-gray-600"
                }`}
              >
                {isAvailable ? "✓ Disponível" : "✗ Indisponível"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#FFC107]">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#FFC107] bg-opacity-10 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Ganhos do Mês</p>
                <p className="text-2xl text-[#1a1a1a]">
                  R$ {mockInstructor.monthlyEarnings}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#2196F3]">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-[#2196F3]" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Alunos Ativos</p>
                <p className="text-2xl text-[#1a1a1a]">{mockInstructor.activeStudents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Aulas Concluídas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockInstructor.completedClasses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Próximas Aulas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockInstructor.upcomingClasses}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Classes */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-[#1a1a1a] mb-6">Próximas Aulas</h2>
              <div className="space-y-4">
                {mockUpcomingClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={classItem.student.photo}
                        alt={classItem.student.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-[#1a1a1a] text-lg">{classItem.student.name}</h3>
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                              <Calendar className="w-4 h-4 text-[#2196F3]" />
                              <span>{formatDate(classItem.date)}</span>
                            </div>
                          </div>
                          {getStatusBadge(classItem.status)}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-[#2196F3]" />
                            <span>{classItem.time} ({classItem.hours}h)</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-[#2196F3]" />
                            <span>{classItem.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-[#FFC107]" />
                            <span>R$ {classItem.price}</span>
                          </div>
                        </div>
                        {classItem.status === "pending" && (
                          <div className="flex gap-2 mt-3">
                            <button className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-sm">
                              Aceitar
                            </button>
                            <button className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all text-sm">
                              Recusar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-[#1a1a1a] mb-4">Estatísticas Rápidas</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Taxa de Aprovação</span>
                  </div>
                  <span className="text-[#1a1a1a]">92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#FFC107]" />
                    <span className="text-gray-600">Avaliação Média</span>
                  </div>
                  <span className="text-[#1a1a1a]">{mockInstructor.rating}/5.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#2196F3]" />
                    <span className="text-gray-600">Total de Alunos</span>
                  </div>
                  <span className="text-[#1a1a1a]">{mockInstructor.totalStudents}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-500" />
                    <span className="text-gray-600">Experiência</span>
                  </div>
                  <span className="text-[#1a1a1a]">{mockInstructor.experience}</span>
                </div>
              </div>
            </div>

            {/* Recent Reviews */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-[#1a1a1a] mb-4">Avaliações Recentes</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-[#FFC107] pl-3">
                  <div className="flex items-center gap-1 text-[#FFC107] mb-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-sm text-gray-600">"Excelente instrutor! Muito paciente e didático."</p>
                  <p className="text-xs text-gray-400 mt-1">- Maria Santos</p>
                </div>
                <div className="border-l-4 border-[#FFC107] pl-3">
                  <div className="flex items-center gap-1 text-[#FFC107] mb-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-sm text-gray-600">"Aprendi muito rápido com suas aulas práticas."</p>
                  <p className="text-xs text-gray-400 mt-1">- João Silva</p>
                </div>
                <div className="border-l-4 border-[#FFC107] pl-3">
                  <div className="flex items-center gap-1 text-[#FFC107] mb-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4" />
                  </div>
                  <p className="text-sm text-gray-600">"Ótimo profissional, recomendo!"</p>
                  <p className="text-xs text-gray-400 mt-1">- Pedro Costa</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-[#FFC107] to-[#ffcd38] rounded-xl shadow-lg p-6">
              <h3 className="text-[#1a1a1a] mb-4">Ações Rápidas</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setShowAvailabilityModal(true)}
                  className="w-full px-4 py-3 bg-white text-[#1a1a1a] rounded-lg hover:bg-gray-100 transition-all text-left flex items-center gap-2"
                >
                  <CalendarDays className="w-5 h-5" />
                  Gerenciar Disponibilidade
                </button>
                <button 
                  onClick={() => setShowFinanceModal(true)}
                  className="w-full px-4 py-3 bg-white text-[#1a1a1a] rounded-lg hover:bg-gray-100 transition-all text-left flex items-center gap-2"
                >
                  <DollarSign className="w-5 h-5" />
                  Ver Relatório Financeiro
                </button>
                <button 
                  onClick={() => setShowStudentsModal(true)}
                  className="w-full px-4 py-3 bg-white text-[#1a1a1a] rounded-lg hover:bg-gray-100 transition-all text-left flex items-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Meus Alunos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Disponibilidade */}
      {showAvailabilityModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-[#1a1a1a]">Gerenciar Disponibilidade</h2>
              <button onClick={() => setShowAvailabilityModal(false)}>
                <X className="w-6 h-6 text-gray-500 hover:text-red-500 transition-colors" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Configure seus horários disponíveis para receber solicitações de aulas.
              </p>
              
              <div className="space-y-4">
                {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map((dia, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input 
                          type="checkbox" 
                          defaultChecked={index < 5}
                          className="w-5 h-5 text-[#2196F3] rounded"
                        />
                        <span className="text-[#1a1a1a]">{dia}</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-3 ml-8">
                      <div>
                        <label className="text-sm text-gray-600 block mb-1">Início</label>
                        <input 
                          type="time" 
                          defaultValue="08:00"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#2196F3] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600 block mb-1">Fim</label>
                        <input 
                          type="time" 
                          defaultValue="18:00"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#2196F3] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 bg-[#2196F3] text-white py-3 rounded-lg hover:bg-[#1976D2] transition-all">
                Salvar Disponibilidade
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Relatório Financeiro */}
      {showFinanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-[#1a1a1a]">Relatório Financeiro</h2>
              <button onClick={() => setShowFinanceModal(false)}>
                <X className="w-6 h-6 text-gray-500 hover:text-red-500 transition-colors" />
              </button>
            </div>
            <div className="p-6">
              {/* Cards de Resumo */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm opacity-90">Receita do Mês</span>
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <p className="text-3xl">R$ 4.850</p>
                  <p className="text-sm opacity-75 mt-1">+12% vs mês anterior</p>
                </div>
                
                <div className="bg-gradient-to-br from-[#2196F3] to-[#42a5f5] text-white rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm opacity-90">Total de Aulas</span>
                    <Calendar className="w-5 h-5" />
                  </div>
                  <p className="text-3xl">54</p>
                  <p className="text-sm opacity-75 mt-1">Este mês</p>
                </div>
                
                <div className="bg-gradient-to-br from-[#FFC107] to-[#ffcd38] text-[#1a1a1a] rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm opacity-90">Ticket Médio</span>
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <p className="text-3xl">R$ 90</p>
                  <p className="text-sm opacity-75 mt-1">Por aula</p>
                </div>
              </div>

              {/* Histórico de Transações */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-[#1a1a1a] mb-4">Últimas Transações</h3>
                <div className="space-y-3">
                  {[
                    { aluno: 'João Silva', data: '24/12/2024', valor: 180, status: 'Recebido' },
                    { aluno: 'Maria Santos', data: '23/12/2024', valor: 180, status: 'Recebido' },
                    { aluno: 'Pedro Costa', data: '22/12/2024', valor: 90, status: 'Pendente' },
                    { aluno: 'Ana Paula', data: '21/12/2024', valor: 180, status: 'Recebido' },
                    { aluno: 'Lucas Oliveira', data: '20/12/2024', valor: 90, status: 'Recebido' },
                  ].map((transacao, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[#1a1a1a]">{transacao.aluno}</p>
                        <p className="text-sm text-gray-500">{transacao.data}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#1a1a1a]">R$ {transacao.valor}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          transacao.status === 'Recebido' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {transacao.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="px-6 py-3 bg-[#2196F3] text-white rounded-lg hover:bg-[#1976D2] transition-all">
                  Exportar Relatório
                </button>
                <button className="px-6 py-3 border-2 border-[#2196F3] text-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all">
                  Ver Histórico Completo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Meus Alunos */}
      {showStudentsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-[#1a1a1a]">Meus Alunos</h2>
              <button onClick={() => setShowStudentsModal(false)}>
                <X className="w-6 h-6 text-gray-500 hover:text-red-500 transition-colors" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-6 flex gap-4">
                <input
                  type="text"
                  placeholder="Buscar aluno..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-[#2196F3] focus:outline-none"
                />
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:border-[#2196F3] focus:outline-none">
                  <option>Todos os Status</option>
                  <option>Ativos</option>
                  <option>Inativos</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { 
                    nome: 'João Silva', 
                    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                    aulas: 12,
                    progresso: 75,
                    status: 'Ativo',
                    proximaAula: '28/12/2024'
                  },
                  { 
                    nome: 'Maria Santos', 
                    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
                    aulas: 8,
                    progresso: 50,
                    status: 'Ativo',
                    proximaAula: '28/12/2024'
                  },
                  { 
                    nome: 'Pedro Costa', 
                    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
                    aulas: 15,
                    progresso: 90,
                    status: 'Ativo',
                    proximaAula: '29/12/2024'
                  },
                  { 
                    nome: 'Ana Paula', 
                    foto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
                    aulas: 5,
                    progresso: 30,
                    status: 'Ativo',
                    proximaAula: '30/12/2024'
                  },
                  { 
                    nome: 'Lucas Oliveira', 
                    foto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
                    aulas: 20,
                    progresso: 100,
                    status: 'Concluído',
                    proximaAula: '-'
                  },
                  { 
                    nome: 'Carla Souza', 
                    foto: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
                    aulas: 3,
                    progresso: 20,
                    status: 'Ativo',
                    proximaAula: '02/01/2025'
                  },
                ].map((aluno, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={aluno.foto}
                        alt={aluno.nome}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-[#1a1a1a] mb-1">{aluno.nome}</h3>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            aluno.status === 'Ativo' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {aluno.status}
                          </span>
                          <span className="text-sm text-gray-500">{aluno.aulas} aulas</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progresso</span>
                        <span className="text-[#1a1a1a]">{aluno.progresso}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-[#2196F3] h-2 rounded-full transition-all"
                          style={{ width: `${aluno.progresso}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Próxima aula:</span>
                      <span className="text-[#1a1a1a]">{aluno.proximaAula}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <button className="px-3 py-2 bg-[#2196F3] text-white rounded-lg hover:bg-[#1976D2] transition-all text-sm">
                        Ver Histórico
                      </button>
                      <button className="px-3 py-2 border border-[#2196F3] text-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all text-sm">
                        Contatar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}