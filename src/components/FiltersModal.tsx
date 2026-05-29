import { useState } from "react";
import { 
  X, 
  Map, 
  Building, 
  Sparkles, 
  Check, 
  Layers, 
  CheckSquare, 
  Square,
  Search,
  School,
  Building2
} from "lucide-react";
import { InstitutionType } from "../types";

interface FiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentState: string;
  currentCity: string;
  currentTypes: InstitutionType[];
  onApplyFilters: (state: string, city: string, types: InstitutionType[]) => void;
}

export default function FiltersModal({
  isOpen,
  onClose,
  currentState,
  currentCity,
  currentTypes,
  onApplyFilters
}: FiltersModalProps) {
  const [tempState, setTempState] = useState(currentState);
  const [tempCity, setTempCity] = useState(currentCity);
  const [tempTypes, setTempTypes] = useState<InstitutionType[]>(currentTypes);

  if (!isOpen) return null;

  const handleToggleType = (type: InstitutionType) => {
    if (tempTypes.includes(type)) {
      setTempTypes(tempTypes.filter((t) => t !== type));
    } else {
      setTempTypes([...tempTypes, type]);
    }
  };

  const handleClear = () => {
    setTempState("");
    setTempCity("");
    setTempTypes([]);
  };

  const handleApply = () => {
    onApplyFilters(tempState, tempCity, tempTypes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#141313]/95 backdrop-blur-xl animate-fade-in text-[#e5e2e1] overflow-y-auto">
      
      {/* Top Header Navigation */}
      <header className="fixed top-0 w-full z-50 bg-[#141313]/85 backdrop-blur-md flex justify-between items-center px-4 md:px-8 h-16 border-b border-white/5 max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          <School className="text-white h-5 w-5" />
          <h1 className="text-lg font-bold text-white tracking-tight">Vestibular AI</h1>
        </div>
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-all cursor-pointer active:scale-90"
        >
          <X className="text-gray-400 hover:text-white" size={20} />
        </button>
      </header>

      {/* Main Form Elements Container */}
      <main className="flex-grow pt-24 pb-32 px-4 md:px-8 max-w-2xl mx-auto w-full space-y-6">
        
        {/* Animated header introduction */}
        <section className="space-y-2 mb-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">Filtros de Busca</h2>
          <p className="text-sm text-gray-400">
            Refine os resultados para encontrar a instituição ideal para sua carreira.
          </p>
        </section>

        {/* Filters Group Grid */}
        <div className="space-y-4">
          
          {/* State Selector option card */}
          <div className="bg-[#201f1f] rounded-2xl p-6 border border-white/5 shadow-md relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                <Map size={14} className="text-gray-400" />
                <span>ESTADO</span>
              </label>
            </div>
            <div className="relative">
              <select
                value={tempState}
                onChange={(e) => setTempState(e.target.value)}
                className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-4 px-4 text-sm text-white focus:ring-2 focus:ring-white/20 appearance-none transition-all cursor-pointer outline-none"
              >
                <option value="">Selecione um estado...</option>
                <option value="SP">São Paulo (SP)</option>
                <option value="RJ">Rio de Janeiro (RJ)</option>
                <option value="MG">Minas Gerais (MG)</option>
                <option value="PR">Paraná (PR)</option>
                <option value="RS">Rio Grande do Sul (RS)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                ▼
              </div>
            </div>
          </div>

          {/* City search input box card */}
          <div className="bg-[#201f1f] rounded-2xl p-6 border border-white/5 shadow-md">
            <label className="text-xs font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Building size={14} className="text-gray-400" />
              <span>CIDADE</span>
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                value={tempCity}
                onChange={(e) => setTempCity(e.target.value)}
                placeholder="Pesquise por cidade..."
                className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm text-white focus:ring-2 focus:ring-white/20 transition-all font-sans outline-none placeholder:text-gray-600"
              />
            </div>
            {/* Quick tags selection below search box */}
            <div className="mt-4 flex flex-wrap gap-2 select-none">
              {(["São Paulo", "Campinas", "Curitiba"] as const).map((city) => (
                <span
                  key={city}
                  onClick={() => setTempCity(city)}
                  className="bg-[#1c1b1b] text-xs font-semibold text-[#c4c7c8] px-3.5 py-1.5 rounded-full border border-white/5 hover:border-white/35 hover:text-white cursor-pointer transition-all"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Institution Type Module Selection list */}
          <div className="bg-[#201f1f] rounded-2xl p-6 border border-white/5 shadow-md">
            <label className="text-xs font-semibold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <Building2 size={14} className="text-gray-400" />
              <span>TIPO DE INSTITUIÇÃO</span>
            </label>
            <div className="space-y-3">
              
              {/* Federal check row */}
              <label
                onClick={() => handleToggleType(InstitutionType.FEDERAL)}
                className="flex items-center justify-between p-4 bg-[#1c1b1b] rounded-xl hover:bg-white/5 cursor-pointer transition-all select-none border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#201f1f] flex items-center justify-center shrink-0">
                    <Building size={18} className="text-gray-400" />
                  </div>
                  <span className="text-sm font-semibold text-[#e5e2e1]">Federais</span>
                </div>
                <div>
                  {tempTypes.includes(InstitutionType.FEDERAL) ? (
                    <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-black">
                      <Check size={14} className="stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-lg border border-white/25"></div>
                  )}
                </div>
              </label>

              {/* Estadual check row */}
              <label
                onClick={() => handleToggleType(InstitutionType.ESTADUAL)}
                className="flex items-center justify-between p-4 bg-[#1c1b1b] rounded-xl hover:bg-white/5 cursor-pointer transition-all select-none border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#201f1f] flex items-center justify-center shrink-0">
                    <Layers size={18} className="text-gray-400" />
                  </div>
                  <span className="text-sm font-semibold text-[#e5e2e1]">Estaduais</span>
                </div>
                <div>
                  {tempTypes.includes(InstitutionType.ESTADUAL) ? (
                    <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-black">
                      <Check size={14} className="stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-lg border border-white/25"></div>
                  )}
                </div>
              </label>

              {/* Private / Particular check row */}
              <label
                onClick={() => handleToggleType(InstitutionType.PARTICULAR)}
                className="flex items-center justify-between p-4 bg-[#1c1b1b] rounded-xl hover:bg-white/5 cursor-pointer transition-all select-none border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#201f1f] flex items-center justify-center shrink-0">
                    <School size={18} className="text-gray-400" />
                  </div>
                  <span className="text-sm font-semibold text-[#e5e2e1]">Particulares</span>
                </div>
                <div>
                  {tempTypes.includes(InstitutionType.PARTICULAR) ? (
                    <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-black">
                      <Check size={14} className="stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-lg border border-white/25"></div>
                  )}
                </div>
              </label>

            </div>
          </div>

          {/* Glowing Smart AI Context recommendation box */}
          <div className="relative overflow-hidden bg-[#1c1b1b] rounded-2xl p-6 border border-[#D17FFF]/20 shadow-2xl space-y-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D17FFF]/10 to-[#7BAAF7]/10 blur-xl pointer-events-none rounded-full"></div>
            <div className="flex items-start gap-3 relative z-10 text-[#e5e2e1]">
              <Sparkles className="text-[#D17FFF] shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-bold text-sm text-white">Sugestão do Assistente AI</h4>
                <p className="text-xs text-[#c4c7c8] leading-relaxed mt-1">
                  Com base no seu perfil, recomendamos focar em instituições Estaduais em São Paulo (como USP e UNICAMP) para maximizar suas altas chances de decolagem acadêmica!
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky Bottom Actions footer area */}
      <footer className="fixed bottom-0 w-full z-50 bg-[#0e0e0e]/90 backdrop-blur-2xl border-t border-white/5 h-20 flex items-center px-4 left-0 right-0">
        <div className="w-full flex gap-4 max-w-2xl mx-auto">
          <button
            onClick={handleClear}
            className="flex-1 py-4 text-xs font-bold text-[#c4c7c8] hover:text-white bg-transparent border-none cursor-pointer transition-colors"
          >
            Limpar
          </button>
          <button
            onClick={handleApply}
            className="flex-[2.5] bg-white text-[#2f3131] font-bold text-xs py-4 rounded-full shadow-lg hover:bg-white/95 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            Aplicar Filtros
          </button>
        </div>
      </footer>
    </div>
  );
}
