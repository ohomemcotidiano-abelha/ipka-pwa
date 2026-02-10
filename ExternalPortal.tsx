
import React from 'react';
import { 
  ExternalLink, 
  BookOpen, 
  ArrowUpRight,
  Sparkles,
  Globe,
  FileText
} from 'lucide-react';

interface ExternalWindow {
  id: string;
  title: string;
  source: string;
  url: string;
  category: string;
  description: string;
}

const portalItems: ExternalWindow[] = [
  {
    id: 'paulo-frade-estetica',
    title: 'A experiência estética da angústia existencial presente na obra de Paulo Frade e outros artistas – Sobre a Kalloneímeia',
    source: 'Paulo Frade',
    url: 'https://paulofrade.com.br/paulo-frade/',
    category: 'Existencialismo',
    description: 'Um ensaio denso sobre a "Kalloneímeia", investigando como o sofrimento e a angústia sartreana são transmutados em beleza imortal através da técnica clássica e do olhar existencial.'
  },
  {
    id: 'paulo-frade-morte',
    title: 'O Pintor, Vence a Morte',
    source: 'Ensaios Perenes',
    url: 'https://paulofrade.com.br/o-pintor-vence-a-morte/',
    category: 'Filosofia da Arte',
    description: 'A obra de arte como um triunfo sobre a finitude. Uma reflexão sobre a imortalidade da alma impressa na tela e o papel do artista como guardião da presença humana no tempo.'
  },
  {
    id: 'paulo-frade-jesus',
    title: 'Análise fenomenológica e existencial da obra “Jesus olhos Serenos”, do pintor clássico Paulo Frade',
    source: 'Crítica Clínica',
    url: 'https://paulofrade.com.br/analise-fenomenologica-e-existencial-da-obra-jesus-olhos-serenos-do-pintor-classico-paulo-frade/',
    category: 'Fenomenologia',
    description: 'Um mergulho analítico no olhar que transcende a técnica. Como a fenomenologia explica o impacto subjetivo da obra sacra na psique contemporânea.'
  },
  {
    id: 'medium-nibelungo',
    title: 'Entre o Mito e o Conto: A arte sacra e a psique humana em contraste com a arte moderna e o desejo',
    source: 'Medium / Nibelungo',
    url: 'https://medium.com/@revistanibelungo/entre-o-mito-e-o-conto-a-arte-sacra-e-a-psique-humana-em-contraste-com-a-arte-moderna-e-o-desejo-2e078e246b09',
    category: 'Psicanálise Perene',
    description: 'O embate entre a transcendência do sagrado e a efemeridade do desejo moderno. Uma análise sobre o deslocamento do sentido na cultura do consumo e na busca pelo Ser.'
  }
];

const ExternalPortal: React.FC = () => {
  const handleOpenLink = (item: ExternalWindow) => {
    const STORAGE_KEY = 'perene_content_progress';
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    const progressMap = savedProgress ? JSON.parse(savedProgress) : {};
    
    progressMap[item.id] = 100;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));

    window.open(item.url, '_blank');
  };

  return (
    <div className="space-y-16 pb-24 animate-in fade-in duration-1000 px-2">
      
      {/* Header Section */}
      <section className="border-b border-white/5 pb-12">
        <h3 className="text-5xl serif gold-text italic tracking-tighter mb-4">Acervo de Textos</h3>
        <p className="text-gray-500 font-serif italic text-lg max-w-2xl">
          Curadoria de manuscritos e ensaios originais integrados. O conhecimento que precede a técnica e fundamenta a autoridade.
        </p>
      </section>

      {/* Exploration Grid */}
      <section className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
           {portalItems.map((item) => (
             <div 
               key={item.id} 
               onClick={() => handleOpenLink(item)}
               className="bg-[#0A0A0A] border-2 border-white/5 p-10 rounded-[50px] hover:border-yellow-600/50 hover:scale-[1.02] transition-all duration-700 group cursor-pointer flex flex-col shadow-2xl overflow-hidden relative min-h-[520px]"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-10 pointer-events-none" />
                
                {/* Premium Placeholder */}
                <div className="w-full aspect-[4/3] rounded-[40px] bg-white/[0.03] border border-white/10 mb-8 flex flex-col items-center justify-center text-yellow-600/20 group-hover:text-yellow-600 transition-all shadow-inner overflow-hidden">
                   <FileText size={48} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-700" />
                   <div className="mt-4 text-[8px] font-black uppercase tracking-[0.5em] opacity-40 group-hover:opacity-100 transition-opacity">Escrita Original</div>
                </div>

                <div className="flex items-center gap-4 mb-6 relative z-10">
                   <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-yellow-600/60 group-hover:bg-yellow-600 group-hover:text-black transition-all">
                      <Globe size={20} />
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">{item.source}</p>
                </div>

                <h4 className="font-bold text-xl serif italic mb-4 group-hover:text-yellow-400 transition-colors leading-tight text-white relative z-10 line-clamp-3">{item.title}</h4>
                <p className="text-xs text-gray-500 line-clamp-4 italic mb-10 flex-1 leading-relaxed font-serif relative z-10">{item.description}</p>
                
                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-yellow-600 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 relative z-10">
                   Acessar Leitura <ArrowUpRight size={18} />
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="text-center py-20 border-t border-white/5">
         <div className="w-16 h-16 bg-yellow-900/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-yellow-900/20">
            <Sparkles size={24} className="text-yellow-600" />
         </div>
         <p className="text-gray-500 font-serif italic text-xl mb-10 max-w-2xl mx-auto">"O texto é um pretexto para o encontro entre duas subjetividades famintas de sentido."</p>
         <button 
           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
           className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-700 hover:text-yellow-600 transition-colors"
         >
           Retornar ao Ápice do Acervo
         </button>
      </section>
    </div>
  );
};

export default ExternalPortal;
