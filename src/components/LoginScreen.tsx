import React, { useState, useEffect, useRef } from "react";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight, User, Camera, UploadCloud, Cloud, Database } from "lucide-react";
import { UserAccount } from "../types";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

interface LoginProps {
  onLoginSuccess: (user: UserAccount) => void;
}

const DEFAULT_USERS_KEY = "vestibular_ai_registered_users";

export default function LoginScreen({ onLoginSuccess }: LoginProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load or pre-seed users
  const getRegisteredUsers = (): UserAccount[] => {
    try {
      const stored = localStorage.getItem(DEFAULT_USERS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error reading registered users", e);
    }
    
    // Seed default user
    const defaultUsers: UserAccount[] = [
      {
        email: "rosangelamartinsperes@gmail.com",
        name: "Rosângela Martins Peres",
        photo: null // Will show clean avatar since it should be user-custom uploadable
      }
    ];
    localStorage.setItem(DEFAULT_USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  };

  useEffect(() => {
    // If we are in login mode, prefill the default email to make it easy for the user
    if (mode === "login" && !email) {
      setEmail("rosangelamartinsperes@gmail.com");
      setPassword("123456");
    } else if (mode === "register") {
      setEmail("");
      setPassword("");
      setName("");
      setPhoto(null);
    }
    setErrorMsg("");
  }, [mode]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrorMsg("A foto deve ser menor do que 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password.trim()) {
      setErrorMsg("Por favor, preencha todos os campos.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setErrorMsg("Por favor, preencha seu nome completo.");
      return;
    }

    setLoading(true);

    if (isSupabaseConfigured && supabase) {
      try {
        if (mode === "login") {
          const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: password
          });

          if (signInError) {
            setErrorMsg(`Erro de login: ${signInError.message}`);
            setLoading(false);
            return;
          }

          if (signInData?.user) {
            // Retrieve profile details
            const { data: profile } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", signInData.user.id)
              .single();

            const loggedUser: UserAccount = {
              name: profile?.name || name || signInData.user.email?.split("@")[0] || "Estudante",
              email: signInData.user.email || email,
              photo: profile?.photo || null,
              supabaseUid: signInData.user.id
            };

            setLoading(false);
            onLoginSuccess(loggedUser);
          }
        } else {
          // register
          const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email: email.trim(),
            password: password,
            options: {
              data: {
                name: name.trim(),
                photo: photo
              }
            }
          });

          if (signUpError) {
            setErrorMsg(`Erro no cadastro: ${signUpError.message}`);
            setLoading(false);
            return;
          }

          if (signUpData?.user) {
            const newUserAccount: UserAccount = {
              name: name.trim(),
              email: email.toLowerCase().trim(),
              photo: photo,
              supabaseUid: signUpData.user.id
            };

            setLoading(false);
            onLoginSuccess(newUserAccount);
          }
        }
      } catch (err: any) {
        setErrorMsg(`Erro na conexão com o Banco de Dados: ${err.message || err}`);
        setLoading(false);
      }
      return;
    }

    // Default localStorage matching (Local Mode fallback)
    setTimeout(() => {
      const users = getRegisteredUsers();

      if (mode === "login") {
        const foundUser = users.find(
          (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
        );

        if (!foundUser) {
          // Allow login for default user rosangelamartinsperes@gmail.com even if localStorage got cleared
          if (email.toLowerCase().trim() === "rosangelamartinsperes@gmail.com") {
            const newUserObj = {
              email: "rosangelamartinsperes@gmail.com",
              name: "Rosângela Martins Peres",
              photo: null
            };
            // Add back to storage
            const updated = [...users, newUserObj];
            localStorage.setItem(DEFAULT_USERS_KEY, JSON.stringify(updated));
            setLoading(false);
            onLoginSuccess(newUserObj);
            return;
          }
          setLoading(false);
          setErrorMsg("Usuário não encontrado. Crie uma conta no menu de cadastro!");
          return;
        }

        // Simula login de sucesso
        setLoading(false);
        onLoginSuccess(foundUser);
      } else {
        // Mode: register
        const emailLower = email.toLowerCase().trim();
        const emailExists = users.some((u) => u.email.toLowerCase().trim() === emailLower);

        if (emailExists) {
          setLoading(false);
          setErrorMsg("Este e-mail já está cadastrado. Vá em 'Entrar'.");
          return;
        }

        const newUserAccount: UserAccount = {
          name: name.trim(),
          email: emailLower,
          password: password,
          photo: photo
        };

        const updatedUsersList = [...users, newUserAccount];
        localStorage.setItem(DEFAULT_USERS_KEY, JSON.stringify(updatedUsersList));

        // Save current session locally as well
        setLoading(false);
        onLoginSuccess(newUserAccount);
      }
    }, 800);
  };

  const handleSocialClick = (platform: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const socialMockUser: UserAccount = {
        name: `Usuário ${platform}`,
        email: `${platform.toLowerCase()}@vestibular.ai`,
        photo: null
      };

      // Add to recognized users
      const users = getRegisteredUsers();
      if (!users.some(u => u.email === socialMockUser.email)) {
        localStorage.setItem(DEFAULT_USERS_KEY, JSON.stringify([...users, socialMockUser]));
      }

      onLoginSuccess(socialMockUser);
    }, 600);
  };

  return (
    <div id="login-container" className="min-h-screen flex flex-col justify-center items-center bg-[#0e0e0e] text-[#e5e2e1] overflow-x-hidden p-6 relative select-none">
      
      {/* Top Banner Header Anchors */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-center h-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-white animate-pulse" />
          <span className="font-semibold text-xl tracking-tight text-white uppercase font-sans">
            VESTIBULAR AI
          </span>
        </div>
      </header>

      {/* Welcome message */}
      <main className="w-full max-w-md z-10 transition-all duration-300">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
            {mode === "login" ? "Facilitando seus estudos" : "Crie sua Conta AI"}
          </h2>
          <p className="text-[#c4c7c8] text-sm font-medium mb-4">
            {mode === "login" 
              ? "Pronto para alcançar a vaga dos seus sonhos?" 
              : "Cadastre-se e monte seu plano de estudos inteligente em segundos"}
          </p>

          {/* Sync Connection Mode Banner Indicator */}
          <div className="flex justify-center mt-2.5">
            {isSupabaseConfigured ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-md uppercase tracking-wider">
                <Cloud size={12} className="animate-pulse" />
                Nuvem Ativa: Supabase
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold bg-[#7BAAF7]/10 text-[#7BAAF7] border border-[#7BAAF7]/20 uppercase tracking-wider">
                <Database size={12} />
                Offline Ativo: LocalStorage
              </span>
            )}
          </div>
        </div>

        {/* Bento Login/Register Card */}
        <div className="bg-[#201f1f]/60 backdrop-blur-2xl rounded-[32px] p-6 sm:p-8 border border-white/5 space-y-6 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
          
          {/* Tabs for alternating modes */}
          <div className="grid grid-cols-2 p-1 bg-[#0e0e0e] rounded-2xl border border-white/5">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === "login" 
                  ? "bg-white text-black shadow-lg" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === "register" 
                  ? "bg-white text-black shadow-lg" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Fazer Cadastro
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Show profile photo upload only in registration mode */}
            {mode === "register" && (
              <div className="flex flex-col items-center space-y-2 pb-2">
                <span className="text-xs font-semibold text-[#c4c7c8] uppercase tracking-wider block text-center">
                  Foto de Perfil (Opcional)
                </span>
                
                <div 
                  onClick={handleTriggerFileInput}
                  className="relative w-20 h-20 rounded-full border-2 border-dashed border-white/20 hover:border-[#7BAAF7] bg-[#0e0e0e] cursor-pointer flex items-center justify-center overflow-hidden transition-all group shadow-inner"
                  title="Fazer upload de foto"
                >
                  {photo ? (
                    <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center flex flex-col items-center justify-center text-gray-500 group-hover:text-white transition-colors">
                      <UploadCloud size={18} />
                      <span className="text-[9px] mt-1 font-bold">Upload</span>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <Camera size={16} className="text-white" />
                  </div>
                </div>

                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />
                
                {photo && (
                  <button 
                    type="button" 
                    onClick={() => setPhoto(null)}
                    className="text-[10px] text-red-400 hover:underline cursor-pointer bg-transparent border-none p-0"
                  >
                    Remover foto
                  </button>
                )}
              </div>
            )}

            {/* Name Field (Register Mode only) */}
            {mode === "register" && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#c4c7c8] ml-2 block uppercase tracking-wider">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0e0e0e] border border-white/10 rounded-2xl px-5 py-4 text-sm text-[#e5e2e1] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7BAAF7]/30 transition-all font-sans"
                  placeholder="Seu nome completo"
                />
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#c4c7c8] ml-2 block uppercase tracking-wider">
                E-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0e0e0e] border border-white/10 rounded-2xl px-5 py-4 text-sm text-[#e5e2e1] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7BAAF7]/30 transition-all font-sans"
                placeholder="nome@exemplo.com"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center ml-2">
                <label className="text-xs font-semibold text-[#c4c7c8] block uppercase tracking-wider">
                  Senha
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => setErrorMsg("Digite seu e-mail e clique em 'Esqueci a senha' para enviar o link para seu e-mail.")}
                    className="text-xs text-[#c4c7c8] hover:text-white transition-colors"
                  >
                    Esqueci minha senha
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0e0e0e] border border-white/10 rounded-2xl px-5 py-4 text-sm text-[#e5e2e1] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7BAAF7]/30 transition-all font-sans"
                  placeholder="Sua senha"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c4c7c8] hover:text-white transition-colors p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="text-[#ffb4ab] text-xs font-medium text-center bg-[#93000a]/30 py-2.5 px-4 rounded-xl border border-[#ffb4ab]/20">
                {errorMsg}
              </div>
            )}

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-16 bg-white text-[#2f3131] font-bold rounded-2xl shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>
                {loading 
                  ? (mode === "login" ? "Entrando..." : "Cadastrando...") 
                  : (mode === "login" ? "Entrar" : "Criar Minha Conta")}
              </span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Separator / OR */}
          <div className="flex items-center gap-4 py-1">
            <div className="h-[1px] flex-1 bg-white/5"></div>
            <span className="text-xs text-[#c4c7c8] uppercase tracking-widest font-bold">
              ou
            </span>
            <div className="h-[1px] flex-1 bg-white/5"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleSocialClick("Google")}
              className="flex items-center justify-center gap-2 bg-[#2a2a2a]/50 border border-white/5 rounded-2xl py-3.5 hover:bg-[#353434] hover:border-white/10 transition-colors group cursor-pointer text-xs"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG0icPIbIB1lxZ8iGfu7ARi49I2x5c03Ezt4PEIjK0v284QEu1bIV3Tw4VXXXjOcOyZTjkFuVi5LdXIArzv8z197WzE6UEwhliJCdUNO7aa-YYGVZbsoWAmaABx7LUtrDrFvsrFbVroMS0oZ0TVku1yEiKyKwde3fZ-6krnMFKmfn8qBa9OXLDKyU707FGUIoL4begx9vwxjbqSVjFpjM9m76eT9t9ah4VjJqvVwD50C6xKr9UXCtHdKrrzuNOO9r_qi652_ioe4sV"
                alt="Google Logo"
                className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <span className="font-semibold text-[#e5e2e1]">Google</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick("Apple")}
              className="flex items-center justify-center gap-2 bg-[#2a2a2a]/50 border border-white/5 rounded-2xl py-3.5 hover:bg-[#353434] hover:border-white/10 transition-colors group cursor-pointer text-xs"
            >
              <span className="text-white text-sm font-semibold"></span>
              <span className="font-semibold text-[#e5e2e1]">Apple</span>
            </button>
          </div>
        </div>

        {/* Change Mode Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[#c4c7c8]">
            {mode === "login" ? "Não tem uma conta?" : "Já tem uma conta?"}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="text-white font-bold hover:underline underline-offset-4 ml-1.5 cursor-pointer bg-transparent border-none p-0"
            >
              {mode === "login" ? "Criar nova conta" : "Ir para o login"}
            </button>
          </p>
        </div>
      </main>

      {/* Spatial Background Aurora Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#D17FFF]/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#7BAAF7]/5 rounded-full blur-[150px] pointer-events-none -z-10"></div>
    </div>
  );
}
