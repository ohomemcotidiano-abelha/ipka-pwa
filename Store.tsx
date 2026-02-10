
import React from 'react';
import { ShoppingCart, ExternalLink, BookOpen, Video, Instagram, ArrowUpRight, CheckCircle2, Film, Users, ShieldCheck, Sparkles, Star, Crown, Book, NotebookPen, CalendarCheck, Heart, Wind, Shield } from 'lucide-react';
import { ContentType } from '../types';

interface StoreProps {
  isAdmin: boolean;
}

const amazonBooks = [
  { 
    title: 'A Filosofia Presente na obra de Guilherme de Sá', 
    desc: 'Análise densa sobre as camadas existenciais e poéticas na lírica de um dos maiores compositores contemporâneos.', 
    link: 'https://amzn.to/4aBMmxz' 
  },
  { 
    title: 'O Rapto de Cora e a Misantropia Perene', 
    desc: 'Um mergulho na psique solitária e na busca pelo sentido através do mito e da filosofia existencial.', 
    link: 'https://amzn.to/4a4N3iM' 
  },
  { 
    title: 'Miscelânea', 
    desc: 'Miscelânea é um romance filosófico, porque toda a sua base é o autoconhecimento. - Catarina levava uma vida infeliz no seu noivado e nas suas produções literárias. Após seu relacionamento terminar e esta conhecer Diego tocando em um bar próximo ao Parque de Ibirapuera, sua jornada para vencer a depressão e seus complexos pessoais se inicia. Ela precisa descobrir quem ela é e em quem pode se tornar após a frustração pessoal, não apenas se apaixodo novamente mas enfrentando todos os seus medos e falta de crença em si. No percurso, Diego conhece Helena em Florianópolis, uma fotógrafa que têm em seus olhos as marcas da liberdade no hoje e do abuso sexual que sofrera na infância. Três pessoas, três histórias, um final. Este romance mostra o quanto a liberdade pessoal e a vida das outras pessoas são importantes para nosso desenvolvimento e entendimento de propósito no mundo. - Aperte os cintos, a viagem será longa, as crises e os fantasmas do passado serão febris, mas a experiência valerá a pena. - "Conheça-te a ti mesmo".', 
    link: 'https://amzn.to/4bL6KNM' 
  },
];

