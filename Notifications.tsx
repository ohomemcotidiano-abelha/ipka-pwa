
import React from 'react';
import { BookOpen, Film, Instagram, ExternalLink, Sparkles } from 'lucide-react';

const notifications = [
  { 
    id: 1, 
    type: 'amazon', 
    title: 'Novo Livro: O Inconsciente Estético', 
    desc: 'Disponível na Amazon com 20% off.',
    icon: BookOpen,
    color: 'text-yellow-600'
  },
  { 
    id: 2, 
    type: 'ig', 
    title: 'Live: Sartre & Cinema Noir', 
    desc: 'Começa em 30 minutos no perfil.',
    icon: Instagram,
    color: 'text-pink-500'
  },
  { 
    id: 3, 
    type: 'film', 
    title: 'Obra Sugerida: Stalker (1979)', 
    desc: 'Assista antes da aula de amanhã.',
    icon: Film,
    color: 'text-blue-500'
  },
  { 
    id: 4, 
    type: 'free', 
    title: 'Ensaio Aberto: Melancolia', 
    desc: 'Leia agora no nosso Medium.',
    icon: Sparkles,
    color: 'text-green-500'
  },
];

const Notifications: React.FC = () => {
  return (
    <div className="space-y-1">
      {notifications.map((n) => (
        <div key={n.id} className="p-4 hover:bg-white/5 transition-colors rounded-xl cursor-pointer group">
          <div className="flex gap-4">
            <div className={`p-2 bg-white/5 rounded-lg ${n.color}`}>
              <n.icon size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold leading-tight">{n.title}</p>
              <p className="text-xs text-gray-500 mt-1">{n.desc}</p>
              <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Acessar Agora <ExternalLink size={10} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notifications;
