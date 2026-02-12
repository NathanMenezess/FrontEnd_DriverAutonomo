import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  locationFilter: string;
  setLocationFilter: (value: string) => void;
}

export function SearchBar({ searchTerm, setSearchTerm, locationFilter, setLocationFilter }: SearchBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-6 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou especialidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors"
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cidade ou Estado..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2196F3] focus:outline-none transition-colors"
          />
        </div>
      </div>
      <div className="flex gap-2 mt-4 flex-wrap">
        <button 
          onClick={() => setSearchTerm('Primeira Habilitação')}
          className="px-4 py-2 bg-gray-100 rounded-full hover:bg-[#FFC107] hover:text-[#1a1a1a] transition-all text-sm"
        >
          Primeira Habilitação
        </button>
        <button 
          onClick={() => setSearchTerm('Direção Defensiva')}
          className="px-4 py-2 bg-gray-100 rounded-full hover:bg-[#FFC107] hover:text-[#1a1a1a] transition-all text-sm"
        >
          Direção Defensiva
        </button>
        <button 
          onClick={() => setSearchTerm('Estacionamento')}
          className="px-4 py-2 bg-gray-100 rounded-full hover:bg-[#FFC107] hover:text-[#1a1a1a] transition-all text-sm"
        >
          Estacionamento
        </button>
        <button 
          onClick={() => setSearchTerm('Baliza')}
          className="px-4 py-2 bg-gray-100 rounded-full hover:bg-[#FFC107] hover:text-[#1a1a1a] transition-all text-sm"
        >
          Baliza
        </button>
      </div>
    </div>
  );
}
