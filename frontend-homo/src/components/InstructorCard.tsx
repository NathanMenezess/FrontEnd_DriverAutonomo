import { Star, MapPin, Clock, DollarSign, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import { ContactModal } from './ContactModal';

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

interface InstructorCardProps {
  instructor: Instructor;
  onViewProfile?: (instructor: Instructor) => void;
}

export function InstructorCard({ instructor, onViewProfile }: InstructorCardProps) {
  const [isContactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border border-gray-100">
      <div className="relative">
        <img
          src={instructor.photo}
          alt={instructor.name}
          className="w-full h-48 object-cover"
        />
        {instructor.available ? (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            Disponível
          </div>
        ) : (
          <div className="absolute top-3 right-3 bg-gray-500 text-white px-3 py-1 rounded-full text-sm">
            Ocupado
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-[#1a1a1a] mb-1">{instructor.name}</h3>
            <div className="flex items-center gap-1 text-[#FFC107]">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold">{instructor.rating}</span>
              <span className="text-gray-500 text-sm">({instructor.reviews} avaliações)</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin className="w-4 h-4 text-[#2196F3]" />
            <span>{instructor.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Clock className="w-4 h-4 text-[#2196F3]" />
            <span>{instructor.experience} de experiência</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <DollarSign className="w-4 h-4 text-[#2196F3]" />
            <span>{instructor.price}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Especialidades:</div>
          <div className="flex flex-wrap gap-2">
            {instructor.specialties.map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#FFC107] bg-opacity-10 text-[#1a1a1a] rounded-full text-xs"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setContactModalOpen(true)}
            className="flex-1 px-4 py-2 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Contatar
          </button>
          <button
            onClick={() => onViewProfile?.(instructor)}
            className="px-4 py-2 border-2 border-[#2196F3] text-[#2196F3] rounded-lg hover:bg-[#2196F3] hover:text-white transition-all"
          >
            Ver Perfil
          </button>
        </div>
      </div>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setContactModalOpen(false)}
        instructor={instructor}
      />
    </div>
  );
}