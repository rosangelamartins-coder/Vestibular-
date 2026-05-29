import { useState } from "react";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  CheckCircle, 
  Calendar, 
  Info, 
  Bookmark,
  Sparkles,
  ExternalLink,
  Award,
  DollarSign,
  Briefcase,
  Layers,
  MapPin,
  Trophy,
  Activity,
  User,
  Clock,
  BookOpen
} from "lucide-react";
import { UniversityCourse } from "../types";

interface DetailsScreenProps {
  course: UniversityCourse;
  isBookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: (courseId: string) => void;
  onGenerateAIPlan: (courseName: string, universityName: string) => void;
}

export default function DetailsScreen({
  course,
  isBookmarked,
  onBack,
  onToggleBookmark,
  onGenerateAIPlan
}: DetailsScreenProps) {
  const [liked, setLiked] = useState(isBookmarked);

  const handleToggleLike = () => {
    setLiked(!liked);
    onToggleBookmark(course.id);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${course.name} na ${course.university}`,
        text: course.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Link do curso de ${course.name} na ${course.university} copiado para a área de transferência!`);
    }
  };

  // Determine dynamic banner image link
  const getBannerImage = () => {
    if (course.id === "usp-medicina") {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuDYTFrsSrAS4rY1K-JmM9lOBuDrj_OnoqtpV-1Z8Y806DvJmzvStY4czxK1sxR6_gDO3msz2nKbdZQtmesIEmzrwlg1w8TGTfmouYYk38kpI0igMbYzEmuivraMEP0D_xbA22nGPBjrCQfMHYp_Gd600aGm2pqLgFRyfku2nhXyNC9jA4nO3Mo9AdPPIZ9xpLojsmyaF7upxgqIqSQW0a1qq-1Y6eZtCmv553afRLqLBEDY0qlol-hBWOdVCiTE6H80WT0WtlwzmF75";
    } else if (course.id === "unicamp-computacao") {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuBOg6EikIOZ4Wn9ffkSOLlIZH-8zcAad5vCSJAJT3wp9Oh1lQfMg3G-wldBJ21Oegv_jb9iRdZTZo7cXBq1tTRgF81qjtsCcObeaDrPeL919ReSajST5-zL0k0UFSvnV-c0pznoKgmimgMRLMQgU1i9a2G3YS_n7sYJGt8Pj-bZIUVhoblnl3Fiv3BwZvVEkFq_vYqLhemC2Um7WneSxRgUDjDngOLkbqs-v3z0tWJ0530M3ZWRDGgYztrjekQiyNm3F80Yk6wJ95Td";
    }
    // Fallback beautiful photo
    return "https://lh3.googleusercontent.com/aida-public/AB6AXuCHbBmXCzN-el3vAOp3gt9yud-TEyCi3oMQBN1osJY4PQwMr3OMxVFqLt74y3sPCyOqV9wRT7KCK9G1urb0GTOpJIA6RuasHJy3EeCSy-V0JcgjZq3BD4FYuErdWXT8ojbj8sLgEPo8M-wYWk9SYqJZwcZbCUpzIvwWik2WuC_TSXANoGtmhyDdXU5xiZyCIbH5dfm6Fp48H-fYIxz5C1VRsUtBmHQt98377fCkbU4qlZoFr4A5ZbMfM_tEAb-0jHb7JApfrklvkUSZ";
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans pb-32">
      
      {/* Dynamic Header AppBar Top */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-8 h-16 bg-[#141313]/80 backdrop-blur-xl border-none shadow-md max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="hover:bg-white/10 transition-all p-2 rounded-full active:scale-95 cursor-pointer text-white"
            title="Voltar para busca"
          >
            <ArrowLeft size={20} className="stroke-[2.5]" />
          </button>
          <span className="text-base font-bold text-white tracking-tight">
            {course.name} na {course.university}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleToggleLike}
            className="hover:bg-white/10 transition-all p-2 rounded-full active:scale-95 cursor-pointer text-white"
            title={liked ? "Desfavoritar" : "Favoritar"}
          >
            <Heart size={20} className={liked ? "text-red-500 fill-current" : "text-white"} />
          </button>
          <button 
            onClick={handleShare}
            className="hover:bg-white/10 transition-all p-2 rounded-full active:scale-95 cursor-pointer text-white"
            title="Compartilhar curso"
          >
            <Share2 size={20} />
          </button>
        </div>
      </header>

      {/* Main Container Core layout */}
      <main className="pt-16 max-w-4xl mx-auto">
        
        {/* Hero Section */}
        <section className="relative w-full h-[320px] sm:h-[397px] overflow-hidden">
          <img 
            alt={course.universityFullName} 
            src={getBannerImage()}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141313] via-[#141313]/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex flex-col gap-2">
            
            {/* Badges container */}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20 backdrop-blur-md uppercase tracking-wider">
                {course.campusName}
              </span>
              <span className="bg-[#D17FFF]/10 text-[#D17FFF] px-3.5 py-1 rounded-full text-xs font-semibold border border-[#D17FFF]/20 backdrop-blur-md uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={11} className="fill-current" />
                <span>Alta Concorrência</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-white mb-2 leading-tight">
              {course.name}
            </h1>
            <p className="text-gray-300 text-sm whitespace-normal leading-relaxed max-w-2xl font-serif">
              {course.description}
            </p>
          </div>
        </section>

        {/* Dynamic Bento Stats Row list */}
        <section className="px-4 sm:px-6 md:px-8 -mt-6 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#201f1f]/80 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-md flex flex-col justify-center">
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Nota de Corte</p>
            <div className="flex items-baseline gap-1">
              <span className="text-white font-bold text-2xl tracking-normal">{course.cutoffScore}</span>
              <span className="text-gray-500 text-[10px] font-semibold">/ 1000</span>
            </div>
          </div>
          <div className="bg-[#201f1f]/80 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-md flex flex-col justify-center">
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Duração</p>
            <div className="flex items-baseline gap-1">
              <span className="text-white font-bold text-2xl tracking-normal">{course.durationSemesters}</span>
              <span className="text-gray-500 text-[10px] font-semibold">Semestres</span>
            </div>
          </div>
          <div className="bg-[#201f1f]/80 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-md flex flex-col justify-center">
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Vagas</p>
            <div className="flex items-baseline gap-1">
              <span className="text-white font-bold text-2xl tracking-normal">{course.totalSpots}</span>
              <span className="text-gray-500 text-[10px] font-semibold">Total</span>
            </div>
          </div>
          <div className="bg-[#201f1f]/80 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-md flex flex-col justify-center">
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Ranking</p>
            <div className="flex items-baseline gap-1">
              <span className="text-white font-bold text-lg tracking-normal max-w-[140px] truncate">{course.ranking}</span>
            </div>
          </div>
        </section>

        {/* Bento Grid layout with checklist & schedules */}
        <div className="px-4 sm:px-6 md:px-8 mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Requisitos Bento block */}
          <div className="md:col-span-7 bg-[#201f1f]/50 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/5 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-white">
                  <CheckCircle size={18} />
                </div>
                <h2 className="text-lg font-bold text-white tracking-tight">Requisitos de Ingresso</h2>
              </div>
              
              <div className="space-y-5">
                {course.requirements.map((req, i) => {
                  const [title, desc] = req.includes("(") ? req.split(" (") : [req, ""];
                  const cleanedDesc = desc ? desc.replace(")", "") : "";
                  
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        i === 0 ? "bg-[#D17FFF]" : i === 1 ? "bg-[#7BAAF7]" : "bg-white/40"
                      }`} />
                      <div>
                        <p className="text-sm font-bold text-white leading-snug">{title}</p>
                        {cleanedDesc && (
                          <p className="text-xs text-gray-400 mt-1 leading-normal">{cleanedDesc}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <button 
                onClick={() => window.open(`http://www.fuvest.br`, "_blank")}
                className="w-full bg-[#2a2a2a] hover:bg-white/5 border border-white/10 transition-all py-3.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Ver manual completo</span>
                <ExternalLink size={14} />
              </button>
            </div>
          </div>

          {/* Fuvest detailed box context card block */}
          <div className="md:col-span-12 bg-[#201f1f]/30 rounded-3xl p-6 border border-white/5 shadow-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#474747]/30 rounded-lg text-white">
                <Info size={18} />
              </div>
              <h2 className="text-base font-bold text-white">Processo Seletivo {course.university} 2025</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-[#0e0e0e]/50 rounded-2xl border border-white/5">
                <DollarSign className="text-[#7BAAF7]" size={20} />
                <div>
                  <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">Taxa de Inscrição</p>
                  <p className="text-white font-bold text-sm">{course.enrollmentFee}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#D17FFF]/10 rounded-2xl border border-[#D17FFF]/20">
                <Award className="text-[#D17FFF] shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-[#D17FFF] text-[10px] font-bold uppercase tracking-wider">Isenção de Taxa</p>
                  <p className="text-white text-xs leading-relaxed mt-1">{course.feeExemptionDetails}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dates list timeline schedule layout */}
          <div className="md:col-span-5 bg-[#201f1f]/50 backdrop-blur-md rounded-3xl p-6 border border-white/5 shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-white">
                  <Calendar size={18} />
                </div>
                <h2 className="text-lg font-bold text-white tracking-tight">Datas</h2>
              </div>
              
              <div className="space-y-4">
                <div className="border-l border-white/10 pl-4 space-y-4">
                  
                  {/* Inscriptions period */}
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#7BAAF7]" />
                    <p className="text-[#7BAAF7] text-[10px] font-bold uppercase tracking-wider">Inscrições</p>
                    <p className="text-white text-sm font-bold mt-1">Período Regular</p>
                    <p className="text-gray-400 text-xs mt-0.5">{course.dates.inscriptionsStart} — {course.dates.inscriptionsEnd}</p>
                  </div>

                  {/* Provas list */}
                  <div className="relative space-y-4 pt-2">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#D17FFF]" />
                    <p className="text-[#D17FFF] text-[10px] font-bold uppercase tracking-wider">Etapas de Provas</p>
                    
                    <div className="p-3 bg-[#D17FFF]/10 border border-[#D17FFF]/20 rounded-xl">
                      <p className="text-xs text-[#D17FFF] font-semibold">1ª Fase</p>
                      <p className="text-white text-sm font-bold mt-0.5">{course.dates.firstPhaseDate}</p>
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-xs text-gray-400 font-semibold">2ª Fase</p>
                      <p className="text-white text-sm font-bold mt-0.5">{course.dates.secondPhaseDate}</p>
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-xs text-gray-400 font-semibold">Resultado Final</p>
                      <p className="text-white text-sm font-bold mt-0.5">{course.dates.finalResultDate}</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <button 
              onClick={() => alert("Evento de lembrete adicionado aos seus alertas em seu calendário nativo!")}
              className="mt-8 w-full py-4 rounded-xl bg-white text-[#2f3131] font-bold text-xs shadow-lg shadow-white/5 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Adicionar ao Calendário
            </button>
          </div>

        </div>

        {/* Career Insights Perspectivas block */}
        <section className="px-4 sm:px-6 md:px-8 mt-12 mb-16 space-y-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Perspectivas de Carreira</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Salário */}
            <div className="p-6 rounded-3xl bg-[#201f1f]/40 border border-white/5 flex flex-col justify-between hover:border-[#7BAAF7]/30 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#7BAAF7]/10 flex items-center justify-center border border-[#7BAAF7]/20">
                  <DollarSign className="text-[#7BAAF7]" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Salário Inicial Estimado</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mt-1">{course.jobSalary}</p>
                </div>
              </div>
            </div>

            {/* Empregabilidade */}
            <div className="p-6 rounded-3xl bg-[#201f1f]/40 border border-white/5 flex flex-col justify-between hover:border-[#D17FFF]/30 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#D17FFF]/10 flex items-center justify-center border border-[#D17FFF]/20">
                  <Award className="text-[#D17FFF]" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Taxa de Empregabilidade</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mt-1">{course.jobEmployability}</p>
                </div>
              </div>
            </div>

            {/* Pesquisa */}
            <div className="p-6 rounded-3xl bg-[#201f1f]/40 border border-white/5 flex flex-col justify-between hover:border-white/20 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Briefcase className="text-white" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Pesquisa Científica & Estágios</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mt-1">{course.jobResearch}</p>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Floating Action Button (FAB) bottom area */}
      <div className="fixed bottom-0 left-0 w-full p-6 flex justify-center pointer-events-none z-40">
        <div className="w-full max-w-md pointer-events-auto">
          <button 
            onClick={() => onGenerateAIPlan(course.name, course.universityFullName)}
            className="w-full h-16 rounded-full bg-gradient-to-r from-[#D17FFF] to-[#7BAAF7] text-white font-bold text-sm shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-transform cursor-pointer"
          >
            <Sparkles size={16} className="fill-current animate-pulse text-white" />
            <span>Traçar Plano de Estudos AI</span>
          </button>
        </div>
      </div>

    </div>
  );
}
