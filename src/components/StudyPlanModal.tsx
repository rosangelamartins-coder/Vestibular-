import { useState } from "react";
import { 
  X, 
  Sparkles, 
  Clock, 
  BookOpen, 
  ChevronRight, 
  Copy, 
  Check, 
  ArrowRight,
  Brain,
  Rocket
} from "lucide-react";
import { AIStudyPlan } from "../types";

interface StudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  universityName: string;
}

export default function StudyPlanModal({
  isOpen,
  onClose,
  courseName,
  universityName
}: StudyPlanModalProps) {
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [strongestSubject, setStrongestSubject] = useState("Linguagens e Redação");
  const [weakestSubject, setWeakestSubject] = useState("Química e Física");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AIStudyPlan | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/study-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          universityName,
          courseName,
          hoursPerDay,
          strongestSubject,
          weakestSubject
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate plan");
      }

      const data = await response.json();
      setPlan({
        id: Math.random().toString(),
        universityId: universityName,
        universityName,
        courseName,
        createdAt: new Date().toLocaleDateString("pt-BR"),
        ...data
      });
    } catch (err) {
      console.error(err);
      alert("Houve um erro de processamento na geração. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!plan) return;
    const textToCopy = `Plano de Estudos de Elite Vestibular AI para ${plan.courseName} (${plan.universityName})
Gerado em: ${plan.createdAt}

SEMANA A SEMANA:
${plan.schedule.map((s, index) => `
- Semana ${index + 1}: ${s.week}
  Foco: ${s.focus}
  Tópicos sugeridos:
  ${s.topics.map((t) => `  * ${t}`).join("\n")}
`).join("\n")}

DICAS GERAIS:
${plan.enemTips.map((tip) => `- ${tip}`).join("\n")}

CONSELHOS PARA REDAÇÃO MODELO NOTA MÁXIMA:
${plan.essayTips.map((tip) => `- ${tip}`).join("\n")}

CONSELHO ADICIONAL:
${plan.generalAdvice}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[150] flex flex-col bg-[#141313]/95 backdrop-blur-2xl animate-fade-in text-[#e5e2e1] overflow-y-auto">
      
      {/* AppBar navigation top */}
      <header className="fixed top-0 w-full z-50 bg-[#141313]/90 backdrop-blur-md flex justify-between items-center px-4 md:px-8 h-16 border-b border-white/5 max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          <Sparkles className="text-[#D17FFF] h-5 w-5 fill-current animate-pulse" />
          <h1 className="text-sm font-bold text-white tracking-tight uppercase">
            Plano de Estudos AI Elite
          </h1>
        </div>
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={20} className="text-gray-400 hover:text-white" />
        </button>
      </header>

      {/* Main Study Plan container sheet */}
      <main className="flex-grow pt-24 pb-32 px-4 md:px-8 max-w-3xl mx-auto w-full">
        
        {!plan ? (
          <div className="space-y-6">
            
            {/* Header intro of generation */}
            <div className="space-y-2 text-center md:text-left">
              <span className="px-3.5 py-1 text-[10px] font-bold bg-[#D17FFF]/10 text-[#D17FFF] rounded-full border border-[#D17FFF]/20 uppercase tracking-wider">
                Configuração Inteligente
              </span>
              <h2 className="text-2xl font-bold font-sans text-white tracking-tight pt-1">
                Plano Personalizado para {courseName} na {universityName}
              </h2>
              <p className="text-sm text-gray-400">
                Responda a algumas breves perguntas sobre sua rotina para que o motor de inteligência artificial configure o melhor planejamento estratégico de aprovação.
              </p>
            </div>

            {/* Inputs grid forms */}
            <div className="bg-[#201f1f] rounded-3xl p-6 md:p-8 border border-white/5 space-y-6">
              
              {/* Daily hours slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                    <Clock size={14} className="text-[#7BAAF7]" />
                    <span>HORAS DISPONÍVEIS DE ESTUDO DIÁRIO</span>
                  </span>
                  <span className="text-sm font-bold text-white bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                    {hoursPerDay} {hoursPerDay === 1 ? "Hora" : "Horas"}
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  step="1"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full accent-[#D17FFF] cursor-pointer bg-white/10 h-1 rounded-lg"
                />
              </div>

              {/* Subject selects: Strongest and Weakest */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-2 leading-none">
                    <BookOpen size={14} className="text-[#D17FFF]" />
                    <span>Matéria mais Forte</span>
                  </label>
                  <select
                    value={strongestSubject}
                    onChange={(e) => setStrongestSubject(e.target.value)}
                    className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-4 px-4 text-xs text-white outline-none focus:ring-2 focus:ring-[#D17FFF]/30"
                  >
                    <option value="Linguagens e Redação">Linguagens e Redação</option>
                    <option value="História e Geografia">História e Geografia</option>
                    <option value="Matemática">Matemática Geral</option>
                    <option value="Química e Física">Química e Física</option>
                    <option value="Biologia">Biologia Aplicada</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-2 leading-none">
                    <Brain size={14} className="text-red-400" />
                    <span>Maior Dificuldade</span>
                  </label>
                  <select
                    value={weakestSubject}
                    onChange={(e) => setWeakestSubject(e.target.value)}
                    className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-4 px-4 text-xs text-white outline-none focus:ring-2 focus:ring-red-400/30"
                  >
                    <option value="Química e Física">Química e Física</option>
                    <option value="Matemática">Matemática Avançada</option>
                    <option value="Biologia">Biologia Molecular</option>
                    <option value="Redação e Argumentação">Redação e Argumentação</option>
                    <option value="História Geral">História e Filosofia</option>
                  </select>
                </div>

              </div>

            </div>

            {/* CTA action trigger */}
            <div className="pt-2 text-center">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full h-16 bg-gradient-to-r from-[#D17FFF] to-[#7BAAF7] text-white font-bold rounded-2xl shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Tessendo plano estratégico...</span>
                  </>
                ) : (
                  <>
                    <span>Gerar Meu Plano Inteligente Agora</span>
                    <Rocket size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>

          </div>
        ) : (
          <div className="space-y-8 animate-fade-in relative">
            
            {/* Header copy board */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <span className="px-3 py-1 text-[10px] font-bold bg-[#7BAAF7]/10 text-[#7BAAF7] rounded-full border border-[#7BAAF7]/20 uppercase tracking-wider">
                  Matriz de Aprovação Ativa
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight pt-1">
                  Seu Plano de Estudos para {courseName}
                </h2>
                <p className="text-xs text-gray-400">
                  Gerado em {plan.createdAt} • Baseado em rotina de {hoursPerDay}h diárias
                </p>
              </div>

              {/* Action headers */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-4 py-2.5 bg-[#2a2a2a] border border-white/10 hover:bg-[#353434] hover:text-white transition-all rounded-xl text-xs font-bold text-gray-300 flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  <span>{copied ? "Copiado!" : "Copiar Diagnóstico"}</span>
                </button>
                <button
                  onClick={() => setPlan(null)}
                  className="px-4 py-2.5 bg-transparent border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all rounded-xl text-xs font-bold text-gray-400 hover:text-white cursor-pointer"
                >
                  Configurar Rotina
                </button>
              </div>
            </div>

            {/* Weekly checklist cards layout */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-2">
                <ChevronRight size={16} className="text-[#D17FFF]" />
                <span>Cronograma Semanal de Preparação</span>
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {plan.schedule.map((item, index) => (
                  <div 
                    key={index} 
                    className="bg-[#201f1f] p-6 rounded-2xl border border-white/5 space-y-3 relative hover:border-[#7BAAF7]/25 transition-colors"
                  >
                    <div className="absolute top-4 right-4 text-xs font-mono text-[#D17FFF]/40 uppercase tracking-wider font-bold">
                      Semana 0{index + 1}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#7BAAF7] font-sans leading-none">{item.week}</h4>
                      <p className="text-xs text-gray-300 font-serif leading-relaxed mt-2 italic">
                        {item.focus}
                      </p>
                    </div>
                    
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Resolução e Tópicos de Prova:</p>
                      <ul className="space-y-1.5">
                        {item.topics.map((topic, ti) => (
                          <li key={ti} className="text-xs text-gray-400 flex items-start gap-2">
                            <span className="text-white mt-1 shrink-0">✓</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ENEM & weight tips */}
            <div className="bg-[#201f1f]/60 rounded-3xl p-6 border border-[#D17FFF]/20 space-y-4 animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D17FFF]/10 to-transparent blur-2xl rounded-full"></div>
              
              <h3 className="text-sm font-bold text-[#D17FFF] uppercase tracking-wider flex items-center gap-2">
                <Sparkles size={16} className="fill-current" />
                <span>Estratégia ENEM & Pesos da Prova</span>
              </h3>
              <ul className="space-y-3 pl-1">
                {plan.enemTips.map((tip, i) => (
                  <li key={i} className="text-xs text-gray-300 leading-relaxed flex items-start gap-2">
                    <span className="text-[#D17FFF] mt-0.5 shrink-0">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Essay redação section */}
            <div className="bg-[#201f1f]/60 rounded-3xl p-6 border border-[#7BAAF7]/20 space-y-4 animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#7BAAF7]/10 to-transparent blur-2xl rounded-full"></div>
              
              <h3 className="text-sm font-bold text-[#7BAAF7] uppercase tracking-wider flex items-center gap-2">
                <Brain size={16} />
                <span>Diretrizes Infalíveis para Redação Nota 1000</span>
              </h3>
              <ul className="space-y-3 pl-1">
                {plan.essayTips.map((tip, i) => (
                  <li key={i} className="text-xs text-gray-300 leading-relaxed flex items-start gap-2">
                    <span className="text-[#7BAAF7] mt-0.5 shrink-0">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Motivational bottom card */}
            <div className="p-6 bg-[#0e0e0e]/50 border border-white/5 rounded-2xl text-center space-y-2">
              <p className="text-xs text-gray-400 uppercase tracking-widest font-mono">Conselho Geral do Coach</p>
              <p className="text-sm text-white italic font-serif leading-relaxed px-4">
                "{plan.generalAdvice}"
              </p>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
