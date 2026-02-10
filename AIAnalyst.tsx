
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquareQuote, History, User, Bot, Loader2, AlertTriangle, ShieldAlert, Clock, Info } from 'lucide-react';
import { getAIAnalysis } from '../services/geminiService';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIAnalystProps {
  isAdmin: boolean;
}

const AIAnalyst: React.FC<AIAnalystProps> = ({ isAdmin }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Espaço de Escuta Coletiva Não Terapêutica. Aqui refinamos a escuta do projeto através das artes e da filosofia. Qual ponto do seu desenvolvimento gostaria de ajustar hoje?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulação de tempo de resposta não imediato para garantir reflexão e "enquadre"
    await new Promise(resolve => setTimeout(resolve, 2000));

    const aiResponse = await getAIAnalysis(inputValue);
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse || "O silêncio é parte da obra. Reformule sua dúvida técnica ou reflexão sobre o conteúdo.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto border border-white/5 bg-[#0A0A0A] rounded-3xl overflow-hidden shadow-2xl relative">
      
      {showTerms && (
        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-8">
           <div className="bg-[#0D0D0D] border border-yellow-900/30 p-10 rounded-[40px] max-w-xl shadow-2xl animate-in zoom-in duration-500 text-center">
              <ShieldAlert size={48} className="text-yellow-600 mx-auto mb-6" />
              <h3 className="text-2xl serif mb-4">Aviso de Escuta Coletiva</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 italic font-serif">
                Este é um espaço de suporte para <b>ajuste de serviço, novos conteúdos, refinamento da escuta e relatórios</b>. 
                NÃO é atendimento clínico. Não permite confissão sem contenção ou transferência sem enquadre. 
                As respostas não são imediatas e estão sob moderação silenciosa.
              </p>
              <button 
                onClick={() => setShowTerms(false)}
                className="w-full py-4 gold-gradient text-black font-black rounded-2xl uppercase text-xs tracking-widest shadow-xl"
              >
                Compreendo e Aceito o Enquadre
              </button>
           </div>
        </div>
      )}

      {/* AI Header */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 gold-gradient rounded-2xl flex items-center justify-center text-black">
            <MessageSquareQuote size={24} />
          </div>
          <div>
            <h3 className="text-xl serif font-bold">Laboratório de Escuta</h3>
            <p className="text-[9px] text-yellow-600/70 font-black uppercase tracking-widest flex items-center gap-2">
              <Clock size={10} /> Resposta Reflexiva
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-gray-500 hover:text-white transition-colors" title="Ajuda"><Info size={20} /></button>
          <button className="p-2 text-gray-500 hover:text-white transition-colors"><History size={20} /></button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]"
      >
        <div className="flex justify-center mb-10">
           <span className="px-6 py-2 bg-yellow-900/10 border border-yellow-900/20 text-[9px] font-black text-yellow-600 uppercase tracking-[0.3em] rounded-full">
             Sessão de Apoio Técnico e Conteúdo
           </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                msg.role === 'user' ? 'bg-white/5 border-white/10' : 'gold-gradient border-none'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} className="text-black" />}
              </div>
              <div className={`p-6 rounded-3xl leading-relaxed whitespace-pre-wrap text-sm ${
                msg.role === 'user' 
                  ? 'bg-yellow-900/10 border border-yellow-900/20 text-gray-200' 
                  : 'bg-[#0F0F0F] border border-white/5 text-gray-300 shadow-2xl font-serif italic'
              }`}>
                {msg.content}
                <div className={`text-[10px] mt-4 font-mono opacity-30 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 items-center bg-white/5 p-4 rounded-3xl border border-white/10 animate-pulse">
              <Loader2 className="animate-spin text-yellow-600" size={18} />
              <span className="text-xs text-gray-500 serif italic">A escuta está sendo processada...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white/[0.02] border-t border-white/5">
        <div className="relative group">
          <textarea 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Sugestões de conteúdo, dúvidas sobre trilhas ou ajustes no serviço..."
            className="w-full bg-black/40 border border-white/10 rounded-[30px] py-5 pl-8 pr-16 text-sm min-h-[120px] resize-none focus:outline-none focus:border-yellow-900/50 transition-all placeholder:italic placeholder:text-gray-700"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !inputValue.trim()}
            className="absolute right-5 bottom-5 p-3.5 gold-gradient text-black rounded-2xl hover:scale-110 transition-transform disabled:opacity-50 disabled:grayscale shadow-lg shadow-yellow-900/20"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="flex items-center justify-center gap-4 mt-6">
           <p className="text-[9px] text-gray-600 uppercase tracking-widest flex items-center gap-1">
             <ShieldAlert size={10} /> Moderação Silenciosa Ativa
           </p>
           <p className="text-[9px] text-gray-600 uppercase tracking-widest flex items-center gap-1">
             <AlertTriangle size={10} /> Não é Terapia
           </p>
        </div>
      </div>
    </div>
  );
};

export default AIAnalyst;
