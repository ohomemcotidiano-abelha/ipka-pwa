
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Library, Users, ShoppingBag, 
  Search, Bell, Menu, Calendar, X, ChevronLeft, ChevronRight, LogOut, Globe, BookOpen, User as UserIcon, Lock, Mail, ArrowRight, UserCheck, Key
} from 'lucide-react';
import { AppState, User } from './types';
import Dashboard from './components/Dashboard';
import ContentTrails from './components/ContentTrails';
import CRM from './components/CRM';
import Store from './components/Store';
import Scheduling from './components/Scheduling';
import Notifications from './components/Notifications';
import ExternalPortal from './components/ExternalPortal';

const USERS_DB_KEY = 'perene_users_database';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppState['view']>('dashboard');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('perene_auth') === 'true');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const [email, setEmail] = useState(() => localStorage.getItem('perene_remembered_email') || '');
  const [password, setPassword] = useState(() => localStorage.getItem('perene_remembered_password') || '');
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(() => localStorage.getItem('perene_remember_me') === 'true');

  const [userProfile, setUserProfile] = useState<User | null>(() => {
    const saved = localStorage.getItem('perene_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const syncProfile = () => {
      const auth = localStorage.getItem('perene_auth') === 'true';
      if (auth) {
        const saved = localStorage.getItem('perene_user_profile');
        if (saved) {
          const profile = JSON.parse(saved);
          setUserProfile(profile);
          setIsAdmin(profile.role === 'admin');
        }
      }
    };
    syncProfile();
    window.addEventListener('storage', syncProfile);
    return () => window.removeEventListener('storage', syncProfile);
  }, [isAuthenticated]);

  const logoUrl = "https://paulofrade.com.br/wp-content/uploads/2023/11/autorretrato-paulofrade.jpg";

  const navItems = [
    { id: 'dashboard', label: 'Painel Central', icon: LayoutDashboard, roles: ['admin', 'client'] },
    { id: 'trails', label: 'Trilhas & Artes', icon: Library, roles: ['admin', 'client'] },
    { id: 'external-portal', label: 'Portal de Leitura', icon: BookOpen, roles: ['admin', 'client'] },
    { id: 'scheduling', label: 'Modo Terapia', icon: Calendar, roles: ['admin', 'client'] },
    { id: 'crm', label: 'Gestão Clínica', icon: Users, roles: ['admin'] },
    { id: 'store', label: 'Acervo e Cursos', icon: ShoppingBag, roles: ['admin', 'client'] },
  ];

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && (password || authMode === 'login')) {
      const role = (email.toLowerCase().includes('admin') || email.toLowerCase().includes('ricardo')) ? 'admin' : 'client';
      
      const newProfile: User = {
        name: authMode === 'register' ? (name.split(' ')[0] || 'Explorador') : (userProfile?.name || email.split('@')[0]),
        fullName: authMode === 'register' ? name : (userProfile?.fullName || email.split('@')[0]),
        email: email,
        role: role as 'admin' | 'client',
        avatar: userProfile?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        bio: userProfile?.bio || "Explorador da Alma Perene.",
        address: userProfile?.address || "São Paulo, Brasil",
        subscriptionPlan: userProfile?.subscriptionPlan || 'Free'
      };

      const usersDbRaw = localStorage.getItem(USERS_DB_KEY);
      const usersDb: User[] = usersDbRaw ? JSON.parse(usersDbRaw) : [];
      
      const userIndex = usersDb.findIndex(u => u.email === email);
      if (userIndex > -1) {
        usersDb[userIndex] = { ...usersDb[userIndex], ...newProfile };
      } else {
        usersDb.push(newProfile);
      }
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(usersDb));
      
      localStorage.setItem('perene_auth', 'true');
      localStorage.setItem('perene_user_profile', JSON.stringify(newProfile));
      
      if (rememberMe) {
        localStorage.setItem('perene_remember_me', 'true');
        localStorage.setItem('perene_remembered_email', email);
        localStorage.setItem('perene_remembered_password', password);
      } else {
        localStorage.removeItem('perene_remember_me');
        localStorage.removeItem('perene_remembered_email');
        localStorage.removeItem('perene_remembered_password');
      }
      
      setIsAdmin(role === 'admin');
      setUserProfile(newProfile);
      setIsAuthenticated(true);
    }
  };

  const handleQuickAccess = () => {
    if (userProfile) {
      localStorage.setItem('perene_auth', 'true');
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('perene_auth');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
        <div className="w-full max-w-md space-y-12 animate-in fade-in zoom-in duration-700">
           <div className="text-center space-y-4">
              <div className="w-24 h-24 rounded-full gold-gradient p-1 mx-auto shadow-[0_0_50px_rgba(212,175,55,0.3)] border-2 border-black">
                 <img src={logoUrl} className="w-full h-full rounded-full object-cover" alt="Logo" />
              </div>
              <h1 className="text-4xl serif gold-text italic">Psicanálise Perene</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-600">Reconhecimento de Identidade</p>
           </div>

           {userProfile && authMode === 'login' && (
             <div className="bg-white/[0.03] border border-yellow-600/20 p-8 rounded-[40px] shadow-2xl backdrop-blur-xl flex items-center gap-6 animate-in slide-in-from-top-4 duration-500 mb-[-2rem] relative z-20">
                <div className="w-16 h-16 rounded-full gold-gradient p-0.5 shadow-lg">
                   <img src={userProfile.avatar} className="w-full h-full rounded-full bg-black object-cover" alt="User" />
                </div>
                <div className="flex-1">
                   <p className="text-[9px] font-black text-yellow-600 uppercase tracking-widest mb-1">Bem-vindo de volta</p>
                   <h4 className="text-xl serif italic text-white leading-tight">{userProfile.name}</h4>
                </div>
                <button 
                  onClick={handleQuickAccess}
                  className="w-14 h-14 bg-yellow-600 rounded-3xl flex items-center justify-center text-black shadow-xl hover:scale-110 transition-all group"
                  title="Acesso Instantâneo"
                >
                  <ArrowRight size={28} className="group-hover:translate-x-1 transition-transform" />
                </button>
             </div>
           )}

           <form onSubmit={handleAuth} className="bg-white/[0.02] border border-white/5 p-10 rounded-[40px] shadow-2xl space-y-6 backdrop-blur-xl relative z-10">
              {authMode === 'register' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-2">Nome Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:border-yellow-600 outline-none text-white" required />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-2">E-mail de Acesso</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:border-yellow-600 outline-none text-white" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-2">Senha Analítica</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:border-yellow-600 outline-none text-white" required={authMode === 'register'} />
                </div>
              </div>
              
              <div className="flex items-center justify-between px-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${rememberMe ? 'bg-yellow-600 border-yellow-600 text-black' : 'border-white/20 bg-black/40'}`}>
                    {rememberMe && <Key size={12} strokeWidth={3} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} />
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-300 transition-colors">Lembrar Identidade</span>
                </label>
                
                {authMode === 'login' && (
                  <button type="button" className="text-[9px] font-bold text-yellow-600/60 uppercase tracking-widest hover:text-yellow-600 transition-colors">Esqueci a Senha</button>
                )}
              </div>
              
              <button type="submit" className="w-full py-5 gold-gradient text-black font-black rounded-3xl uppercase tracking-widest text-xs shadow-xl flex items-center justify-center gap-3 hover:scale-105 transition-all">
                 {authMode === 'login' ? 'Entrar no Acervo' : 'Validar Identidade'} <ArrowRight size={18} />
              </button>

              <div className="text-center pt-4">
                 <button type="button" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-yellow-600 transition-colors">
                    {authMode === 'login' ? 'Criar Novo Percurso' : 'Já possuo Identidade'}
                 </button>
              </div>
           </form>
        </div>
      </div>
    );
  }

  const Sidebar = ({ isMobile = false }) => (
    <div className="p-6 flex flex-col h-full bg-[#050505] border-r border-yellow-900/30 shadow-2xl">
      <div className="flex items-center gap-4 mb-12 overflow-hidden px-2">
        <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2 border-yellow-600/60 bg-black overflow-hidden shadow-[0_0_25px_rgba(212,175,55,0.4)]">
          <img src={logoUrl} alt="Logo" className="w-full h-full object-cover scale-110" />
        </div>
        {(isSidebarOpen || isMobile) && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <h1 className="text-3xl font-bold gold-text serif leading-none tracking-tighter">IPKA</h1>
            <p className="text-[9px] uppercase tracking-[0.4em] text-yellow-600/80 font-black italic">Perene</p>
          </div>
        )}
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.filter(item => item.roles.includes(isAdmin ? 'admin' : 'client')).map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setCurrentView(item.id as AppState['view']);
              if (isMobile) setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group relative ${
              currentView === item.id 
                ? 'bg-yellow-900/15 text-yellow-600 border border-yellow-600/30' 
                : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
            }`}
          >
            <item.icon size={22} className={currentView === item.id ? 'text-yellow-500' : ''} />
            {(isSidebarOpen || isMobile) && <span className="font-semibold tracking-wide text-sm">{item.label}</span>}
          </button>
        ))}
      </nav>
      
      <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
        <div className="px-4 py-2">
           <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest truncate">{userProfile?.email || 'Navegação Anônima'}</p>
        </div>
        <button 
          onClick={handleLogout} 
          className="flex w-full items-center gap-4 p-4 text-gray-500 hover:text-red-500 hover:bg-red-900/10 rounded-2xl transition-all group"
        >
          <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
          {(isSidebarOpen || isMobile) && <span className="text-sm font-medium">Encerrar Sessão</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#0D0D0D] text-gray-200 overflow-hidden font-sans">
      <aside className={`hidden md:block transition-all duration-500 z-50 ${isSidebarOpen ? 'w-72' : 'w-24'}`}>
        <Sidebar />
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 md:h-28 bg-[#0D0D0D]/90 backdrop-blur-3xl border-b border-white/10 flex items-center justify-between px-8 md:px-16 z-40">
          <div className="flex items-center gap-6">
             <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-3 bg-white/5 rounded-full text-gray-400">
               <Menu size={24} />
             </button>
             <h2 className="text-2xl md:text-4xl serif italic tracking-tight truncate gold-text">
               {navItems.find(i => i.id === currentView)?.label}
             </h2>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setIsAdmin(!isAdmin)} className="hidden sm:block px-6 py-2 border-2 border-yellow-600/20 rounded-full text-[10px] font-black uppercase tracking-widest text-yellow-600 hover:bg-yellow-600/10">
              MODO {isAdmin ? 'ADMIN' : 'PACIENTE'}
            </button>
            <button onClick={() => setShowNotifications(!showNotifications)} className="p-3 bg-white/5 rounded-full text-gray-400 relative">
              <Bell size={24} />
              <span className="absolute top-2 right-2 w-3 h-3 bg-red-600 rounded-full ring-4 ring-[#0D0D0D] animate-pulse"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-16 pb-32 bg-[#0D0D0D]">
          <div className="max-w-7xl mx-auto space-y-20">
            {currentView === 'dashboard' && <Dashboard isAdmin={isAdmin} setView={setCurrentView} />}
            {currentView === 'trails' && <ContentTrails />}
            {currentView === 'external-portal' && <ExternalPortal />}
            {currentView === 'scheduling' && <Scheduling isAdmin={isAdmin} />}
            {currentView === 'crm' && isAdmin && <CRM />}
            {currentView === 'store' && <Store isAdmin={isAdmin} />}
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)} />
            <aside className="absolute top-0 left-0 h-full w-4/5 max-w-[320px] bg-[#050505]">
              <Sidebar isMobile={true} />
            </aside>
          </div>
        )}

        {showNotifications && (
          <div className="absolute top-24 right-8 w-80 bg-[#0F0F0F] border border-yellow-600/30 rounded-[30px] shadow-2xl z-[60] overflow-hidden">
            <Notifications />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
