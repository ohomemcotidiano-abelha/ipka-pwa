
import React, { useState, useEffect } from 'react';
import { 
  Users, Clock, MapPin, Mail, Zap, Activity, Camera, ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
  PolarRadiusAxis, Radar, Tooltip, XAxis, LineChart, Line, CartesianGrid
} from 'recharts';
import { User, PsychicMap } from '../types';

interface DashboardProps {
  isAdmin: boolean;
  setView: (view: any) => void;
}

const PSYCHIC_MAP_KEY = 'perene_psychic_map';
const SAVED_PATH_KEY = 'perene_saved_path';
const USER_PROFILE_KEY = 'perene_user_profile';
const CONTENT_PROGRESS_KEY = 'perene_content_progress';
const ACTIVE_ICEBERG_KEY = 'perene_active_iceberg_level';
const USERS_DB_KEY = 'perene_users_database';

const Dashboard: React.FC<DashboardProps> = ({ isAdmin, setView }) => {
  const [psychicMap, setPsychicMap] = useState<PsychicMap>({ conscious: 20, preconscious: 15, unconscious: 5 });
  const [contentProgress, setContentProgress] = useState<Record<string, number>>({});
  const [realUserCount, setRealUserCount] = useState(0);
  
  const [activeIcebergLevel, setActiveIcebergLevel] = useState<null | 'conscious' | 'preconscious' | 'unconscious'>(() => {
    const saved = localStorage.getItem(ACTIVE_ICEBERG_KEY);
    return (saved as 'conscious' | 'preconscious' | 'unconscious') || null;
  });

  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [profile, setProfile] = useState<User>(() => {
    const saved = localStorage.getItem(USER_PROFILE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      name: "Explorador",
      fullName: "Explorador da Alma Perene",
      role: 'client',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=perene`,
      email: "contato@perene.app",
      address: "São Paulo, Brasil",
      bio: "Buscando integrar o existencialismo de Sartre com a clínica freudiana.",
      interests: ["Psicanálise", "Arte Moderna", "Cinema Noir"],
      subscriptionPlan: 'Free'
    };
  });

  useEffect(() => {
    const savedMap = localStorage.getItem(PSYCHIC_MAP_KEY);
    const savedProgress = localStorage.getItem(CONTENT_PROGRESS_KEY);
    const savedProfile = localStorage.getItem(USER_PROFILE_KEY);
    const usersDbRaw = localStorage.getItem(USERS_DB_KEY);

    if (savedMap) setPsychicMap(JSON.parse(savedMap));
    if (savedProgress) setContentProgress(JSON.parse(savedProgress));
    if (savedProfile) setProfile(JSON.parse(savedProfile));
    
    if (usersDbRaw) {
      const db = JSON.parse(usersDbRaw);
      setRealUserCount(db.length);
    }
  }, []);

  useEffect(() => {
    if (activeIcebergLevel) {
      localStorage.setItem(ACTIVE_ICEBERG_KEY, activeIcebergLevel);
    } else {
      localStorage.removeItem(ACTIVE_ICEBERG_KEY);
    }
  }, [activeIcebergLevel]);

  const journeyData = [
    { day: 'D-20', expansao: 5 },
    { day: 'D-15', expansao: 12 },
    { day: 'D-10', expansao: 22 },
    { day: 'D-5', expansao: 35 },
    { day: 'Hoje', expansao: Math.round((psychicMap.conscious + psychicMap.preconscious + psychicMap.unconscious) / 3) },
  ];

  const radarData = [
    { subject: 'Filosofia', A: 120 },
    { subject: 'Arte', A: 98 },
    { subject: 'Cinema', A: 86 },
    { subject: 'Existencialismo', A: 115 },
    { subject: 'Psicanálise', A: 85 },
    { subject: 'Literatura', A: 70 },
  ];

  if (isAdmin) {
    return (
      <div className="space-y-12 animate-in fade-in duration-1000 pb-20 px-2">
        <header>
          <h2 className="text-4xl md:text-5xl serif italic gold-text">Monitor de Retenção Ativa</h2>
          <p className="text-gray-500 italic mt-2">Visão administrativa da economia subjetiva.</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           <div className="bg-[#0A0A0A] border border-white/10 rounded-[40px] p-10 shadow-2xl">
              <h3 className="text-2xl serif mb-6 text-white flex items-center gap-3"><Users className="text-yellow-600" /> Identidades Reais</h3>
              <p className="text-sm text-gray-500 font-serif italic mb-8">Usuários únicos cadastrados na sua base local do aplicativo.</p>
              <div className="text-5xl font-black gold-text">{realUserCount}</div>
              <button onClick={() => setView('crm')} className="mt-8 text-[10px] font-black uppercase tracking-widest text-yellow-600 flex items-center gap-2 hover:translate-x-2 transition-all">Ver todos no CRM <ArrowUpRight size={14} /></button>
           </div>
           <div className="bg-[#0A0A0A] border border-white/10 rounded-[40px] p-10 shadow-2xl">
              <h3 className="text-2xl serif mb-6 text-white flex items-center gap-3"><Activity className="text-yellow-600" /> Saúde do Acervo</h3>
              <p className="text-sm text-gray-500 font-serif italic mb-8">Taxa de engajamento nos conteúdos integrados.</p>
              <div className="text-5xl font-black gold-text">74.2%</div>
           </div>
           <div className="bg-[#0A0A0A] border border-white/10 rounded-[40px] p-10 shadow-2xl h-[350px] lg:col-span-1">
              <h3 className="text-xl serif mb-4 text-white">Geometria Global</h3>
              <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} />
                    <Radar name="Interesse" dataKey="A" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.4} />
                 </RadarChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-20 pb-32 animate-in fade-in duration-1000 px-2">
      <section className="relative bg-[#0A0A0A] border-2 border-yellow-600/10 rounded-[60px] p-10 md:p-16 flex flex-col items-center gap-14 shadow-2xl bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]">
        <div className="w-full flex flex-col md:flex-row gap-12 items-center relative z-10">
           <div className="relative shrink-0 group">
             <div className="w-40 h-40 md:w-56 md:h-56 p-2 gold-gradient rounded-full shadow-2xl border-4 border-black bg-black overflow-hidden relative transition-transform duration-700 group-hover:scale-105">
                <img src={profile.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                <button 
                   onClick={() => setIsEditingProfile(true)}
                   className="absolute bottom-2 right-2 p-3 bg-black/80 rounded-full text-yellow-600 border border-yellow-600/30 hover:scale-110 transition-all shadow-xl"
                >
                   <Camera size={18} />
                </button>
             </div>
           </div>
           <div className="flex-1 text-center md:text-left space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                 <div>
                    <h2 className="text-5xl md:text-7xl serif font-bold gold-text tracking-tighter leading-none">{profile.name}</h2>
                    <p className="text-gray-500 font-serif italic text-lg mt-2">{profile.fullName}</p>
                 </div>
                 <div className="flex gap-4 justify-center md:justify-start">
                    <button 
                       onClick={() => setShowSubscriptionModal(true)} 
                       className="px-8 py-4 bg-yellow-600 text-black rounded-full font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-3 hover:scale-105 transition-all"
                    >
                       <Zap size={18} /> Assinatura
                    </button>
                    <button 
                       onClick={() => setIsEditingProfile(true)}
                       className="px-8 py-4 bg-white/5 border border-white/10 rounded-full text-gray-300 font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                    >
                       Editar Perfil
                    </button>
                 </div>
              </div>
              <div className="flex flex-col md:flex-row gap-6 text-gray-400 text-sm">
                 <div className="flex items-center gap-2"><MapPin size={16} className="text-yellow-600" /> {profile.address}</div>
                 <div className="flex items-center gap-2 font-bold"><Mail size={16} className="text-yellow-600" /> {profile.email}</div>
                 <div className="flex items-center gap-2"><Activity size={16} className="text-yellow-600" /> Plano: <b>{profile.subscriptionPlan || 'Gratuito'}</b></div>
              </div>
              <p className="text-gray-400 font-serif italic text-lg max-w-2xl border-l-2 border-yellow-600/20 pl-6 py-2">
                 {profile.bio}
              </p>
           </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-[#0A0A0A] border-2 border-white/10 p-10 rounded-[60px] shadow-2xl relative overflow-hidden group">
           <div className="flex justify-between items-center mb-10">
             <h3 className="text-3xl serif text-white flex items-center gap-3"><Activity className="text-yellow-600" /> Percurso de Conteúdo</h3>
             <div className="px-5 py-2 bg-yellow-900/10 border border-yellow-600/20 rounded-full text-yellow-500 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Clock size={12} /> {Object.keys(contentProgress).length} Acessos
             </div>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={journeyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="day" stroke="#444" tick={{fontSize: 10}} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #D4AF37', borderRadius: '15px' }} />
                    <Line type="monotone" dataKey="expansao" stroke="#D4AF37" strokeWidth={5} dot={{ r: 6, fill: '#D4AF37' }} activeDot={{ r: 10 }} name="Expansão Psíquica" />
                 </LineChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-[#0A0A0A] border-2 border-white/10 p-10 rounded-[60px] flex flex-col items-center shadow-2xl">
           <h3 className="text-2xl serif mb-10 text-center text-white">Mapa Psíquico</h3>
           <div className="relative w-full aspect-[2/3] flex items-center justify-center">
              <svg viewBox="0 0 200 300" className="w-full h-full animate-float">
                <path d="M100 20 L160 100 L40 100 Z" className={`iceberg-node cursor-pointer transition-all duration-700 ${activeIcebergLevel === 'conscious' ? 'fill-yellow-600 scale-105' : 'fill-white/10'}`} onClick={() => setActiveIcebergLevel('conscious')} />
                <path d="M40 105 L160 105 L180 200 L20 200 Z" className={`iceberg-node cursor-pointer transition-all duration-700 ${activeIcebergLevel === 'preconscious' ? 'fill-yellow-600/60 scale-105' : 'fill-white/5'}`} onClick={() => setActiveIcebergLevel('preconscious')} />
                <path d="M20 205 L180 205 L160 280 L40 280 Z" className={`iceberg-node cursor-pointer transition-all duration-700 ${activeIcebergLevel === 'unconscious' ? 'fill-yellow-900/80 scale-105' : 'fill-white/5'}`} onClick={() => setActiveIcebergLevel('unconscious')} />
              </svg>
              {activeIcebergLevel && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 p-6 bg-black border border-yellow-600/30 rounded-[30px] shadow-2xl z-20 text-center">
                   <p className="text-[9px] font-black text-yellow-600 uppercase tracking-widest mb-2">{activeIcebergLevel}</p>
                   <p className="text-4xl font-bold gold-text">{psychicMap[activeIcebergLevel]}%</p>
                </div>
              )}
           </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] border-2 border-white/10 p-12 rounded-[60px] shadow-2xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="absolute inset-0 bg-yellow-600/5 blur-[100px] pointer-events-none" />
          <div className="max-w-xl text-center md:text-left relative z-10">
             <h3 className="text-5xl md:text-6xl serif mb-6 text-white gold-text italic">Geometria do Interesse</h3>
             <p className="text-lg text-gray-400 font-serif italic leading-relaxed">
               Mapeamento automatizado dos seus vetores de desejo. Analisamos cada interação no acervo perene para construir o seu perfil intelectual e existencial.
             </p>
          </div>
          <div className="h-[500px] flex-1 relative z-10 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                   <PolarGrid stroke="#333" />
                   <PolarAngleAxis dataKey="subject" tick={{ fill: '#D4AF37', fontSize: 12, fontWeight: 'bold' }} />
                   <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                   <Radar name="Intensidade" dataKey="A" stroke="#D4AF37" strokeWidth={3} fill="#D4AF37" fillOpacity={0.4} />
                   <Tooltip contentStyle={{ backgroundColor: '#000', borderRadius: '20px', border: '2px solid #D4AF37', color: '#FFF' }} />
                </RadarChart>
             </ResponsiveContainer>
          </div>
      </section>
    </div>
  );
};

export default Dashboard;
