import { Star, MapPin, Award, Clock, DollarSign, Calendar, Phone, Mail, ArrowLeft, CheckCircle, Heart, Share2, Flag } from "lucide-react";
import { useState } from "react";
import { BookingModal } from "./BookingModal";
import { ContactModal } from "./ContactModal";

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

interface InstructorProfileProps {
  instructor: Instructor;
  onClose: () => void;
}

const mockReviews = [
  {
    id: 1,
    studentName: "Maria Santos",
    rating: 5,
    date: "Há 2 semanas",
    comment: "Excelente instrutor! Muito paciente e didático. Consegui passar no exame de primeira graças às aulas."
  },
  {
    id: 2,
    studentName: "João Silva",
    rating: 5,
    date: "Há 1 mês",
    comment: "Profissional exemplar. Me ajudou a superar o medo de dirigir e hoje me sinto muito mais seguro no trânsito."
  },
  {
    id: 3,
    studentName: "Ana Costa",
    rating: 4,
    date: "Há 2 meses",
    comment: "Muito bom! Recomendo. As aulas são bem estruturadas e o preço é justo."
  }
];

const mockGallery = [
  "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop"
];

export function InstructorProfile({ instructor, onClose }: InstructorProfileProps) {
  const [isBookingModalOpen, setBookingModalOpen] = useState(false);
  const [isContactModalOpen, setContactModalOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Toast notification
    const message = !isFavorite ? "Instrutor adicionado aos favoritos!" : "Instrutor removido dos favoritos!";
    alert(message);
  };

  const handleShare = () => {
    // Copy profile link to clipboard
    const profileUrl = `${window.location.origin}/instrutor/${instructor.id}`;
    navigator.clipboard.writeText(profileUrl).then(() => {
      alert("Link do perfil copiado para a área de transferência!");
    }).catch(() => {
      alert("Erro ao copiar link. Tente novamente.");
    });
  };

  const handleReport = () => {
    if (confirm("Deseja reportar este instrutor? Nossa equipe irá analisar o caso.")) {
      alert("Obrigado pelo reporte. Nossa equipe irá analisar e entrar em contato se necessário.");
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="min-h-screen bg-white"
        onClick={(e) => e.stopPropagation()}
      >
      {/* Header com botão voltar */}
      <div className="bg-[#1a1a1a] text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={onClose}
            className="flex items-center gap-2 hover:text-[#FFC107] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </div>
      </div>

      {/* Hero Section com foto e informações principais */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Coluna Esquerda - Foto e Info Principal */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <img
                  src={instructor.photo}
                  alt={instructor.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h1 className="text-[#1a1a1a] mb-2">{instructor.name}</h1>
                
                <div className="flex items-center gap-1 mb-4">
                  <Star className="w-5 h-5 fill-[#FFC107] text-[#FFC107]" />
                  <span className="text-[#1a1a1a]">{instructor.rating}</span>
                  <span className="text-gray-500">({instructor.reviews} avaliações)</span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-[#2196F3]" />
                    <span>{instructor.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award className="w-4 h-4 text-[#FFC107]" />
                    <span>{instructor.experience} de experiência</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-[#1a1a1a]">{instructor.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2196F3]" />
                    <span className={instructor.available ? "text-green-600" : "text-red-600"}>
                      {instructor.available ? "Disponível" : "Indisponível"}
                    </span>
                  </div>
                </div>

                <button
                  className="w-full bg-[#FFC107] text-[#1a1a1a] py-3 rounded-lg hover:bg-[#ffcd38] transition-all mb-3"
                  onClick={() => setBookingModalOpen(true)}
                >
                  <Calendar className="w-5 h-5 inline mr-2" />
                  Agendar Aula
                </button>
                <button
                  className="w-full border-2 border-[#2196F3] text-[#2196F3] py-3 rounded-lg hover:bg-[#2196F3] hover:text-white transition-all"
                  onClick={() => setContactModalOpen(true)}
                >
                  <Phone className="w-5 h-5 inline mr-2" />
                  Entrar em Contato
                </button>

                {/* Ações Rápidas */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-[#1a1a1a] text-sm mb-3">Ações Rápidas</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={handleFavorite}
                      className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                        isFavorite 
                          ? 'border-red-500 bg-red-50 text-red-600' 
                          : 'border-gray-200 hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-10'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : ''}`} />
                      <span className="text-xs">{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
                    </button>
                    
                    <button
                      onClick={handleShare}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg border-2 border-gray-200 hover:border-[#2196F3] hover:bg-[#2196F3] hover:bg-opacity-10 transition-all"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="text-xs">Compartilhar</span>
                    </button>
                    
                    <button
                      onClick={handleReport}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 hover:text-red-600 transition-all"
                    >
                      <Flag className="w-5 h-5" />
                      <span className="text-xs">Reportar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Direita - Detalhes */}
            <div className="md:col-span-2 space-y-8">
              {/* Sobre */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-[#1a1a1a] mb-4">Sobre o Instrutor</h2>
                <p className="text-gray-600 leading-relaxed">
                  Instrutor profissional com {instructor.experience} de experiência no ensino de direção. 
                  Especializado em formar condutores seguros e confiantes. Utilizo métodos modernos de 
                  ensino e sempre priorizo a segurança e o conforto dos meus alunos. Tenho orgulho de 
                  ter ajudado centenas de pessoas a conquistarem sua habilitação e superarem o medo de dirigir.
                </p>
              </div>

              {/* Especialidades */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-[#1a1a1a] mb-4">Especialidades</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {instructor.specialties.map((specialty, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200"
                    >
                      <CheckCircle className="w-5 h-5 text-[#FFC107]" />
                      <span className="text-gray-700">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diferenciais */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-[#1a1a1a] mb-4">Diferenciais</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#FFC107] p-2 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-[#1a1a1a]" />
                    </div>
                    <div>
                      <h3 className="text-[#1a1a1a] mb-1">Veículo Próprio</h3>
                      <p className="text-gray-600 text-sm">Carro equipado com duplo comando</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-[#2196F3] p-2 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-[#1a1a1a] mb-1">Horários Flexíveis</h3>
                      <p className="text-gray-600 text-sm">Aulas de manhã, tarde e noite</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-[#FFC107] p-2 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-[#1a1a1a]" />
                    </div>
                    <div>
                      <h3 className="text-[#1a1a1a] mb-1">Primeira Aula Grátis</h3>
                      <p className="text-gray-600 text-sm">Conheça meu método sem compromisso</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-[#2196F3] p-2 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-[#1a1a1a] mb-1">Pacotes com Desconto</h3>
                      <p className="text-gray-600 text-sm">Economize contratando mais aulas</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Galeria */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-[#1a1a1a] mb-4">Galeria</h2>
                <div className="grid grid-cols-3 gap-4">
                  {mockGallery.map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`Galeria ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                    />
                  ))}
                </div>
              </div>

              {/* Avaliações */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-[#1a1a1a] mb-6">Avaliações dos Alunos</h2>
                
                {/* Estatísticas de Avaliação */}
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <div className="text-4xl text-[#1a1a1a] mb-1">{instructor.rating}</div>
                      <div className="flex items-center gap-1 justify-center mb-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.round(instructor.rating)
                                ? "fill-[#FFC107] text-[#FFC107]"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-gray-600 text-sm">{instructor.reviews} avaliações</div>
                    </div>
                    <div className="flex-1 ml-8 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-2">
                          <span className="text-sm text-gray-600 w-12">{stars} estrelas</span>
                          <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-[#FFC107] h-full"
                              style={{ width: `${stars === 5 ? 85 : stars === 4 ? 10 : 5}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 w-8">
                            {stars === 5 ? 85 : stars === 4 ? 10 : 5}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lista de Avaliações */}
                <div className="space-y-4">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-[#1a1a1a] mb-1">{review.studentName}</div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? "fill-[#FFC107] text-[#FFC107]"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-gray-500 text-sm">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Final */}
              <div className="bg-gradient-to-r from-[#FFC107] to-[#ffcd38] rounded-xl p-8 text-center">
                <h2 className="text-[#1a1a1a] mb-2">Pronto para Começar?</h2>
                <p className="text-[#1a1a1a] mb-6">
                  Agende sua primeira aula e dê o primeiro passo para conquistar sua habilitação!
                </p>
                <button
                  className="bg-[#1a1a1a] text-white px-8 py-3 rounded-lg hover:bg-[#2a2a2a] transition-all"
                  onClick={() => setBookingModalOpen(true)}
                >
                  Agendar Primeira Aula
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Agendamento */}
      {isBookingModalOpen && (
        <BookingModal
          onClose={() => setBookingModalOpen(false)}
          instructor={instructor}
        />
      )}

      {/* Modal de Contato */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setContactModalOpen(false)}
        instructor={instructor}
      />
      </div>
    </div>
  );
}