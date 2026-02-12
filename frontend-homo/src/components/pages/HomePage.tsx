import { Search, Star, Phone } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InstructorCard } from "../InstructorCard";
import { Hero } from "../Hero";
import { SearchBar } from "../SearchBar";
import { useAuth } from "../../contexts/AuthContext";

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

const mockInstructors: Instructor[] = [
  {
    id: 1,
    name: "Carlos Silva",
    photo:
      "https://images.unsplash.com/photo-1747171718343-727d2db7fe55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN0cnVjdG9yfGVufDF8fHx8MTc2NjMzMzcxNXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviews: 127,
    experience: "12 anos",
    location: "São Paulo, SP",
    price: "R$ 80/hora",
    specialties: [
      "Primeira Habilitação",
      "Direção Defensiva",
      "Estacionamento",
    ],
    available: true,
  },
  {
    id: 2,
    name: "Ana Rodrigues",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 94,
    experience: "8 anos",
    location: "Rio de Janeiro, RJ",
    price: "R$ 75/hora",
    specialties: [
      "Primeira Habilitação",
      "Reabilitação",
      "Aulas Noturnas",
    ],
    available: true,
  },
  {
    id: 3,
    name: "Roberto Santos",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    rating: 5.0,
    reviews: 156,
    experience: "15 anos",
    location: "Belo Horizonte, MG",
    price: "R$ 90/hora",
    specialties: [
      "Primeira Habilitação",
      "Direção Avançada",
      "Baliza",
    ],
    available: false,
  },
  {
    id: 4,
    name: "Juliana Costa",
    photo:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 82,
    experience: "6 anos",
    location: "Curitiba, PR",
    price: "R$ 70/hora",
    specialties: [
      "Primeira Habilitação",
      "Superar Medo",
      "Direção Urbana",
    ],
    available: true,
  },
  {
    id: 5,
    name: "Fernando Lima",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 113,
    experience: "10 anos",
    location: "Porto Alegre, RS",
    price: "R$ 85/hora",
    specialties: [
      "Primeira Habilitação",
      "Direção Defensiva",
      "Trânsito Intenso",
    ],
    available: true,
  },
  {
    id: 6,
    name: "Mariana Oliveira",
    photo:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 98,
    experience: "9 anos",
    location: "Brasília, DF",
    price: "R$ 80/hora",
    specialties: [
      "Primeira Habilitação",
      "Aulas para Mulheres",
      "Estacionamento",
    ],
    available: true,
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { setShowSignUp } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const filteredInstructors = mockInstructors.filter((instructor) => {
    const matchesSearch =
      instructor.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      instructor.specialties.some((s) =>
        s.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesLocation =
      locationFilter === "" ||
      instructor.location
        .toLowerCase()
        .includes(locationFilter.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const handleViewProfile = (instructor: Instructor) => {
    navigate(`/instrutor/${instructor.id}`, { state: { instructor } });
  };

  return (
    <>
      {/* Hero Section */}
      <Hero onNavigateToAbout={() => navigate("/sobre")} />

      {/* Como Funciona */}
      <section id="como-funciona" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-4 text-[#1a1a1a]">
            Como Funciona
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Encontrar seu instrutor ideal é fácil e rápido
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">1. Busque</h3>
              <p className="text-gray-600">
                Procure instrutores na sua região com filtros
                personalizados
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#2196F3] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">2. Compare</h3>
              <p className="text-gray-600">
                Veja avaliações, preços e especialidades de cada
                instrutor
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-[#1a1a1a]" />
              </div>
              <h3 className="mb-3 text-[#1a1a1a]">3. Conecte-se</h3>
              <p className="text-gray-600">
                Entre em contato e agende sua primeira aula
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
          />
        </div>
      </section>

      {/* Instructors List */}
      <section
        id="instrutores"
        className="py-16 bg-gray-50 pt-[30px] pr-[0px] pb-[64px] pl-[0px]"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center mb-4 text-[#1a1a1a]">
            Instrutores Disponíveis
          </h2>
          <p className="text-center text-gray-600 mb-12">
            {filteredInstructors.length} instrutor
            {filteredInstructors.length !== 1 ? "es" : ""} encontrado
            {filteredInstructors.length !== 1 ? "s" : ""}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInstructors.map((instructor) => (
              <InstructorCard
                key={instructor.id}
                instructor={instructor}
                onViewProfile={handleViewProfile}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#2196F3] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4">Você é um Instrutor Autônomo?</h2>
          <p className="mb-8 text-lg">
            Cadastre-se gratuitamente e conecte-se com alunos na sua
            região
          </p>
          <button
            onClick={() => setShowSignUp(true)}
            className="px-8 py-4 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all text-lg"
          >
            Cadastre-se como Instrutor
          </button>
        </div>
      </section>
    </>
  );
}

export { mockInstructors };
export type { Instructor };
