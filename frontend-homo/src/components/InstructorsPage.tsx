import { Search, MapPin, Filter, SlidersHorizontal, Star } from 'lucide-react';
import { InstructorCard } from './InstructorCard';
import { useState } from 'react';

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

interface InstructorsPageProps {
  instructors: Instructor[];
  onOpenSignUp?: () => void;
  onViewProfile?: (instructor: Instructor) => void;
}

export function InstructorsPage({ instructors, onOpenSignUp, onViewProfile }: InstructorsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  // Estados do Brasil
  const states = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 
    'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  // Bairros de São Paulo (exemplo)
  const neighborhoods = [
    'Zona Norte', 'Zona Sul', 'Zona Leste', 'Zona Oeste', 'Centro',
    'Mooca', 'Tatuapé', 'Vila Mariana', 'Pinheiros', 'Itaim Bibi',
    'Morumbi', 'Santana', 'Penha', 'Ipiranga', 'Liberdade'
  ];

  // Get all unique specialties
  const allSpecialties = Array.from(
    new Set(instructors.flatMap(i => i.specialties))
  );

  // Filter instructors
  const filteredInstructors = instructors
    .filter(instructor => {
      const matchesSearch = instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           instructor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesState = stateFilter === '' || instructor.location.toLowerCase().includes(stateFilter.toLowerCase());
      const matchesNeighborhood = neighborhoodFilter === '' || instructor.location.toLowerCase().includes(neighborhoodFilter.toLowerCase());
      const matchesAvailable = !availableOnly || instructor.available;
      const matchesRating = instructor.rating >= minRating;
      const matchesSpecialty = selectedSpecialty === '' || instructor.specialties.includes(selectedSpecialty);
      
      return matchesSearch && matchesState && matchesNeighborhood && matchesAvailable && matchesRating && matchesSpecialty;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      if (sortBy === 'price') {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceA - priceB;
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="mb-4">Encontre Seu Instrutor Ideal</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Navegue por nossa lista completa de instrutores autônomos verificados e qualificados
          </p>
        </div>
      </section>

      {/* Search and Filters Section */}
      <section className="bg-white shadow-md sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome ou especialidade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
              />
            </div>

            {/* State Filter */}
            <div className="lg:w-48 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2196F3] focus:outline-none transition-colors appearance-none bg-white"
              >
                <option value="">Estado...</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Neighborhood Filter */}
            <div className="lg:w-48 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={neighborhoodFilter}
                onChange={(e) => setNeighborhoodFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2196F3] focus:outline-none transition-colors appearance-none bg-white"
              >
                <option value="">Bairro...</option>
                {neighborhoods.map(neighborhood => (
                  <option key={neighborhood} value={neighborhood}>{neighborhood}</option>
                ))}
              </select>
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 py-3 rounded-lg border-2 transition-all flex items-center gap-2 justify-center ${
                showFilters 
                  ? 'border-[#FFC107] bg-[#FFC107] text-[#1a1a1a]' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">Filtros</span>
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid md:grid-cols-4 gap-6">
                {/* Available Only */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-[#FFC107] focus:ring-[#FFC107]"
                    />
                    Apenas Disponíveis
                  </label>
                </div>

                {/* Min Rating */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Avaliação Mínima
                  </label>
                  <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none"
                  >
                    <option value="0">Todas</option>
                    <option value="4">4+ ★</option>
                    <option value="4.5">4.5+ ★</option>
                    <option value="4.8">4.8+ ★</option>
                  </select>
                </div>

                {/* Specialty */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Especialidade
                  </label>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none"
                  >
                    <option value="">Todas</option>
                    {allSpecialties.map(specialty => (
                      <option key={specialty} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Ordenar por
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-[#2196F3] focus:outline-none"
                  >
                    <option value="rating">Melhor Avaliação</option>
                    <option value="reviews">Mais Avaliações</option>
                    <option value="price">Menor Preço</option>
                  </select>
                </div>
              </div>

              {/* Clear Filters */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setStateFilter('');
                    setNeighborhoodFilter('');
                    setAvailableOnly(false);
                    setMinRating(0);
                    setSelectedSpecialty('');
                  }}
                  className="px-6 py-3 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
                >
                  Limpar Filtros
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-600">
                {filteredInstructors.length} instrutor{filteredInstructors.length !== 1 ? 'es' : ''} encontrado{filteredInstructors.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSearchTerm('Primeira Habilitação')}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-10 transition-all text-sm"
              >
                Primeira Habilitação
              </button>
              <button
                onClick={() => setSearchTerm('Direção Defensiva')}
                className="hidden sm:block px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#FFC107] hover:bg-[#FFC107] hover:bg-opacity-10 transition-all text-sm"
              >
                Direção Defensiva
              </button>
            </div>
          </div>

          {filteredInstructors.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredInstructors.map(instructor => (
                <InstructorCard key={instructor.id} instructor={instructor} onViewProfile={onViewProfile} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="mb-2 text-gray-700">Nenhum instrutor encontrado</h3>
              <p className="text-gray-500 mb-6">
                Tente ajustar seus filtros ou buscar por outros termos
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStateFilter('');
                  setNeighborhoodFilter('');
                  setAvailableOnly(false);
                  setMinRating(0);
                  setSelectedSpecialty('');
                }}
                className="px-6 py-3 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="mb-4 text-[#1a1a1a]">Não encontrou o que procura?</h2>
          <p className="text-gray-600 mb-6">
            Novos instrutores se cadastram diariamente. Crie uma conta para receber notificações.
          </p>
          <button className="px-8 py-4 bg-[#2196F3] text-white rounded-lg hover:bg-[#1976D2] transition-all" onClick={onOpenSignUp}>
            Criar Conta Gratuita
          </button>
        </div>
      </section>
    </div>
  );
}