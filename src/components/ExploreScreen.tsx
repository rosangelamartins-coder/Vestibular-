import React, { useState } from "react";
import { 
  Search, 
  Map, 
  Building, 
  ChevronRight, 
  Terminal, 
  Stethoscope, 
  Gavel, 
  ArrowRight,
  Code2,
  Bookmark,
  Heart,
  Sparkles,
  ArrowLeft,
  MapPin,
  GraduationCap
} from "lucide-react";
import { UniversityCourse, InstitutionType } from "../types";

interface ExploreScreenProps {
  courses: UniversityCourse[];
  onSelectCourse: (courseId: string) => void;
  onSelectCategory: (category: InstitutionType | null) => void;
  onOpenFilters: () => void;
  onQuickSearch: (term: string) => void;
  bookmarks: string[];
  onToggleBookmark: (courseId: string) => void;
}

const getUniversityLogo = (uniName: string) => {
  if (uniName === "USP") {
    return "https://lh3.googleusercontent.com/aida-public/AB6AXuCHbBmXCzN-el3vAOp3gt9yud-TEyCi3oMQBN1osJY4PQwMr3OMxVFqLt74y3sPCyOqV9wRT7KCK9G1urb0GTOpJIA6RuasHJy3EeCSy-V0JcgjZq3BD4FYuErdWXT8ojbj8sLgEPo8M-wYWk9SYqJZwcZbCUpzIvwWik2WuC_TSXANoGtmhyDdXU5xiZyCIbH5dfm6Fp48H-fYIxz5C1VRsUtBmHQt98377fCkbU4qlZoFr4A5ZbMfM_tEAb-0jHb7JApfrklvkUSZ";
  }
  if (uniName === "UNICAMP") {
    return "https://lh3.googleusercontent.com/aida-public/AB6AXuBOg6EikIOZ4Wn9ffkSOLlIZH-8zcAad5vCSJAJT3wp9Oh1lQfMg3G-wldBJ21Oegv_jb9iRdZTZo7cXBq1tTRgF81qjtsCcObeaDrPeL919ReSajST5-zL0k0UFSvnV-c0pznoKgmimgMRLMQgU1i9a2G3YS_n7sYJGt8Pj-bZIUVhoblnl3Fiv3BwZvVEkFq_vYqLhemC2Um7WneSxRgUDjDngOLkbqs-v3z0tWJ0530M3ZWRDGgYztrjekQiyNm3F80Yk6wJ95Td";
  }
  if (uniName === "UFRJ") {
    return "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400";
  }
  if (uniName === "UNESP") {
    return "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=400";
  }
  if (uniName === "UFMG") {
    return "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400";
  }
  // PUC-SP
  return "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=400";
};

