import React, { useRef, useState, useEffect } from "react";
import { 
  User, 
  Bookmark, 
  MapPin, 
  LogOut, 
  Compass, 
  Sparkles, 
  ArrowRight,
  ClipboardList,
  Camera,
  UploadCloud,
  Edit2,
  Check,
  X
} from "lucide-react";
import { UniversityCourse, UserAccount } from "../types";

interface ProfileScreenProps {
  currentUser: UserAccount;
  onUpdateUser: (user: UserAccount) => void;
  courses: UniversityCourse[];
  bookmarks: string[];
  onLogout: () => void;
  onViewCourse: (courseId: string) => void;
  onNavigateToTab: (tab: "home" | "explore") => void;
}

export default function ProfileScreen({
  currentUser,
  onUpdateUser,
  courses,
  bookmarks,
  onLogout,
  onViewCourse,
  onNavigateToTab
}: ProfileScreenProps) {
  const favoriteCourses = courses.filter((c) => bookmarks.includes(c.id));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(currentUser?.name || "");

  useEffect(() => {
    if (currentUser?.name) {
      setEditedName(currentUser.name);
    }
  }, [currentUser]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("A foto de perfil deve possuir menos de 2MB!");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({
          ...currentUser,
          photo: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSaveName = () => {
    if (editedName.trim()) {
      onUpdateUser({
        ...currentUser,
        name: editedName.trim()
      });
      setIsEditingName(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans pt-20 pb-32">
      <main className="px-4 sm:px-6 md:px-8 max-w-3xl mx-auto space-y-8 select-none">
        
        {/* Profile Card Header Box */}
        <div className="bg-[#201f1f] rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#7BAAF7]/10 to-[#D17FFF]/15 blur-2xl pointer-events-none rounded-full"></div>
          
          {/* Avatar Photo Container */}
          <div className="flex flex-col items-center space-y-1 relative shrink-0">
            <div 
              onClick={handleTriggerFileInput}
              className="relative w-20 h-20 rounded-full overflow-hidden bg-white/5 border-2 border-white/20 flex items-center justify-center cursor-pointer group hover:border-[#7BAAF7] transition-all"
              title="Mudar foto de perfil"
            >
              {currentUser?.photo ? (
                <img 
                  className="w-full h-full object-cover"
                  src={currentUser.photo}
                  alt={currentUser.name}
                />
              ) : (
                <span className="text-2xl font-bold text-white uppercase select-none">
                  {currentUser?.name ? currentUser.name.charAt(0) : "U"}
                </span>
              )}
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity font-bold">
                <Camera size={14} className="mb-0.5" />
                <span className="text-[8px] uppercase tracking-wider text-center px-1">Alterar</span>
              </div>
            </div>

            <input 
              type="file"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              accept="image/*"
              className="hidden"
            />

            {currentUser?.photo && (
              <button
                type="button"
                onClick={() => onUpdateUser({ ...currentUser, photo: null })}
                className="text-[9px] text-red-400 hover:text-red-300 transition-colors flex items-center gap-0.5 mt-1 cursor-pointer"
              >
                <X size={8} />
                Remover
              </button>
            )}
          </div>

          <div className="flex-grow text-center sm:text-left space-y-1.5 relative z-10 w-full sm:w-auto">
            
            {/* Inline Name Editing */}
            {isEditingName ? (
              <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="bg-[#0e0e0e] border border-white/10 rounded-xl px-3 py-1.5 text-sm text-[#e5e2e1] focus:outline-none focus:ring-1 focus:ring-white/30 text-center sm:text-left w-full max-w-xs"
                  placeholder="Seu nome"
                />
                <button 
                  onClick={handleSaveName}
                  className="p-2 bg-white text-black rounded-lg hover:bg-white/95 cursor-pointer active:scale-95"
                >
                  <Check size={14} />
                </button>
                <button 
                  onClick={() => { setIsEditingName(false); setEditedName(currentUser?.name || ""); }}
                  className="p-2 bg-white/5 border border-white/10 text-gray-400 rounded-lg hover:text-white cursor-pointer active:scale-95"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center sm:justify-start gap-2 group/title">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {currentUser?.name || "Rosângela Martins Peres"}
                </h3>
                <button 
                  onClick={() => setIsEditingName(true)}
                  className="text-gray-500 hover:text-white transition-colors p-1 rounded hover:bg-white/5 cursor-pointer opacity-80 sm:opacity-0 sm:group-hover/title:opacity-100"
                  title="Editar nome"
                >
                  <Edit2 size={12} />
                </button>
              </div>
            )}

            <p className="text-xs text-gray-400 font-mono select-all">
              {currentUser?.email || "rosangelamartinsperes@gmail.com"}
            </p>
            <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2">
              <span className="px-3 py-1 bg-[#7BAAF7]/10 text-[#7BAAF7] text-[10px] uppercase font-bold tracking-wider rounded-full border border-[#7BAAF7]/15">
                Plano Premium Ativo
              </span>
              <span className="px-3 py-1 bg-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider rounded-full">
                Foco: ENEM e Fuvest
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="sm:self-start bg-transparent border-none text-gray-500 hover:text-white transition-colors p-2 rounded-full cursor-pointer hover:bg-white/5 active:scale-90"
            title="Sair da conta"
          >
            <LogOut size={18} />
          </button>
        </div>

        {/* Saved bookmarks list grid */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-2">
            <Bookmark size={16} className="text-gray-400" />
            <span>Faculdades Salvas ({favoriteCourses.length})</span>
          </h3>

          {favoriteCourses.length === 0 ? (
            <div className="border border-white/5 bg-[#201f1f]/30 rounded-3xl p-8 text-center space-y-4 max-w-md mx-auto">
              <Compass className="mx-auto text-gray-500 h-10 w-10" />
              <div>
                <h4 className="font-bold text-sm text-white">Nenhum vestibular nos favoritos</h4>
                <p className="text-xs text-gray-400 leading-relaxed mt-1">
                  Enquanto navega pelo catálogo ou explora os cursos em alta, clique nos ícones de favorito para salvar itens aqui.
                </p>
              </div>
              <button
                onClick={() => onNavigateToTab("home")}
                className="px-4 py-2 bg-white text-[#2f3131] rounded-xl text-button font-bold text-xs hover:bg-white/95 cursor-pointer"
              >
                Buscar Vestibulares
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteCourses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => onViewCourse(course.id)}
                  className="p-5 bg-[#201f1f]/50 bg-opacity-60 border border-white/5 rounded-2xl hover:bg-[#201f1f] hover:border-white/10 transition-all duration-300 cursor-pointer flex flex-col justify-between group h-40"
                >
                  <div>
                    <span className="px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-white/15 text-[#c4c7c8] rounded-full">
                      {course.type}
                    </span>
                    <h4 className="text-base font-bold text-white leading-tight mt-3 truncate">{course.universityFullName}</h4>
                    <p className="text-xs text-gray-400 mt-1">{course.name}</p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-semibold uppercase tracking-wider pt-2 border-t border-white/5">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={10} />
                      {course.city}, {course.state}
                    </span>
                    <ChevronRight className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" size={14} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dashboard statistics details blocks */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-2">
            <ClipboardList size={16} className="text-gray-400" />
            <span>Suas Estatísticas de Estudo</span>
          </h3>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#201f1f]/30 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[#D17FFF] text-2xl font-black block leading-none">04</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-2">Platôs AI Criados</span>
            </div>
            <div className="bg-[#201f1f]/30 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[#7BAAF7] text-2xl font-black block leading-none">12d</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-2">Dias Consecutivos</span>
            </div>
            <div className="bg-[#201f1f]/30 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-green-400 text-2xl font-black block leading-none">94%</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-2">Simulado Taxa</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

interface ChevronRightProps {
  className?: string;
  size?: number;
}
function ChevronRight({ className, size = 18 }: ChevronRightProps) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