const Store: React.FC<StoreProps> = ({ isAdmin }) => {
  return (
    <div className="space-y-24 pb-32 animate-in fade-in duration-700 px-2">
      <header className="max-w-4xl">
        <h2 className="text-5xl md:text-6xl serif italic mb-6 gold-text">Acervo de Subjetivação</h2>
        <p className="text-gray-500 text-xl font-serif italic">"Investir em si mesmo é a única obra de arte que nunca perde o valor."</p>
      </header>

      {/* PLANO PERCURSO DO SER - R$ 147,90 */}
      <section className="relative">
        <div className="absolute -top-6 left-12 bg-yellow-600 text-black px-8 py-2 rounded-full font-black text-[9px] uppercase tracking-[0.4em] z-10 shadow-xl">
          Acesso ao Percurso
        </div>
        <div className="bg-[#080808] border border-yellow-600/20 rounded-[60px] p-10 md:p-16 flex flex-col lg:flex-row gap-12 items-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-yellow-600/[0.02] pointer-events-none" />
          
          <div className="flex-1 space-y-8 relative z-10">
            <div>
              <h3 className="text-4xl md:text-5xl serif gold-text italic mb-2">Percurso do Ser</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">R$ 147,90</span>
                <span className="text-xs font-black text-gray-600 uppercase tracking-widest">/ Mensal</span>
              </div>
            </div>

            <p className="text-gray-400 font-serif italic text-lg leading-relaxed max-w-2xl">
              Uma imersão contínua na Psicanálise Perene. Este plano foi desenhado para quem deseja transformar a própria vida em um diário de autoconsciência e profundidade existencial.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Sparkles, text: 'Acesso total a todos os conteúdos Premium do App' },
                { icon: Film, text: 'Cine-Clube Internacional: 1 Filme + Análise por mês' },
                { icon: Star, text: 'BÔNUS: 3 Encontros Únicos com Dr. Ricardo Abelha' },
                { icon: NotebookPen, text: 'Criação de Diário Biográfico (Agendamento obrigatório)' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-yellow-600/10 flex items-center justify-center text-yellow-600 group-hover:bg-yellow-600 group-hover:text-black transition-all">
                    <item.icon size={18} />
                  </div>
                  <span className="text-xs font-bold text-gray-300 tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="bg-yellow-900/10 border border-yellow-900/20 p-6 rounded-[30px] flex gap-4 items-start">
              <Heart className="text-yellow-600 shrink-0" size={20} />
              <p className="text-[11px] text-gray-400 font-serif italic leading-relaxed">
                O ciclo de 3 encontros bônus tem como foco exclusivo o <strong>desenvolvimento de autoconsciência e intimidade emocional consigo mesmo</strong> através da escrita biográfica orientada.
              </p>
            </div>

            <a 
              href="https://www.asaas.com/c/durcbllu35abxgpe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-12 py-6 gold-gradient text-black font-black rounded-full text-xs uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all group"
            >
              Iniciar Percurso Agora <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="w-full lg:w-[350px] aspect-square rounded-[50px] overflow-hidden border border-yellow-600/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800" 
              alt="Escrita Analítica"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ANÁLISE EXISTENCIAL - R$ 550,00 */}
      <section className="relative">
        <div className="absolute -top-6 left-12 bg-yellow-800 text-white px-8 py-2 rounded-full font-black text-[9px] uppercase tracking-[0.4em] z-10 shadow-xl border border-yellow-600/30">
          Clínica & Sentido
        </div>
        <div className="bg-[#0A0A0A] border border-yellow-600/10 rounded-[60px] p-10 md:p-16 flex flex-col lg:flex-row gap-12 items-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-600/[0.03] blur-[100px] pointer-events-none" />
          
          <div className="flex-1 space-y-8 relative z-10">
            <div>
              <h3 className="text-4xl md:text-5xl serif gold-text italic mb-2">Análise Existencial</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">R$ 550,00</span>
                <span className="text-xs font-black text-gray-600 uppercase tracking-widest">/ Mensal</span>
              </div>
            </div>

            <p className="text-gray-400 font-serif italic text-lg leading-relaxed max-w-2xl">
              Escuta clínica ativa para problemas existenciais percorrendo Freud, Sartre, Kierkegaard e Viktor Frankl para compreender o sofrimento, o quadro clínico, trabalhar a liberdade e a responsabilidade além de uma redefinição de sentido.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Users, text: 'Acesso total a todas as Trilhas Premium' },
                { icon: Film, text: 'Cine-Clube Internacional: 1 Filme mensal' },
                { icon: Wind, text: 'Sessão Única de Hipnose Restaurativa' },
                { icon: ShieldCheck, text: 'Foco em Liberdade e Responsabilidade' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-yellow-600/10 flex items-center justify-center text-yellow-600 group-hover:bg-yellow-600 group-hover:text-black transition-all">
                    <item.icon size={18} />
                  </div>
                  <span className="text-xs font-bold text-gray-300 tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[30px]">
              <p className="text-[10px] text-gray-500 font-serif italic leading-relaxed">
                * A sessão única de hipnose incluída é voltada para relaxamento profundo ou restauração emocional, devendo ser agendada conforme disponibilidade.
              </p>
            </div>

            <a 
              href="https://www.asaas.com/c/yz9yneg66l9dzdkc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-12 py-6 gold-gradient text-black font-black rounded-full text-xs uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all group"
            >
              Iniciar a Análise Existencial <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="w-full lg:w-[400px] aspect-[4/5] rounded-[50px] overflow-hidden border border-yellow-600/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1200" 
              alt="Biblioteca Existencial"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* MODO DIVÃ - R$ 800,00 */}
      <section className="relative">
        <div className="absolute -top-6 right-12 bg-white/10 text-gray-300 px-8 py-2 rounded-full font-black text-[9px] uppercase tracking-[0.4em] z-10 border border-white/5 backdrop-blur-md">
          Experiência Absoluta
        </div>
        <div className="bg-[#050505] border border-white/5 rounded-[60px] p-10 md:p-16 flex flex-col lg:flex-row-reverse gap-12 items-center shadow-2xl bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]">
          <div className="flex-1 space-y-8">
            <h3 className="text-4xl md:text-5xl serif text-white italic mb-2">Modo Divã</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-yellow-600">R$ 800,00</span>
              <span className="text-xs font-black text-gray-600 uppercase tracking-widest">/ Mensal</span>
            </div>
            <p className="text-gray-500 font-serif italic text-lg leading-relaxed">
              A elite da jornada clínica. Suporte direto, sessões semanais e acesso ilimitado a todos os níveis do iceberg subjetivo.
            </p>
            <ul className="space-y-4">
              {[
                'Sessões Semanais Exclusivas',
                'Suporte VIP via WhatsApp Direto',
                'Análise Estética Personalizada',
                'Acesso a Seminários Fechados'
              ].map((perk, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-bold text-gray-400">
                  <CheckCircle2 size={16} className="text-yellow-600" /> {perk}
                </li>
              ))}
            </ul>
            <a 
              href="https://www.asaas.com/c/wug8gmi4boowxi4s" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-4 px-12 py-5 gold-gradient text-black font-black rounded-full text-[10px] uppercase tracking-[0.4em] shadow-xl hover:scale-[1.03] transition-all group"
            >
              Iniciar Modo Divã Agora <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
          <div className="w-full lg:w-[350px] aspect-square rounded-[50px] overflow-hidden border border-white/5 shadow-2xl grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover" 
              alt="Modo Divã" 
            />
          </div>
        </div>
      </section>

      {/* ACERVO AMAZON */}
      <section className="space-y-12">
        <div className="flex items-center gap-4 border-b border-white/5 pb-8">
           <Book size={32} className="text-yellow-600" />
           <h3 className="text-4xl serif italic text-gray-300 tracking-tight">Publicações na Amazon</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {amazonBooks.map((book, i) => (
            <a 
              key={i} 
              href={book.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#0A0A0A] border border-white/5 p-10 rounded-[50px] hover:border-yellow-600/30 transition-all flex flex-col group shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-yellow-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-yellow-600 group-hover:bg-yellow-600 group-hover:text-black transition-all mb-8 shadow-inner relative z-10">
                <BookOpen size={24} />
              </div>
              <h4 className="font-bold text-xl serif mb-4 text-white group-hover:text-yellow-400 transition-colors leading-tight relative z-10">{book.title}</h4>
              <p className="text-sm text-gray-500 mb-10 font-serif italic leading-relaxed flex-1 relative z-10">{book.desc}</p>
              <div className="flex items-center gap-3 text-yellow-600 font-black text-[9px] uppercase tracking-[0.3em] relative z-10">
                Ver na Amazon <ArrowUpRight size={16} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* RODAPÉ INTEGRADO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { 
              title: 'Seminário - Caminhos da Consciência', 
              desc: 'O "Seminário Caminhos da Consciência" é uma jornada transformadora de autoconhecimento e despertar interior. Composto por cinco encontros profundos, ele reúne o poder da psicanálise, da filosofia e da mitologia para desvendar os mistérios da alma humana. Aqui, você aprenderá a quebrar padrões limitantes, explorar os recantos mais profundos da sua mente e descobrir quem você realmente é. Cada sessão é um convite para libertar-se dos medos que o prendem, abraçar sua verdadeira essência e viver com propósito e liberdade. Este não é apenas um seminário; é o primeiro passo para a sua revolução pessoal. Se você busca sentido, clareza e uma vida mais autêntica, o "Caminhos da Consciência" é a chave para abrir as portas de um novo mundo interior.', 
              icon: Video, 
              color: 'text-orange-500',
              link: 'https://pay.hotmart.com/Q95267671R?bid=1770676615365'
            },
            { 
              title: 'Formação clínica', 
              desc: 'O Dr. Ricardo Abelha é o único intelectual do Brasil, analisando arte e artistas vivos, dando sentido às suas obras; tendo escrito o primeiro e único livro sobre a obra do Poeta, ex vocalista da banda Rosa de Saron, Guilherme de Sá, após 25 anos de carreira. E o único a analisar a obra do pintor clássico barroco Paulo Frade, sendo respectivamente autorizado por ambos artistas vivos como guardião de suas obras e sentido; protegendo seu legado. Estudar com o Dr. Ricardo Abelha, que é parceiro do CBPC (Conselho Brasileiro de Psicanálise Clínica), é mais do que prestígio: é sinônimo de qualidade e autoridade civilizacional.', 
              icon: 'shield-brasao', 
              color: 'text-yellow-600',
              link: 'https://drkakaabelhaoficial.pages.net.br/formacao-em-psicanalise?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnFBKOH6zOskuHcvzBT0IV9-UZMAKalCDcveFLpos2B7uWcFSTPiEi8XApYCo_aem_DBv3e6lzq-0JdkF9PFtGow'
            },
          ].map((card, i) => (
            <div key={i} className="bg-[#0A0A0A] border border-white/5 p-12 rounded-[50px] hover:border-yellow-600/20 transition-all flex flex-col group shadow-xl bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]">
              <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center ${card.color} group-hover:scale-110 transition-transform mb-8 shadow-inner overflow-hidden`}>
                {card.icon === 'shield-brasao' ? (
                  <img 
                    src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/perene-brasao-shield.png" 
                    alt="Brasão IPKA" 
                    className="w-full h-full object-contain p-1 opacity-80 group-hover:opacity-100" 
                    onError={(e) => {
                      e.currentTarget.src = "https://paulofrade.com.br/wp-content/uploads/2023/11/autorretrato-paulofrade.jpg";
                    }}
                  />
                ) : (
                  <card.icon size={28} />
                )}
              </div>
              <h4 className="font-bold text-2xl serif mb-4 group-hover:text-white transition-colors">{card.title}</h4>
              <p className="text-sm text-gray-500 mb-10 font-serif italic leading-relaxed line-clamp-6 group-hover:line-clamp-none transition-all duration-500">{card.desc}</p>
              {card.link && (
                <a 
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center gap-4 text-yellow-600 font-black text-[9px] uppercase tracking-[0.4em] hover:translate-x-3 transition-all"
                >
                  {card.title.includes('Formação') ? 'Ver Detalhes da Formação' : 'Garantir Vaga no Seminário'} <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          ))}
      </section>
    </div>
  );
};

export default Store;
