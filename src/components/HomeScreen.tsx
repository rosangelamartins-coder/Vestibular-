import { useState } from "react";
import { 
  School, 
  Search, 
  SlidersHorizontal, 
  Bookmark, 
  MapPin, 
  ArrowRight, 
  Bell,
  Sparkles,
  CheckCircle2,
  Calendar,
  Clock,
  TrendingUp
} from "lucide-react";
import { UniversityCourse, InstitutionType } from "../types";
import { UNIVERSITY_COURSES } from "../data";

interface HomeScreenProps {
  courses: UniversityCourse[];
  bookmarks: string[];
  onToggleBookmark: (courseId: string) => void;
  onViewDetails: (courseId: string) => void;
  onOpenFilters: () => void;
  selectedState: string;
  selectedCity: string;
  selectedTypes: InstitutionType[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function HomeScreen({
  courses,
  bookmarks,
  onToggleBookmark,
  onViewDetails,
  onOpenFilters,
  selectedState,
  selectedCity,
  selectedTypes,
  searchQuery,
  setSearchQuery
}: HomeScreenProps) {
  const [activeQuickFilter, setActiveQuickFilter] = useState<string | null>(null);

  const normalize = (val: string) => {
    return (val || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  };

  // Filter courses based on search bar & quick filters & chosen advanced filters
  const filteredCourses = courses.filter((course) => {
    // Search bar matching
    const normalizedQuery = normalize(searchQuery);
    const matchesSearch = 
      normalize(course.name).includes(normalizedQuery) ||
      normalize(course.university).includes(normalizedQuery) ||
      normalize(course.universityFullName || "").includes(normalizedQuery) ||
      normalize(course.city).includes(normalizedQuery);

    // Advanced state filter
    const matchesState = !selectedState || selectedState === "Todas as Regiões" || course.state === selectedState;
    
    // Advanced city filter
    const matchesCity = !selectedCity || normalize(course.city).includes(normalize(selectedCity));

    // Advanced type checkboxes
    const matchesTypes = selectedTypes.length === 0 || selectedTypes.includes(course.type);

    // Quick filter pills matching
    let matchesQuick = true;
    if (activeQuickFilter === "Pública") {
      matchesQuick = course.type === InstitutionType.FEDERAL || course.type === InstitutionType.ESTADUAL;
    } else if (activeQuickFilter === "Medicina") {
      matchesQuick = normalize(course.name).includes("medicina");
    } else if (activeQuickFilter === "São Paulo") {
      matchesQuick = normalize(course.city) === "sao paulo";
    } else if (activeQuickFilter === "Integral") {
      matchesQuick = !normalize(course.name).includes("jornalismo"); // Mocking integral shift
    }

    return matchesSearch && matchesState && matchesCity && matchesTypes && matchesQuick;
  });

  const handleQuickFilterToggle = (pill: string) => {
    if (activeQuickFilter === pill) {
      setActiveQuickFilter(null);
    } else {
      setActiveQuickFilter(pill);
    }
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans pb-32 pt-24">
      
      {/* Search & Filters module */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mb-10 space-y-6">
        
        {/* Search header container */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-white transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Buscar por curso, universidade ou cidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1c1b1b] border border-white/5 rounded-2xl py-5 pl-14 pr-6 focus:ring-2 focus:ring-white/15 focus:border-white/30 transition-all outline-none text-base placeholder:text-gray-500 shadow-inner"
          />
        </div>

        {/* Quick Filters Row */}
        <div className="flex flex-wrap gap-3 items-center overflow-x-auto pb-2 scrollbar-none select-none">
          <button
            onClick={onOpenFilters}
            className="px-5 py-2.5 rounded-full bg-[#474747] text-white hover:bg-white/10 border border-white/10 font-medium text-xs transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <SlidersHorizontal size={14} />
            <span>Todos os Filtros</span>
          </button>

          <button
            onClick={() => handleQuickFilterToggle("Pública")}
            className={`px-5 py-2.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              activeQuickFilter === "Pública" 
              ? "bg-white text-[#2f3131] border-white font-bold" 
              : "bg-[#2a2a2a] text-[#c4c7c8] hover:bg-white/5 border-white/5"
            }`}
          >
            Pública
          </button>

          <button
            onClick={() => handleQuickFilterToggle("Medicina")}
            className={`px-5 py-2.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              activeQuickFilter === "Medicina" 
              ? "bg-white text-[#2f3131] border-white font-bold" 
              : "bg-[#2a2a2a] text-[#c4c7c8] hover:bg-white/5 border-white/5"
            }`}
          >
            Medicina
          </button>

          <button
            onClick={() => handleQuickFilterToggle("São Paulo")}
            className={`px-5 py-2.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              activeQuickFilter === "São Paulo" 
              ? "bg-white text-[#2f3131] border-white font-bold" 
              : "bg-[#2a2a2a] text-[#c4c7c8] hover:bg-white/5 border-white/5"
            }`}
          >
            São Paulo
          </button>

          <button
            onClick={() => handleQuickFilterToggle("Integral")}
            className={`px-5 py-2.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              activeQuickFilter === "Integral" 
              ? "bg-white text-[#2f3131] border-white font-bold" 
              : "bg-[#2a2a2a] text-[#c4c7c8] hover:bg-white/5 border-white/5"
            }`}
          >
            Integral
          </button>
        </div>
      </div>

      {/* Seção Próximos Vestibulares em Destaque */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mb-12">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1c1b1b] to-[#141414] rounded-[2rem] p-6 sm:p-8 border border-white/5 shadow-2xl">
          {/* Decorative ambient background blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#7BAAF7]/5 to-[#D17FFF]/10 blur-3xl pointer-events-none rounded-full"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#D17FFF]/10 text-[#D17FFF] text-[10px] font-bold tracking-wider uppercase rounded-full border border-[#D17FFF]/20">
                  CRONOGRAMA ATIVO 2026
                </span>
                <span className="flex items-center gap-1 text-[#7BAAF7] text-[10px] uppercase font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7BAAF7] animate-pulse"></span>
                  Tempo Real
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2 pt-1 font-sans">
                <Calendar size={22} className="text-[#7BAAF7]" />
                Próximos Vestibulares & Prova
              </h2>
              <p className="text-xs text-gray-400">
                Acompanhe os vestibulares em destaque ordenados por data de realização (proximidade).
              </p>
            </div>
            
            <div className="text-xs font-mono text-gray-500 bg-white/5 border border-white/5 rounded-xl px-3.5 py-2 self-start md:self-center">
              📅 Referência: <span className="text-white font-bold">29 Mai de 2026</span>
            </div>
          </div>

          {/* Horizontally Scrollable Timeline Track */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {(() => {
              // Calculate days remaining helper using internal static timestamp
              const calcDaysRemaining = (isoDate?: string) => {
                if (!isoDate) return 999;
                const baseline = new Date("2026-05-29T12:00:00Z");
                const target = new Date(`${isoDate}T12:00:00Z`);
                const diff = target.getTime() - baseline.getTime();
                return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
              };

              // Map courses to their exam entry and sort chronologically (closest first)
              const sortedExams = [...courses]
                .filter(c => c.dates?.firstPhaseDateIso)
                .sort((a,b) => {
                  const daysA = calcDaysRemaining(a.dates.firstPhaseDateIso);
                  const daysB = calcDaysRemaining(b.dates.firstPhaseDateIso);
                  return daysA - daysB;
                });

              // Take USP, Unicamp, UFRJ, UNESP, PUC-SP in their unique list
              // (Since there are 6 courses and UFMG/UFRJ both represent ENEM, we filter unique universities to represent cleaner overview, or show them all!)
              // Let's make sure we show them clearly! Sorting them lists all 5 distinct dates.
              
              // We'll keep unique by university name so we don't duplicate ENEM twice on same date
              const seenUnis = new Set<string>();
              const uniqueSortedExams = sortedExams.filter(exam => {
                if (seenUnis.has(exam.university)) {
                  // If it's ENEM (e.g. UFMG/UFRJ), we can display just one card representing ENEM or keep both.
                  // Keeping both is perfectly fine since the courses are different, but unique sorted exams is cleaner for 5 columns!
                  // Let's filter out if same university to look extremely neat as exactly 5 cards representing the 5 key bodies: USP, UNICAMP, ENEM (UFRJ), UNESP, PUC-SP.
                  return false; 
                }
                seenUnis.add(exam.university);
                return true;
              });

              return uniqueSortedExams.map((course) => {
                const daysLeft = calcDaysRemaining(course.dates.firstPhaseDateIso);
                
                // Highlight important ones 
                const isHighPriority = course.id === "usp-medicina" || course.id === "unicamp-computacao" || course.university === "UFRJ";
                
                // Color configuration for urgency
                let urgencyColor = "text-[#7BAAF7]";
                let urgencyBg = "bg-[#7BAAF7]/10 border-[#7BAAF7]/20";
                
                if (daysLeft < 175) {
                  urgencyColor = "text-amber-400";
                  urgencyBg = "bg-amber-400/10 border-amber-400/20";
                }
                if (daysLeft < 150) {
                  urgencyColor = "text-rose-400";
                  urgencyBg = "bg-rose-400/10 border-rose-400/20";
                }

                // Subtitle/Label text helper
                let labelText = "Vestibular Tradicional";
                let uniDisplayName = course.university;
                if (course.university === "UFRJ" || course.university === "UFMG") {
                  labelText = "ENEM / SISU";
                  uniDisplayName = "ENEM (Federal)";
                } else if (course.university === "USP") {
                  labelText = "FUVEST";
                } else if (course.university === "UNICAMP") {
                  labelText = "Unicamp";
                } else if (course.university === "UNESP") {
                  labelText = "VUNESP";
                }

                return (
                  <div
                    key={`timeline-${course.id}`}
                    onClick={() => onViewDetails(course.id)}
                    className={`relative p-5 rounded-2xl bg-[#201f1f] border transition-all duration-300 transform hover:-translate-y-1 hover:border-white/20 cursor-pointer flex flex-col justify-between min-h-[190px] ${
                      isHighPriority 
                        ? "border-[#7BAAF7]/20 shadow-[0px_4px_20px_rgba(123,170,247,0.05)] hover:shadow-[0px_8px_30px_rgba(123,170,247,0.1)]" 
                        : "border-white/5 shadow-md shadow-black/5"
                    }`}
                  >
                    {/* Urgency Badge */}
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold tracking-wide uppercase ${urgencyBg} ${urgencyColor} border`}>
                        {daysLeft} Dias
                      </span>
                      {isHighPriority && (
                        <span className="text-[9px] font-bold text-[#D17FFF] uppercase tracking-wider flex items-center gap-0.5 animate-pulse">
                          <Sparkles size={10} className="fill-current" />
                          Destaque
                        </span>
                      )}
                    </div>

                    {/* Course/Uni Info */}
                    <div className="mb-4">
                      <h4 className="text-sm font-black text-white leading-tight flex items-center gap-1">
                        {uniDisplayName}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-1 font-medium font-sans uppercase tracking-wider">
                        {labelText} • 2027
                      </p>
                    </div>

                    {/* Date Details Block */}
                    <div className="pt-2 border-t border-white/5 space-y-1 mt-auto">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-gray-500 font-medium flex items-center gap-1">
                          <Calendar size={10} /> Prova (1ªF):
                        </span>
                        <span className="text-[#e5e2e1] font-bold">{course.dates.firstPhaseDate}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-gray-500 font-medium flex items-center gap-1">
                          <Clock size={10} /> Inscrições:
                        </span>
                        <span className="text-gray-400 font-medium font-mono text-[9px]">
                          {course.dates.inscriptionsStart} - {course.dates.inscriptionsEnd}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      </div>

      {/* Bento Grid Results list */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 bg-[#1c1b1b]/50 border border-white/5 rounded-[2rem] p-8 max-w-lg mx-auto space-y-4">
            <SlidersHorizontal className="mx-auto h-12 w-12 text-gray-500" />
            <h3 className="text-xl font-bold text-white">Nenhum resultado encontrado</h3>
            <p className="text-[#c4c7c8] text-sm leading-relaxed">
              Tente reajustar seus filtros avançados ou digitar palavras-chave mais genéricas no campo de buscas.
            </p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveQuickFilter(null); }}
              className="px-4 py-2 bg-white text-[#2f3131] rounded-xl text-button font-bold hover:bg-white/90 text-xs transition-colors cursor-pointer"
            >
              Resetar Filtros rápidos
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isBookmarked = bookmarks.includes(course.id);
              const isUSP = course.id === "usp-medicina";
              
              return (
                <div
                  key={course.id}
                  className={`relative overflow-hidden flex flex-col justify-between p-6 rounded-[2rem] border min-h-[360px] cursor-default transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0px_10px_40px_rgba(0,0,0,0.3)] ${
                    course.isAiFeatured 
                      ? "bg-[#1c1b1b] border-transparent shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] ai-glow-card" 
                      : "bg-[#1c1b1b] border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                  }`}
                  style={course.isAiFeatured ? {
                    backgroundImage: "linear-gradient(to right, #141313, #141313), linear-gradient(135deg, #D17FFF, #7BAAF7)",
                    backgroundClip: "padding-box, border-box",
                    borderWidth: "1px",
                    borderStyle: "solid"
                  } : {}}
                >
                  {/* Subtle Background Radial Ambient Glow */}
                  {isUSP && (
                    <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/5 blur-3xl rounded-full pointer-events-none"></div>
                  )}
                  {course.isAiFeatured && (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D17FFF]/5 to-[#7BAAF7]/5 opacity-40 pointer-events-none"></div>
                  )}

                  <div className="relative z-10 w-full">
                    {/* Tags row */}
                    <div className="flex justify-between items-start mb-6 w-full">
                      <div className="flex items-center gap-2">
                        <span className="px-3.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-white/10 text-[#c4c7c8] border border-white/5 rounded-full">
                          {course.type}
                        </span>
                        {course.isAiFeatured && (
                          <span className="flex items-center text-[#D17FFF] animate-pulse">
                            <Sparkles size={14} className="fill-current" />
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => onToggleBookmark(course.id)}
                        className="text-gray-400 hover:text-white transition-colors p-1"
                        title={isBookmarked ? "Remover dos favoritos" : "Salvar no perfil"}
                      >
                        <Bookmark
                          size={18}
                          className={isBookmarked ? "text-white fill-[#c4c7c8]" : "text-gray-400"}
                        />
                      </button>
                    </div>

                    {/* Meta info headings */}
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1 leading-snug">
                      {course.universityFullName}
                    </h2>
                    <p className="text-base text-gray-300 font-medium mb-3">
                      {course.name}
                    </p>

                    {/* Location row */}
                    <div className="flex items-center gap-2 text-[#c4c7c8] mb-6">
                      <MapPin size={14} className="text-gray-400" />
                      <span className="text-xs font-semibold">
                        {course.city}, {course.state}
                      </span>
                    </div>

                    {/* Special AI selection info */}
                    {course.isAiFeatured && course.aiSuggestion && (
                      <p className="text-xs text-[#D17FFF]/95 italic mb-6 leading-relaxed flex items-center gap-1.5">
                        <Sparkles size={11} className="shrink-0" />
                        <span>{course.aiSuggestion}</span>
                      </p>
                    )}
                  </div>

                  {/* Primary card CTA */}
                  <div className="relative z-10 w-full">
                    {isUSP ? (
                      <button
                        onClick={() => onViewDetails(course.id)}
                        className="w-full py-4 rounded-xl bg-white text-[#2f3131] font-bold text-xs transition-all hover:bg-white/95 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-white/5"
                      >
                        <span>Ver Detalhes</span>
                        <ArrowRight size={14} className="stroke-[2.5]" />
                      </button>
                    ) : (
                      <button
                        onClick={() => onViewDetails(course.id)}
                        className="w-full py-4 rounded-xl bg-[#2a2a2a] text-[#e5e2e1] border border-white/20 font-bold text-xs transition-all hover:bg-white/5 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Ver Detalhes</span>
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Load More Section */}
        {filteredCourses.length > 0 && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => alert("Todos os " + filteredCourses.length + " vestibulares estratégicos disponíveis foram carregados com sucesso!")}
              className="group flex flex-col items-center gap-2 bg-transparent border-none cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#2a2a2a] border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#2f3131] transition-all duration-300">
                <span className="text-lg font-bold group-hover:translate-y-0.5 transition-transform">↓</span>
              </div>
              <span className="text-xs font-semibold text-gray-500 group-hover:text-white transition-colors">
                Carregar mais resultados
              </span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
