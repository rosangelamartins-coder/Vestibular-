/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GraduationCap, 
  MapPin, 
  Search, 
  SlidersHorizontal, 
  Bookmark, 
  Sparkles, 
  Bell, 
  User, 
  BookOpen, 
  Atom, 
  Compass, 
  ChevronRight, 
  HelpCircle,
  Menu,
  School,
  LogOut,
  Sliders,
  PlayCircle
} from "lucide-react";

import { UniversityCourse, InstitutionType, UserAccount } from "./types";
import { UNIVERSITY_COURSES } from "./data";
import { supabase, isSupabaseConfigured } from "./lib/supabaseClient";

// Extracted Sub-modules
import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import ExploreScreen from "./components/ExploreScreen";
import FiltersModal from "./components/FiltersModal";
import DetailsScreen from "./components/DetailsScreen";
import StudyPlanModal from "./components/StudyPlanModal";
import TestsScreen from "./components/TestsScreen";
import ProfileScreen from "./components/ProfileScreen";

export default function App() {
  // Session States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return !!localStorage.getItem("vestibular_ai_current_session");
    } catch {
      return false;
    }
  });
  
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem("vestibular_ai_current_session");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Bypassed
    }
    return null;
  });

  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "tests" | "profile">("home");

  // Favorites/Bookmarks State (Pre-filled with medicine to look vibrant on start!)
  const [bookmarks, setBookmarks] = useState<string[]>(["usp-medicina", "ufrj-direito"]);

  // Synchronize bookmarks with Supabase
  useEffect(() => {
    async function fetchSupabaseBookmarks() {
      if (isSupabaseConfigured && supabase && currentUser?.supabaseUid) {
        try {
          const { data, error } = await supabase
            .from("bookmarks")
            .select("course_id")
            .eq("profile_id", currentUser.supabaseUid);
          if (data && !error) {
            setBookmarks(data.map((item: any) => item.course_id));
          }
        } catch (err) {
          console.error("Erro no carregamento de favoritos de Supabase:", err);
        }
      }
    }
    fetchSupabaseBookmarks();
  }, [currentUser]);

  // Details screen trigger states
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);

  // Advanced filters state
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<InstitutionType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // AI Study Plan generator trigger states
  const [isStudyPlanOpen, setIsStudyPlanOpen] = useState(false);
  const [studyPlanCourse, setStudyPlanCourse] = useState("");
  const [studyPlanUniversity, setStudyPlanUniversity] = useState("");

  const selectedCourseDetails = UNIVERSITY_COURSES.find((c) => c.id === activeCourseId);

  const handleToggleBookmark = async (courseId: string) => {
    if (bookmarks.includes(courseId)) {
      setBookmarks(bookmarks.filter((id) => id !== courseId));
      
      if (isSupabaseConfigured && supabase && currentUser?.supabaseUid) {
        try {
          await supabase
            .from("bookmarks")
            .delete()
            .eq("profile_id", currentUser.supabaseUid)
            .eq("course_id", courseId);
        } catch (err) {
          console.error("Erro ao deletar favorito:", err);
        }
      }
    } else {
      setBookmarks([...bookmarks, courseId]);

      if (isSupabaseConfigured && supabase && currentUser?.supabaseUid) {
        try {
          await supabase
            .from("bookmarks")
            .insert({
              profile_id: currentUser.supabaseUid,
              course_id: courseId
            });
        } catch (err) {
          console.error("Erro ao persistir favorito:", err);
        }
      }
    }
  };

  const handleApplyAdvancedFilters = (state: string, city: string, types: InstitutionType[]) => {
    setSelectedState(state);
    setSelectedCity(city);
    setSelectedTypes(types);
    setActiveTab("home"); // Navigate back to list to see applied filters
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem("vestibular_ai_current_session", JSON.stringify(user));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem("vestibular_ai_current_session");
  };

  const handleUpdateUser = (updatedUser: UserAccount) => {
    setCurrentUser(updatedUser);
    localStorage.setItem("vestibular_ai_current_session", JSON.stringify(updatedUser));
    
    // Also update registered users list under the matching email
    try {
      const stored = localStorage.getItem("vestibular_ai_registered_users");
      if (stored) {
        const users: UserAccount[] = JSON.parse(stored);
        const index = users.findIndex(u => u.email.toLowerCase().trim() === updatedUser.email.toLowerCase().trim());
        if (index > -1) {
          users[index] = { ...users[index], ...updatedUser };
          localStorage.setItem("vestibular_ai_registered_users", JSON.stringify(users));
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTriggerNotification = () => {
    alert("📢 Semanário de Vagas & Simulados para ENEM e Fuvest foi atualizado! Fique de olho nos cronogramas.");
  };

  if (!isLoggedIn || !currentUser) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans overflow-x-hidden selection:bg-white/10 selection:text-white pb-10">
      
      {/* Desktop Top Header Application Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#141313]/90 backdrop-blur-xl border-b border-white/5 h-20 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand logo details */}
        <div 
          onClick={() => { setActiveCourseId(null); setActiveTab("home"); }}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 active:scale-95 transition-all select-none"
        >
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-black shadow-lg">
            <School className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-white uppercase font-sans leading-none pb-0.5">
              VESTIBULAR AI
            </h1>
            <p className="text-[9px] text-gray-500 font-bold tracking-wider leading-none">EDUCAÇÃO INTELIGENTE</p>
          </div>
        </div>

        {/* Global Desktop Navigation Links Links */}
        <nav className="hidden md:flex items-center gap-1.5 select-none">
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("home"); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "home" && !activeCourseId
                ? "bg-white text-[#2f3131] shadow-lg shadow-white/5" 
                : "text-gray-400 hover:text-white"
            }`}
          >
            Home / Study
          </button>
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("explore"); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "explore" && !activeCourseId
                ? "bg-white text-[#2f3131] shadow-lg shadow-white/5" 
                : "text-gray-400 hover:text-white"
            }`}
          >
            Explorar
          </button>
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("tests"); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "tests" && !activeCourseId
                ? "bg-white text-[#2f3131] shadow-lg shadow-white/5" 
                : "text-gray-400 hover:text-white"
            }`}
          >
            Testes Rápidos
          </button>
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("profile"); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "profile" && !activeCourseId
                ? "bg-white text-[#2f3131] shadow-lg shadow-white/5" 
                : "text-gray-400 hover:text-white"
            }`}
          >
            Perfil
          </button>
        </nav>

        {/* User context profiles controls row */}
        <div className="flex items-center gap-3">
          
          {/* Notify triggers */}
          <button 
            onClick={handleTriggerNotification}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer relative"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#D17FFF] animate-ping"></span>
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#D17FFF]"></span>
          </button>

          {/* User profile image dropdown callback */}
          <div 
            onClick={() => { setActiveCourseId(null); setActiveTab("profile"); }}
            className="flex items-center gap-2 bg-[#2a2a2a] border border-white/5 hover:border-white/10 py-1.5 pl-2 pr-3.5 rounded-full cursor-pointer transition-all active:scale-95"
            title="Ver meu perfil"
          >
            <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 border border-white/25 flex items-center justify-center bg-zinc-800">
              {currentUser?.photo ? (
                <img 
                  className="w-full h-full object-cover"
                  src={currentUser.photo}
                  alt={currentUser.name}
                />
              ) : (
                <span className="text-[10px] font-bold text-white uppercase">
                  {currentUser?.name ? currentUser.name.charAt(0) : "U"}
                </span>
              )}
            </div>
            <span className="text-xs font-semibold text-gray-300 hidden sm:inline">
              {currentUser?.name ? currentUser.name.split(" ")[0] : "Usuário"}
            </span>
          </div>

        </div>

      </header>

      {/* Main Core Router View Panel with React motion integration */}
      <div className="w-full mx-auto select-none">
        <AnimatePresence mode="wait">
          {activeCourseId && selectedCourseDetails ? (
            /* Details view overrides main tab panels when open */
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <DetailsScreen
                course={selectedCourseDetails}
                isBookmarked={bookmarks.includes(selectedCourseDetails.id)}
                onBack={() => setActiveCourseId(null)}
                onToggleBookmark={handleToggleBookmark}
                onGenerateAIPlan={(courseName, uniName) => {
                  setStudyPlanCourse(courseName);
                  setStudyPlanUniversity(uniName);
                  setIsStudyPlanOpen(true);
                }}
              />
            </motion.div>
          ) : (
            /* Normal Tab panels */
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === "home" && (
                <HomeScreen
                  courses={UNIVERSITY_COURSES}
                  bookmarks={bookmarks}
                  onToggleBookmark={handleToggleBookmark}
                  onViewDetails={(id) => setActiveCourseId(id)}
                  onOpenFilters={() => setIsFiltersOpen(true)}
                  selectedState={selectedState}
                  selectedCity={selectedCity}
                  selectedTypes={selectedTypes}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              )}

              {activeTab === "explore" && (
                <ExploreScreen
                  courses={UNIVERSITY_COURSES}
                  onSelectCourse={(id) => setActiveCourseId(id)}
                  onSelectCategory={(category) => {
                    if (category) {
                      setSelectedTypes([category]);
                    } else {
                      setSelectedTypes([]);
                    }
                    setActiveTab("home");
                  }}
                  onOpenFilters={() => setIsFiltersOpen(true)}
                  onQuickSearch={(term) => {
                    // Quick trigger search from explore panel
                    setSelectedState("");
                    setSelectedCity("");
                    setSelectedTypes([]);
                    setSearchQuery(term);
                    setActiveTab("home");
                  }}
                  bookmarks={bookmarks}
                  onToggleBookmark={handleToggleBookmark}
                />
              )}

              {activeTab === "tests" && (
                <TestsScreen />
              )}

              {activeTab === "profile" && (
                <ProfileScreen
                  currentUser={currentUser}
                  onUpdateUser={handleUpdateUser}
                  courses={UNIVERSITY_COURSES}
                  bookmarks={bookmarks}
                  onLogout={handleLogout}
                  onViewCourse={(id) => setActiveCourseId(id)}
                  onNavigateToTab={(tab) => { setActiveCourseId(null); setActiveTab(tab); }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Advanced Filters drawer sheet */}
      <FiltersModal
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        currentState={selectedState}
        currentCity={selectedCity}
        currentTypes={selectedTypes}
        onApplyFilters={handleApplyAdvancedFilters}
      />

      {/* Personalized AI Study Plan Drawer modal overlay */}
      <StudyPlanModal
        isOpen={isStudyPlanOpen}
        onClose={() => setIsStudyPlanOpen(false)}
        courseName={studyPlanCourse}
        universityName={studyPlanUniversity}
      />

      {/* Mobile Sticky Bottom Tab Bar Navigation (Touch friendly targets) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0e0e0e]/95 backdrop-blur-2xl border-t border-white/5 h-20 flex px-2 max-w-7xl mx-auto">
        <div className="w-full grid grid-cols-4 items-center">
          
          {/* Home study pill button */}
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("home"); }}
            className={`flex flex-col items-center justify-center gap-1 bg-transparent border-none cursor-pointer h-full transition-colors ${
              activeTab === "home" && !activeCourseId ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <School size={20} className={activeTab === "home" && !activeCourseId ? "text-white" : "text-gray-500"} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Estudo</span>
          </button>

          {/* Explore pill button */}
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("explore"); }}
            className={`flex flex-col items-center justify-center gap-1 bg-transparent border-none cursor-pointer h-full transition-colors ${
              activeTab === "explore" && !activeCourseId ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <Compass size={20} className={activeTab === "explore" && !activeCourseId ? "text-white" : "text-gray-500"} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Explorar</span>
          </button>

          {/* Interactive Tests pill button */}
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("tests"); }}
            className={`flex flex-col items-center justify-center gap-1 bg-transparent border-none cursor-pointer h-full transition-colors ${
              activeTab === "tests" && !activeCourseId ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <HelpCircle size={20} className={activeTab === "tests" && !activeCourseId ? "text-white" : "text-gray-500"} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Testes</span>
          </button>

          {/* Profile pill button */}
          <button
            onClick={() => { setActiveCourseId(null); setActiveTab("profile"); }}
            className={`flex flex-col items-center justify-center gap-1 bg-transparent border-none cursor-pointer h-full transition-colors ${
              activeTab === "profile" && !activeCourseId ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <div className={`w-5 h-5 rounded-full overflow-hidden border flex items-center justify-center bg-zinc-800 ${
              activeTab === "profile" && !activeCourseId ? "border-white" : "border-transparent"
            }`}>
              {currentUser?.photo ? (
                <img 
                  className="w-full h-full object-cover"
                  src={currentUser.photo}
                  alt={currentUser.name}
                />
              ) : (
                <span className="text-[8px] font-bold text-white uppercase">
                  {currentUser?.name ? currentUser.name.charAt(0) : "U"}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Perfil</span>
          </button>

        </div>
      </nav>

    </div>
  );
}
