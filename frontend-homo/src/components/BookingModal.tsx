import { X, Calendar, Clock, DollarSign, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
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

interface BookingModalProps {
  instructor: Instructor;
  onClose: () => void;
}

const availableTimeSlots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export function BookingModal({ instructor, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Função para gerar dias do calendário
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Adicionar dias vazios do início
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Adicionar dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const days = getDaysInMonth();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTimes([]); // Reset times when date changes
  };

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTimes.length > 0) {
      setShowConfirmation(true);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  // Extrair valor numérico do preço (assume formato "R$ XX/hora")
  const pricePerHour = parseFloat(instructor.price.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
  const totalPrice = pricePerHour * selectedTimes.length;

  if (showConfirmation) {
    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-2xl max-w-md w-full p-8 text-center animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-[#1a1a1a] mb-3">Aula Agendada!</h2>
          <p className="text-gray-600 mb-6">
            Sua aula com <strong>{instructor.name}</strong> foi agendada com sucesso para:
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-[#2196F3]" />
              <span className="text-[#1a1a1a]">
                {selectedDate && formatDate(selectedDate)}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-5 h-5 text-[#FFC107]" />
              <span className="text-[#1a1a1a]">{selectedTimes.join(", ")}</span>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            Você receberá uma confirmação por e-mail com todos os detalhes da aula.
          </p>
          <button
            onClick={onClose}
            className="w-full bg-[#FFC107] text-[#1a1a1a] py-3 rounded-lg hover:bg-[#ffcd38] transition-all"
          >
            Fechar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full my-8 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-[#1a1a1a]">Agendar Aula</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          {/* Informações do Instrutor */}
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg mb-6">
            <img
              src={instructor.photo}
              alt={instructor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h3 className="text-[#1a1a1a] mb-1">{instructor.name}</h3>
              <p className="text-gray-600 text-sm">{instructor.location}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-[#FFC107] mb-1">
                <DollarSign className="w-5 h-5" />
                <span className="text-[#1a1a1a]">{instructor.price}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Calendário */}
            <div>
              <h3 className="text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#2196F3]" />
                Selecione a Data
              </h3>
              
              {/* Navegação do Mês */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={handlePreviousMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  disabled={
                    currentMonth.getMonth() === today.getMonth() &&
                    currentMonth.getFullYear() === today.getFullYear()
                  }
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[#1a1a1a]">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Grade do Calendário */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                  <div key={day} className="text-center text-sm text-gray-600 py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const isPast = day < today;
                  const isSelected =
                    selectedDate &&
                    day.getDate() === selectedDate.getDate() &&
                    day.getMonth() === selectedDate.getMonth() &&
                    day.getFullYear() === selectedDate.getFullYear();

                  return (
                    <button
                      key={index}
                      onClick={() => !isPast && handleDateSelect(day)}
                      disabled={isPast}
                      className={`aspect-square rounded-lg flex items-center justify-center transition-all ${
                        isPast
                          ? "text-gray-300 cursor-not-allowed"
                          : isSelected
                          ? "bg-[#FFC107] text-[#1a1a1a]"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horários */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#1a1a1a] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#FFC107]" />
                  Selecione o Horário
                </h3>
              </div>
              
              {selectedDate && (
                <div className="mb-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-gray-700">
                    💡 Você pode selecionar <strong>múltiplos horários</strong> para uma aula mais longa
                  </p>
                </div>
              )}
              
              {!selectedDate ? (
                <div className="text-center py-12 text-gray-400">
                  <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Selecione uma data primeiro</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                  {availableTimeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => {
                        if (selectedTimes.includes(time)) {
                          setSelectedTimes(selectedTimes.filter(t => t !== time));
                        } else {
                          setSelectedTimes([...selectedTimes, time]);
                        }
                      }}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        selectedTimes.includes(time)
                          ? "border-[#FFC107] bg-[#FFC107] bg-opacity-10 text-[#1a1a1a]"
                          : "border-gray-200 hover:border-[#2196F3] text-gray-700"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
              
              {selectedTimes.length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-[#2196F3]">
                    ✓ {selectedTimes.length} {selectedTimes.length === 1 ? "horário selecionado" : "horários selecionados"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Resumo e Confirmação */}
          {selectedDate && selectedTimes.length > 0 && (
            <div className="mt-6 bg-gradient-to-r from-[#FFC107] to-[#ffcd38] p-6 rounded-lg">
              <h3 className="text-[#1a1a1a] mb-3">Resumo do Agendamento</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-[#1a1a1a]">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(selectedDate)}</span>
                </div>
                <div className="flex items-center gap-2 text-[#1a1a1a]">
                  <Clock className="w-4 h-4" />
                  <span>{selectedTimes.length} {selectedTimes.length === 1 ? "hora" : "horas"} - {selectedTimes.join(", ")}</span>
                </div>
                <div className="border-t border-[#1a1a1a] border-opacity-20 pt-2 mt-2">
                  <div className="flex items-center justify-between text-[#1a1a1a]">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>Valor por hora:</span>
                    </div>
                    <span>{instructor.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#1a1a1a] mt-2">
                    <span>Total ({selectedTimes.length}h):</span>
                    <span className="text-lg">R$ {totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleConfirmBooking}
                className="w-full bg-[#1a1a1a] text-white py-3 rounded-lg hover:bg-[#2a2a2a] transition-all"
              >
                Confirmar Agendamento
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}