export default function ExploreScreen({
  courses,
  onSelectCourse,
  onSelectCategory,
  onOpenFilters,
  onQuickSearch,
  bookmarks,
  onToggleBookmark
}: ExploreScreenProps) {
  const [searchVal, setSearchVal] = useState("");
  const [activeTypeTab, setActiveTypeTab] = useState<"Todas" | "Estaduais" | "Federais" | "Particulares">("Todas");
  
  // New States for AI Search results directly on Explore screen
  const [searchResults, setSearchResults] = useState<Array<{ id: string, relevanceScore: number, aiReason: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTriggered, setSearchTriggered] = useState(false);

  const handleAISearch = async (queryStr: string) => {
    if (!queryStr.trim()) return;
    setIsSearching(true);
    setSearchTriggered(true);
    try {
      const response = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryStr }),
      });
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data.matches || []);
      } else {
        runLocalFallback(queryStr);
      }
    } catch (e) {
      console.error(e);
      runLocalFallback(queryStr);
    } finally {
      setIsSearching(false);
    }
  };

  const runLocalFallback = (term: string) => {
    const norm = term.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    const courseKeys = [
      { id: "usp-medicina", keys: ["medicina", "medico", "saude", "doutor", "hospital", "usp", "sao paulo", "sp", "salvar vidas"], desc: "Medicina na USP oferece o maior complexo para prática médica de ponta." },
      { id: "unicamp-computacao", keys: ["computacao", "computador", "engenharia", "programador", "software", "tecnologia", "desenvolvedor", "codigo", "unicamp", "campinas"], desc: "Conecta você às maiores Big Techs e institutos de computação de Campinas." },
      { id: "ufrj-direito", keys: ["direito", "lei", "advogado", "magistratura", "juiz", "juridico", "humanas", "ufrj", "rio de janeiro"], desc: "Ideal para carreiras jurídicas de elite e magistratura no Rio de Janeiro." },
      { id: "unesp-veterinaria", keys: ["veterinaria", "animais", "vunesp", "unesp", "botucatu", "sp", "agro", "rural"], desc: "Medicina Veterinária na UNESP Botucatu é referência máxima em saúde animal." },
      { id: "ufmg-psicologia", keys: ["psicologia", "psicologo", "saude mental", "comportamento", "mente", "ufmg", "belo horizonte"], desc: "Referência no estudo do comportamento humano e neuropsicologia." },
      { id: "pucsp-jornalismo", keys: ["jornalismo", "comunicacao", "imprensa", "midia", "redacao", "noticias", "puc", "sao paulo"], desc: "Excelente para mídias digitais e jornalismo investigativo ético paulista." }
    ];

    const fuzzy = courseKeys.map(item => {
      let score = 0;
      if (item.id.includes(norm)) score += 80;
      item.keys.forEach(k => {
        if (norm.includes(k) || k.includes(norm)) score += 25;
      });
      return {
        id: item.id,
        relevanceScore: Math.min(100, score),
        aiReason: item.desc
      };
    }).filter(m => m.relevanceScore > 0)
      .sort((a,b) => b.relevanceScore - a.relevanceScore);

    setSearchResults(fuzzy);
  };

  const handleClearSearch = () => {
    setSearchVal("");
    setSearchResults([]);
    setSearchTriggered(false);
    setIsSearching(false);
  };

  const handleTypeTabClick = (tab: "Todas" | "Estaduais" | "Federais" | "Particulares") => {
    setActiveTypeTab(tab);
    if (tab === "Todas") {
      onSelectCategory(null);
    } else if (tab === "Estaduais") {
      onSelectCategory(InstitutionType.ESTADUAL);
    } else if (tab === "Federais") {
      onSelectCategory(InstitutionType.FEDERAL);
    } else if (tab === "Particulares") {
      onSelectCategory(InstitutionType.PARTICULAR);
    }
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans pt-20 pb-28 select-none">
      <main className="px-4 sm:px-6 md:px-8 max-w-4xl mx-auto space-y-8">
        
        {/* Search Bento Section */}
        <section className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#D17FFF] to-[#7BAAF7] rounded-3xl blur opacity-10 group-focus-within:opacity-30 transition duration-500"></div>
          <div className="relative bg-[#1c1b1b] p-6 rounded-3xl border border-white/5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles size={16} className="text-[#D17FFF] animate-pulse" />
              Busca Inteligente por Voz ou Texto
            </h3>
            
            <form 
              onSubmit={(e) => { 
                e.preventDefault(); 
                if (searchVal.trim()) {
                  handleAISearch(searchVal);
                }
              }} 
              className="flex items-center gap-2"
            >
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Ex: Como salvar vidas, programar robôs, advogar, USP..."
                  className="w-full bg-[#353434]/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium placeholder:text-gray-500 focus:ring-2 focus:ring-white/20 transition-all outline-none font-sans"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-white text-black font-bold text-xs px-6 py-4 rounded-2xl hover:bg-white/90 active:scale-95 transition-all cursor-pointer shrink-0 disabled:opacity-50"
              >
                {isSearching ? "Buscando..." : "Buscar com IA"}
              </button>
            </form>
          </div>
        </section>

        {/* Conditionally show AI Search Results or Regular Sections */}
        {searchTriggered ? (
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#7BAAF7]">
                  <Sparkles size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Processamento Semântico Concluído</span>
                </div>
                <h2 className="text-xl font-black text-white">
                  Resultados para: <span className="text-[#D17FFF]">"{searchVal}"</span>
                </h2>
              </div>
              <button
                onClick={handleClearSearch}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-semibold text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                <ArrowLeft size={14} />
                Limpar Busca
              </button>
            </div>

            {isSearching ? (
              <div className="py-16 flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border border-dashed border-[#D17FFF] animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles size={20} className="text-[#7BAAF7] animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="text-sm font-bold text-white">Cruzando afinidades e sinônimos com IA...</p>
                  <p className="text-xs text-gray-500">Mapeando cursos, instituições e notas de corte em tempo real.</p>
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="py-12 px-6 bg-[#161515] rounded-3xl border border-white/5 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto text-gray-400">
                  <Search size={22} />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-bold text-white">Nenhum curso correspondente encontrado com IA</p>
                  <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                    Tente usar outras palavras chave como <span className="text-[#7BAAF7]">"salvar vidas"</span>, 
                    <span className="text-[#7BAAF7]">"computador"</span>, <span className="text-[#7BAAF7]">"leis"</span>, 
                    <span className="text-[#7BAAF7]">"animais"</span>, ou nomes de universidades como 
                    <span className="text-[#7BAAF7]">"USP"</span> ou <span className="text-[#7BAAF7]">"UNICAMP"</span>.
                  </p>
                </div>
                <button
                  onClick={handleClearSearch}
                  className="px-4 py-2 bg-white text-black rounded-xl text-xs font-bold hover:bg-white/90 transition-all cursor-pointer"
                >
                  Ver Todos os Cursos
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {searchResults.map((match) => {
                  const courseDetail = courses.find((c) => c.id === match.id);
                  if (!courseDetail) return null;
                  const isFavorited = bookmarks.includes(courseDetail.id);

                  return (
                    <div
                      key={`search-result-${courseDetail.id}`}
                      onClick={() => onSelectCourse(courseDetail.id)}
                      className="group relative bg-[#1c1b1b] rounded-3xl border border-white/5 hover:border-white/10 p-5 hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col md:flex-row gap-5 items-start md:items-center"
                    >
                      {/* Logo Avatar */}
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center shrink-0 border border-white/5 self-start md:self-center">
                        <img
                          src={getUniversityLogo(courseDetail.university)}
                          className="w-full h-full object-cover"
                          alt={courseDetail.university}
                        />
                      </div>

                      {/* Info Block */}
                      <div className="flex-grow space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-black text-white group-hover:text-[#7BAAF7] transition-colors">
                            {courseDetail.name}
                          </h3>
                          <span className="px-2.5 py-0.5 bg-white/10 text-white text-[9px] font-bold rounded-md uppercase tracking-wider font-mono">
                            {courseDetail.university}
                          </span>
                        </div>

                        {/* Location Details */}
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 font-medium">
                          <span className="flex items-center gap-1 font-sans">
                            <MapPin size={12} className="text-gray-500" />
                            {courseDetail.city}, {courseDetail.state}
                          </span>
                          <span className="flex items-center gap-1">
                            <GraduationCap size={12} className="text-gray-500" />
                            {courseDetail.type === InstitutionType.ESTADUAL ? "Estadual" : courseDetail.type === InstitutionType.FEDERAL ? "Federal" : "Particular"}
                          </span>
                        </div>

                        {/* AI perception reason bar */}
                        <div className="bg-[#D17FFF]/5 border border-[#D17FFF]/10 rounded-xl p-3 flex items-start gap-2 text-xs">
                          <Sparkles size={14} className="text-[#D17FFF] shrink-0 mt-0.5" />
                          <p className="text-gray-300 leading-relaxed">
                            <span className="text-[#D17FFF] font-bold">Correspondência ({match.relevanceScore}%):</span> {match.aiReason}
                          </p>
                        </div>
                      </div>

                      {/* Right Action panel for Favorites Heart */}
                      <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                        {/* Cutoff Score badge */}
                        <div className="text-right hidden sm:block">
                          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Nota de Corte</span>
                          <p className="text-base font-black text-white font-mono">{courseDetail.cutoffScore}</p>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(courseDetail.id);
                          }}
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all border shrink-0 cursor-pointer ${
                            isFavorited
                              ? "bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-500/20"
                              : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10"
                          }`}
                          title={isFavorited ? "Apagar dos favoritos" : "Salvar como favorito"}
                        >
                          <Heart
                            size={18}
                            className={`transition-transform active:scale-125 ${isFavorited ? "fill-rose-500" : ""}`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Filters Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-white">Filtros</h2>
                <button 
                  onClick={onOpenFilters} 
                  className="text-xs text-gray-500 hover:text-white transition-colors cursor-pointer"
                >
                  Filtros Avançados
                </button>
              </div>
              
              <div className="flex flex-col gap-4">
                
                {/* Quick dropdown triggers */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  <button 
                    onClick={onOpenFilters}
                    className="flex items-center gap-2 px-4 py-2 bg-[#2a2a2a] border border-white/5 rounded-full text-xs font-semibold hover:bg-[#474747] transition-all cursor-pointer whitespace-nowrap active:scale-95 text-[#e5e2e1]"
                  >
                    <Map size={14} className="text-gray-400" />
                    <span>Estado</span>
                    <span className="text-[10px]">▼</span>
                  </button>
                  <button 
                    onClick={onOpenFilters}
                    className="flex items-center gap-2 px-4 py-2 bg-[#2a2a2a] border border-white/5 rounded-full text-xs font-semibold hover:bg-[#474747] transition-all cursor-pointer whitespace-nowrap active:scale-95 text-[#e5e2e1]"
                  >
                    <Building size={14} className="text-gray-400" />
                    <span>Cidade</span>
                    <span className="text-[10px]">▼</span>
                  </button>
                </div>

                {/* Entity Quick Selectors */}
                <div className="flex gap-2 flex-wrap">
                  {(["Todas", "Estaduais", "Federais", "Particulares"] as const).map((tab) => {
                    const isActive = activeTypeTab === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => handleTypeTabClick(tab)}
                        className={`px-5 py-2.5 rounded-full text-xs font-semibold active:scale-95 transition-all cursor-pointer ${
                          isActive 
                            ? "bg-white text-[#2f3131] shadow-lg shadow-white/5"
                            : "bg-[#2a2a2a] text-[#c4c7c8] hover:bg-[#474747] border border-white/5"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Trending Courses Section */}
            <section className="space-y-4">
              <h2 className="text-base font-semibold text-white">Cursos em Alta</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Medicina Card */}
                <div 
                  onClick={() => onSelectCourse("usp-medicina")}
                  className="group relative overflow-hidden bg-[#1c1b1b] rounded-3xl border border-white/5 p-6 hover:shadow-2xl transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Stethoscope size={72} className="text-white" />
                  </div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                        <Stethoscope size={18} className="text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white leading-tight">Medicina</h3>
                      <p className="text-xs text-gray-400 mt-1">+1.2k buscas hoje</p>
                    </div>
                    <div className="mt-8 flex items-center text-white group-hover:translate-x-1.5 transition-transform text-xs font-bold">
                      <span>Explorar faculdades</span>
                      <ArrowRight size={14} className="ml-2" />
                    </div>
                  </div>
                </div>

                {/* Engenharia de Software Card */}
                <div 
                  onClick={() => onSelectCourse("unicamp-computacao")}
                  className="group relative overflow-hidden bg-[#1c1b1b] rounded-3xl border border-white/5 p-6 hover:shadow-2xl transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Terminal size={72} className="text-white" />
                  </div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#D17FFF]/10 flex items-center justify-center mb-4">
                        <Code2 size={18} className="text-[#D17FFF]" />
                      </div>
                      <h3 className="text-xl font-bold text-white leading-tight font-sans">Engenharia de Software</h3>
                      <p className="text-xs text-gray-400 mt-1">Alta demanda no mercado</p>
                    </div>
                    <div className="mt-8 flex items-center text-white group-hover:translate-x-1.5 transition-transform text-xs font-bold">
                      <span>Ver notas de corte</span>
                      <ArrowRight size={14} className="ml-2" />
                    </div>
                  </div>
                </div>

                {/* Direito Card (Horizontal Bento) */}
                <div 
                  onClick={() => onSelectCourse("ufrj-direito")}
                  className="sm:col-span-2 group relative overflow-hidden bg-[#1c1b1b] rounded-3xl border border-white/5 p-6 hover:shadow-2xl transition-all duration-400 active:scale-[0.99] cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#474747]/50 flex items-center justify-center flex-shrink-0 border border-white/5">
                      <Gavel size={26} className="text-white" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-white">Direito</h3>
                      <p className="text-sm text-gray-400 max-w-lg mt-1.5 leading-relaxed">
                        Uma das carreiras mais tradicionais com diversas áreas de atuação em concursos e advocacia.
                      </p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectCourse("ufrj-direito"); }}
                      className="bg-white text-[#2f3131] px-5 py-3 rounded-full font-bold text-xs hover:scale-105 active:scale-95 transition-all whitespace-nowrap self-start sm:self-auto cursor-pointer"
                    >
                      Ver detalhes
                    </button>
                  </div>
                </div>

              </div>
            </section>

            {/* Suggested Institutions */}
            <section className="space-y-4">
              <h2 className="text-base font-semibold text-white">Faculdades Recomendadas</h2>
              <div className="space-y-3">
                
                {/* Recommendation 1 */}
                <div 
                  onClick={() => onSelectCourse("usp-medicina")}
                  className="flex items-center gap-4 p-4 bg-[#2a2a2a]/40 rounded-2xl border border-white/5 hover:bg-[#2a2a2a] transition-all hover:border-white/10 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHbBmXCzN-el3vAOp3gt9yud-TEyCi3oMQBN1osJY4PQwMr3OMxVFqLt74y3sPCyOqV9wRT7KCK9G1urb0GTOpJIA6RuasHJy3EeCSy-V0JcgjZq3BD4FYuErdWXT8ojbj8sLgEPo8M-wYWk9SYqJZwcZbCUpzIvwWik2WuC_TSXANoGtmhyDdXU5xiZyCIbH5dfm6Fp48H-fYIxz5C1VRsUtBmHQt98377fCkbU4qlZoFr4A5ZbMfM_tEAb-0jHb7JApfrklvkUSZ"
                      alt="USP Facade"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-white">USP - Univ. de São Paulo</h4>
                    <p className="text-xs text-gray-400">São Paulo, SP • Estadual</p>
                  </div>
                  <ChevronRight size={18} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>

                {/* Recommendation 2 */}
                <div 
                  onClick={() => onSelectCourse("unicamp-computacao")}
                  className="flex items-center gap-4 p-4 bg-[#2a2a2a]/40 rounded-2xl border border-white/5 hover:bg-[#2a2a2a] transition-all hover:border-white/10 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOg6EikIOZ4Wn9ffkSOLlIZH-8zcAad5vCSJAJT3wp9Oh1lQfMg3G-wldBJ21Oegv_jb9iRdZTZo7cXBq1tTRgF81qjtsCcObeaDrPeL919ReSajST5-zL0k0UFSvnV-c0pznoKgmimgMRLMQgU1i9a2G3YS_n7sYJGt8Pj-bZIUVhoblnl3Fiv3BwZvVEkFq_vYqLhemC2Um7WneSxRgUDjDngOLkbqs-v3z0tWJ0530M3ZWRDGgYztrjekQiyNm3F80Yk6wJ95Td"
                      alt="Unicamp Library"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-white font-sans">UNICAMP</h4>
                    <p className="text-xs text-gray-400">Campinas, SP • Estadual</p>
                  </div>
                  <ChevronRight size={18} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>

              </div>
            </section>
          </>
        )}

      </main>
    </div>
  );
}
