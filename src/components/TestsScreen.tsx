import { useState } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  Check, 
  X, 
  RefreshCw, 
  ArrowRight,
  BookOpen,
  Atom,
  Languages
} from "lucide-react";
import { MOCK_QUIZ_QUESTIONS } from "../data";
import { QuizQuestion } from "../types";

export default function TestsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<"biologicas" | "exatas" | "humanas" | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isTestFinished, setIsTestFinished] = useState(false);

  const startTest = (category: "biologicas" | "exatas" | "humanas") => {
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsTestFinished(false);
  };

  const currentQuestions = selectedCategory ? MOCK_QUIZ_QUESTIONS[selectedCategory] : [];
  const activeQuestion = currentQuestions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);
    if (selectedOption === activeQuestion.correctOptionIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsTestFinished(true);
    }
  };

  const handleReset = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans pt-20 pb-32">
      <main className="px-4 sm:px-6 md:px-8 max-w-3xl mx-auto space-y-8 select-none">
        
        {/* Intro heading block */}
        <section className="space-y-2 text-center">
          <span className="px-3.5 py-1 text-[10px] font-bold bg-[#7BAAF7]/10 text-[#7BAAF7] rounded-full border border-[#7BAAF7]/20 uppercase tracking-wider">
            Simulados de Elite
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight pt-1">
            Testes Rápidos de Performance
          </h2>
          <p className="text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
            Selecione uma área de conhecimento para responder a questões reais extraídas de vestibulares nacionais consagrados (Fuvest, Unicamp, ENEM).
          </p>
        </section>

        {!selectedCategory ? (
          /* Area selection grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            {/* Biologicas */}
            <div 
              onClick={() => startTest("biologicas")}
              className="p-6 rounded-3xl bg-[#201f1f]/50 border border-white/5 hover:border-[#D17FFF]/30 hover:bg-[#201f1f] hover:-translate-y-1 cursor-pointer transition-all space-y-4"
            >
              <div className="w-12 h-12 bg-[#D17FFF]/10 rounded-2xl border border-[#D17FFF]/20 flex items-center justify-center text-[#D17FFF]">
                <Atom size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Ciências da Natureza</h3>
                <p className="text-xs text-gray-400 leading-normal mt-1">Biologia Veterinária, Genética, Processo Respiratório e Fisiologia.</p>
              </div>
              <div className="pt-2 text-xs font-bold text-[#D17FFF] flex items-center gap-1.5">
                <span>Começar teste</span>
                <ArrowRight size={12} />
              </div>
            </div>

            {/* Exatas */}
            <div 
              onClick={() => startTest("exatas")}
              className="p-6 rounded-3xl bg-[#201f1f]/50 border border-white/5 hover:border-[#7BAAF7]/30 hover:bg-[#201f1f] hover:-translate-y-1 cursor-pointer transition-all space-y-4"
            >
              <div className="w-12 h-12 bg-[#7BAAF7]/10 rounded-2xl border border-[#7BAAF7]/20 flex items-center justify-center text-[#7BAAF7]">
                <HelpCircle size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Ciências Exatas</h3>
                <p className="text-xs text-gray-400 leading-normal mt-1">Matemática Pura, P.G., Física Mecânica Aplicada e Termodinâmica.</p>
              </div>
              <div className="pt-2 text-xs font-bold text-[#7BAAF7] flex items-center gap-1.5">
                <span>Começar teste</span>
                <ArrowRight size={12} />
              </div>
            </div>

            {/* Humanas */}
            <div 
              onClick={() => startTest("humanas")}
              className="p-6 rounded-3xl bg-[#201f1f]/50 border border-white/5 hover:border-white/20 hover:bg-[#201f1f] hover:-translate-y-1 cursor-pointer transition-all space-y-4"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-white">
                <BookOpen size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Ciências Humanas</h3>
                <p className="text-xs text-gray-400 leading-normal mt-1">História do Brasil, Clássicos da Sociologia e Literatura Geral.</p>
              </div>
              <div className="pt-2 text-xs font-bold text-white flex items-center gap-1.5">
                <span>Começar teste</span>
                <ArrowRight size={12} />
              </div>
            </div>

          </div>
        ) : (
          /* Active Quiz layout sheets */
          <div className="space-y-6">
            
            {isTestFinished ? (
              /* Finished Scoreboard card view */
              <div className="bg-[#201f1f] p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 text-center animate-fade-in">
                <div className="inline-flex p-4 bg-white/5 rounded-full border border-white/10 animate-bounce">
                  <Sparkles size={36} className="text-[#D17FFF] fill-current" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Simulado Concluído!</h3>
                  <p className="text-sm text-gray-400">Aqui está o seu diagnóstico geral de performance:</p>
                </div>

                <div className="py-6 max-w-xs mx-auto bg-[#141313] border border-white/5 rounded-2xl shadow-inner">
                  <p className="text-[#7BAAF7] text-4xl font-extrabold">{score} / {currentQuestions.length}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Questões Corretas</p>
                </div>

                <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                  {score === currentQuestions.length 
                    ? "Excelente gabarito! Parabéns! Seu domínio técnico indica plenas chances de ultrapassar a nota de corte."
                    : "Bom progresso! Use o Plano de Estudos AI para revisar e aprimorar seus pontos fracos detectados."}
                </p>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => startTest(selectedCategory)}
                    className="px-6 py-3 bg-[#2a2a2a] border border-white/10 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 hover:bg-[#353434] cursor-pointer"
                  >
                    <RefreshCw size={14} />
                    <span>Tentar Novamente</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-white text-[#2f3131] rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-white/95 cursor-pointer"
                  >
                    <span>Mudar de Área</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ) : (
              /* Active select index cards questions list */
              <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center text-xs text-gray-500 font-semibold px-2 uppercase tracking-wider">
                  <span>Área: {selectedCategory.toUpperCase()}</span>
                  <span>Questão {currentQuestionIndex + 1} de {currentQuestions.length}</span>
                </div>

                {/* Progress bar indicator */}
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#D17FFF] to-[#7BAAF7] h-full rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question body */}
                <div className="bg-[#201f1f] p-6 sm:p-8 rounded-3xl border border-white/5 shadow-xl space-y-6">
                  <p className="text-base sm:text-lg font-bold text-white leading-relaxed font-sans">
                    {activeQuestion.question}
                  </p>

                  {/* Options select grid */}
                  <div className="space-y-3">
                    {activeQuestion.options.map((option, index) => {
                      const isSelected = selectedOption === index;
                      const isCorrect = index === activeQuestion.correctOptionIndex;
                      
                      let optionBg = "bg-[#1c1b1b] border-white/5 hover:border-white/20";
                      if (isAnswered) {
                        if (isCorrect) {
                          optionBg = "bg-green-500/10 border-green-500 text-green-400";
                        } else if (isSelected) {
                          optionBg = "bg-red-500/10 border-red-500 text-red-400";
                        } else {
                          optionBg = "bg-[#1c1b1b] border-white/5 opacity-50";
                        }
                      } else if (isSelected) {
                        optionBg = "bg-[#7BAAF7]/10 border-[#7BAAF7] text-white";
                      }

                      return (
                        <div
                          key={index}
                          onClick={() => handleOptionSelect(index)}
                          className={`p-4 rounded-xl border text-xs font-semibold select-none transition-all leading-normal flex items-start gap-3 cursor-pointer ${optionBg}`}
                        >
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-[10px] font-bold ${
                            isSelected ? "bg-white text-[#2f3131] border-white" : "border-white/20 text-gray-400"
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span>{option}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Diagnostic feedback text box */}
                  {isAnswered && (
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 animate-fade-in select-text">
                      <p className="text-xs font-bold text-[#7BAAF7] uppercase tracking-wider">Breve Justificativa:</p>
                      <p className="text-xs text-gray-300 leading-relaxed font-serif">
                        {activeQuestion.explanation}
                      </p>
                    </div>
                  )}

                  {/* Control triggers */}
                  <div className="pt-4 flex justify-between items-center gap-4">
                    <button
                      onClick={handleReset}
                      className="text-xs text-gray-500 hover:text-white transition-colors cursor-pointer"
                    >
                      Desistir do Simulado
                    </button>

                    {!isAnswered ? (
                      <button
                        onClick={handleConfirmAnswer}
                        disabled={selectedOption === null}
                        className={`px-6 h-12 rounded-xl text-button text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          selectedOption === null 
                            ? "bg-[#2a2a2a] text-gray-400 border border-white/5 cursor-not-allowed"
                            : "bg-white text-[#2f3131]"
                        }`}
                      >
                        <span>Confirmar Resposta</span>
                        <Check size={14} className="stroke-[2.5]" />
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className="px-6 h-12 bg-[#7BAAF7] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-[#7BAAF7]/90 transition-all shadow-lg active:scale-95"
                      >
                        <span>{currentQuestionIndex === currentQuestions.length - 1 ? "Ver Diagnóstico" : "Ir para Próxima"}</span>
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>

                </div>
              </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
}
