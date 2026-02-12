import { Calendar, Clock, MapPin, Star, User, Mail, Phone, Award, CheckCircle, XCircle, BookOpen } from "lucide-react";
import { useState } from "react";
import { RatingModal } from "./RatingModal";

interface StudentProfileProps {
  onBack: () => void;
  onViewInstructor?: (instructorId: number) => void;
}

interface ScheduledClass {
  id: number;
  instructor: {
    name: string;
    photo: string;
    rating: number;
  };
  date: string;
  time: string;
  hours: number;
  price: number;
  status: "confirmed" | "completed" | "cancelled";
  location: string;
}

const mockStudent = {
  name: "João Silva",
  email: "joao.silva@email.com",
  phone: "(11) 98765-4321",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  memberSince: "Janeiro 2024",
  totalClasses: 12,
  completedClasses: 8,
  upcomingClasses: 2,
  cancelledClasses: 2,
};

const mockScheduledClasses: ScheduledClass[] = [
  {
    id: 1,
    instructor: {
      name: "Carlos Mendes",
      photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop",
      rating: 4.9,
    },
    date: "2024-12-28",
    time: "09:00 - 11:00",
    hours: 2,
    price: 180,
    status: "confirmed",
    location: "Zona Norte, São Paulo",
  },
  {
    id: 2,
    instructor: {
      name: "Ana Paula",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      rating: 5.0,
    },
    date: "2024-12-30",
    time: "14:00 - 15:00",
    hours: 1,
    price: 85,
    status: "confirmed",
    location: "Centro, São Paulo",
  },
  {
    id: 3,
    instructor: {
      name: "Ricardo Santos",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      rating: 4.7,
    },
    date: "2024-12-20",
    time: "16:00 - 18:00",
    hours: 2,
    price: 160,
    status: "completed",
    location: "Zona Sul, São Paulo",
  },
  {
    id: 4,
    instructor: {
      name: "Marina Costa",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
      rating: 4.8,
    },
    date: "2024-12-18",
    time: "10:00 - 11:00",
    hours: 1,
    price: 90,
    status: "completed",
    location: "Pinheiros, São Paulo",
  },
];

export function StudentProfile({ onBack, onViewInstructor }: StudentProfileProps) {
  const [activeTab, setActiveTab] = useState<"upcoming" | "history">("upcoming");
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedInstructorToRate, setSelectedInstructorToRate] = useState<string>("");

  const upcomingClasses = mockScheduledClasses.filter(c => c.status === "confirmed");
  const pastClasses = mockScheduledClasses.filter(c => c.status === "completed" || c.status === "cancelled");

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
      case "completed":
        return (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            Concluída
          </span>
        );
      case "cancelled":
        return (
          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm flex items-center gap-1">
            <XCircle className="w-4 h-4" />
            Cancelada
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFC107] to-[#ffcd38] text-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-4 px-4 py-2 bg-[#1a1a1a] text-white rounded-lg hover:bg-[#2a2a2a] transition-all"
          >
            ← Voltar
          </button>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <img
              src={mockStudent.photo}
              alt={mockStudent.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className="flex-1">
              <h1 className="text-[#1a1a1a] mb-2">{mockStudent.name}</h1>
              <div className="flex flex-wrap gap-4 text-[#1a1a1a]">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span>{mockStudent.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>{mockStudent.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>Membro desde {mockStudent.memberSince}</span>
                </div>
              </div>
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
                <BookOpen className="w-6 h-6 text-[#FFC107]" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total de Aulas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockStudent.totalClasses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Concluídas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockStudent.completedClasses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#2196F3]">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-[#2196F3]" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Próximas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockStudent.upcomingClasses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Canceladas</p>
                <p className="text-2xl text-[#1a1a1a]">{mockStudent.cancelledClasses}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-2 inline-flex gap-2">
          <button
            onClick={() => setActiveTab("upcoming")}
            className={`px-6 py-3 rounded-lg transition-all ${
              activeTab === "upcoming"
                ? "bg-[#FFC107] text-[#1a1a1a]"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Próximas Aulas ({upcomingClasses.length})
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-6 py-3 rounded-lg transition-all ${
              activeTab === "history"
                ? "bg-[#FFC107] text-[#1a1a1a]"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Histórico ({pastClasses.length})
          </button>
        </div>
      </div>

      {/* Classes List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="space-y-4">
          {activeTab === "upcoming" ? (
            upcomingClasses.length > 0 ? (
              upcomingClasses.map((classItem) => (
                <div
                  key={classItem.id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Instructor Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={classItem.instructor.photo}
                        alt={classItem.instructor.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-[#1a1a1a] mb-1">{classItem.instructor.name}</h3>
                        <div className="flex items-center gap-1 text-[#FFC107]">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm">{classItem.instructor.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Class Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-[#2196F3]" />
                        <span>{formatDate(classItem.date)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4 text-[#2196F3]" />
                        <span>{classItem.time} ({classItem.hours}h)</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-[#2196F3]" />
                        <span>{classItem.location}</span>
                      </div>
                    </div>

                    {/* Status and Price */}
                    <div className="flex flex-col items-end justify-between">
                      {getStatusBadge(classItem.status)}
                      <div className="text-right">
                        <p className="text-gray-600 text-sm">Valor</p>
                        <p className="text-2xl text-[#1a1a1a]">R$ {classItem.price}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {classItem.status === "confirmed" && (
                    <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                      <button 
                        onClick={() => onViewInstructor && onViewInstructor(1)}
                        className="flex-1 px-4 py-2 border-2 border-[#2196F3] text-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all"
                      >
                        Ver Detalhes
                      </button>
                      <button className="flex-1 px-4 py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                        Cancelar Aula
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-gray-600 mb-2">Nenhuma aula agendada</h3>
                <p className="text-gray-500">Procure instrutores e agende sua próxima aula!</p>
              </div>
            )
          ) : (
            pastClasses.map((classItem) => (
              <div
                key={classItem.id}
                className="bg-white rounded-xl shadow-lg p-6 opacity-90"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Instructor Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <img
                      src={classItem.instructor.photo}
                      alt={classItem.instructor.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-[#1a1a1a] mb-1">{classItem.instructor.name}</h3>
                      <div className="flex items-center gap-1 text-[#FFC107]">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm">{classItem.instructor.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Class Details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-[#2196F3]" />
                      <span>{formatDate(classItem.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4 text-[#2196F3]" />
                      <span>{classItem.time} ({classItem.hours}h)</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-[#2196F3]" />
                      <span>{classItem.location}</span>
                    </div>
                  </div>

                  {/* Status and Price */}
                  <div className="flex flex-col items-end justify-between">
                    {getStatusBadge(classItem.status)}
                    <div className="text-right">
                      <p className="text-gray-600 text-sm">Valor</p>
                      <p className="text-2xl text-[#1a1a1a]">R$ {classItem.price}</p>
                    </div>
                  </div>
                </div>

                {/* Rate Instructor (only for completed) */}
                {classItem.status === "completed" && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => {
                        setShowRatingModal(true);
                        setSelectedInstructorToRate(classItem.instructor.name);
                      }}
                      className="w-full px-4 py-2 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
                    >
                      Avaliar Instrutor
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {showRatingModal && (
        <RatingModal
          onClose={() => setShowRatingModal(false)}
          instructorName={selectedInstructorToRate}
          onSubmit={(rating, comment) => {
            console.log(`Avaliação: ${rating} estrelas`);
            console.log(`Comentário: ${comment}`);
            alert(`Avaliação enviada com sucesso! ${rating} estrelas para ${selectedInstructorToRate}`);
          }}
        />
      )}
    </div>
  );
}