
import React, { useState, useEffect, useMemo } from 'react';
import { Play, Lock, Bookmark, BookOpen, Film, Music, Palette, Share2, FileText, CheckCircle, Heart, X, ArrowUpRight, Clock, Instagram as InstagramIcon } from 'lucide-react';
import { ContentType, PsychicMap } from '../types';

const categories = [
  { name: 'Filosofia Existencial', icon: BookOpen },
  { name: 'Psicanálise de Arte', icon: Palette },
  { name: 'Cinema & Sombra', icon: Film },
  { name: 'Música & Melancolia', icon: Music },
];

const mockItems = [
  { id: '1', title: 'O Grito de Munch', type: ContentType.COURSE, thumb: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800', cat: 'Pintura', url: 'https://perene.app/o-grito' },
  { id: '2', title: 'Beethoven & O Abismo', type: ContentType.SEMINAR, thumb: 'https://images.unsplash.com/photo-1520529602732-929c5bd3128e?auto=format&fit=crop&q=80&w=800', cat: 'Música', url: 'https://perene.app/beethoven' },
  { id: '3', title: 'Freud encontra Sartre', type: ContentType.COURSE, thumb: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800', cat: 'Filosofia', url: 'https://perene.app/freud-sartre' },
  { id: '4', title: 'Autorretrato: A Busca do Ser', type: ContentType.ARTICLE, thumb: '', cat: 'Literatura', url: 'https://paulofrade.com.br/autorretrato-busca-do-ser-historia-da-arte/' },
  { id: '5', title: 'Tarkovsky e o Sagrado', type: ContentType.COURSE, thumb: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800', cat: 'Cinema', url: 'https://perene.app/tarkovsky' },
  { id: '6', title: 'A Angústia do Nada', type: ContentType.ARTICLE, thumb: '', cat: 'Ensaios', url: 'https://medium.com/@ricardoabelha/angustia-sartre' },
  { id: '7', title: 'Instagram: Drops de Heidegger', type: ContentType.INSTAGRAM, thumb: '', cat: 'Drops', url: 'https://instagram.com/p/heid' },
];

const STORAGE_KEY = 'perene_content_progress';
const SAVED_PATH_KEY = 'perene_saved_path';
const PSYCHIC_MAP_KEY = 'perene_psychic_map';

const ContentTrails: React.FC = () => {
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    const savedPath = localStorage.getItem(SAVED_PATH_KEY);
    if (savedProgress) setProgressMap(JSON.parse(savedProgress));
    if (savedPath) setSavedIds(JSON.parse(savedPath));
  }, []);

  const handleAction = (item: typeof mockItems[0]) => {
    const nextProgress = 100;
    const newMap = { ...progressMap, [item.id]: nextProgress };
    setProgressMap(newMap);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newMap));
    updatePsychicMap(item.type, 5);
    window.open(item.url, '_blank');
  };

  const updatePsychicMap = (type: ContentType, weight: number) => {
    const mapStr = localStorage.getItem(PSYCHIC_MAP_KEY);
    const map: PsychicMap = mapStr ? JSON.parse(mapStr) : { conscious: 20, preconscious: 15, unconscious: 5 };
    if (type === ContentType.ARTICLE || type === ContentType.INSTAGRAM) map.conscious = Math.min(100, map.conscious + weight);
    else if (type === ContentType.COURSE || type === ContentType.SEMINAR) map.preconscious = Math.min(100, map.preconscious + weight);
    else map.unconscious = Math.min(100, map.unconscious + weight);
    localStorage.setItem(PSYCHIC_MAP_KEY, JSON.stringify(map));
  };

  const toggleSave = (id: string) => {
    const newSaved = savedIds.includes(id) ? savedIds.filter(i => i !== id) : [...savedIds, id];
    setSavedIds(newSaved);
    localStorage.setItem(SAVED_PATH_KEY, JSON.stringify(newSaved));
  };

  return (
    <div className="space-y-16 pb-24 animate-in fade-in duration-1000 px-2">
      <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar px-2">
        {categories.map(cat => (
          <button key={cat.name} className="flex items-center gap-3 bg-white/5 px-8 py-4 rounded-full hover:bg-yellow-600 hover:text-black transition-all whitespace-nowrap border border-white/5 font-bold shadow-xl hover:scale-105 active:scale-95">
            <cat.icon size={20} /> {cat.name}
          </button>
        ))}
      </div>

      <section className="space-y-10">
        <h3 className="text-5xl serif gold-text italic tracking-tighter">Trilha: A Anatomia da Melancolia</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-10">
          {mockItems.map((item) => {
            const isArticle = item.type === ContentType.ARTICLE;
            const isInstagram = item.type === ContentType.INSTAGRAM;
            const forcePlaceholder = isArticle || isInstagram || !item.thumb;
            const progress = progressMap[item.id] || 0;
            
            return (
              <div 
                key={item.id} 
                onClick={() => handleAction(item)}
                className="relative aspect-[2/3] rounded-[40px] overflow-hidden group cursor-pointer border-2 border-white/5 shadow-2xl transition-all duration-700 hover:scale-105 hover:border-yellow-600/50 bg-[#0A0A0A]"
              >
                {!forcePlaceholder ? (
                  <img src={item.thumb} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 opacity-60 group-hover:opacity-100 grayscale-[50%] group-hover:grayscale-0 scale-105 group-hover:scale-110" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] relative">
                    <div className="absolute inset-0 bg-yellow-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="w-24 h-24 mb-6 rounded-[32px] bg-white/[0.03] border border-white/10 flex items-center justify-center text-yellow-600/20 group-hover:text-yellow-600 transition-all shadow-inner relative z-10">
                      {isInstagram ? <InstagramIcon size={48} /> : <FileText size={48} />}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-yellow-600/20 text-center group-hover:text-yellow-600 transition-colors relative z-10">
                      {isInstagram ? 'Instagram Perene' : 'Escrita Original'}
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                
                <div className="absolute top-6 right-6 z-20">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleSave(item.id); }}
                    className={`p-3 rounded-2xl backdrop-blur-3xl border transition-all duration-500 ${savedIds.includes(item.id) ? 'bg-yellow-600 border-yellow-600 text-black scale-110' : 'bg-black/40 border-white/10 text-white hover:border-yellow-600'}`}
                  >
                    <Bookmark size={16} fill={savedIds.includes(item.id) ? "currentColor" : "none"} />
                  </button>
                </div>

                {progress > 0 && (
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-white/10 z-30">
                    <div className="h-full bg-yellow-600 shadow-[0_0_15px_#D4AF37]" style={{ width: `${progress}%` }} />
                  </div>
                )}

                <div className="absolute bottom-0 left-0 p-8 w-full z-20 transition-transform group-hover:translate-y-[-10px]">
                  <p className="text-yellow-600 text-[10px] font-black uppercase tracking-[0.4em] mb-2">{item.cat}</p>
                  <h4 className="text-2xl font-bold serif italic text-white group-hover:text-yellow-400 transition-colors leading-tight line-clamp-2">{item.title}</h4>
                  <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all translate-y-6 group-hover:translate-y-0 flex justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-2xl hover:bg-yellow-600 hover:scale-110 transition-all"><ArrowUpRight size={24} /></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default funcion ContentTrails () {
  return (
    <div>
      {/* conteúdo */}
      </div>
     );
 }
;
