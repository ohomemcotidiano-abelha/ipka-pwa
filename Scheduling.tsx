
import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, AlertCircle, ChevronLeft, ChevronRight, X as XIcon, BellRing, ShieldCheck, CheckCircle } from 'lucide-react';

interface SchedulingProps {
  isAdmin: boolean;
}

const RESCHEDULE_KEY = 'perene_reschedule_data';

const Scheduling: React.FC<SchedulingProps> = ({ isAdmin }) => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [rescheduleData, setRescheduleData] = useState(() => {
    const saved = localStorage.getItem(RESCHEDULE_KEY);
    return saved ? JSON.parse(saved) : { count: 0, lastDate: null };
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const hours = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  const bookedDates = [12, 14, 15, 18, 22, 26, 27];

  const handleConfirm = () => {
    if (!selectedDate) return;
    
    const isFirstTime = rescheduleData.count === 0;
    const newCount = rescheduleData.count + 1;
    const newData = { count: newCount, lastDate: `Setembro, ${selectedDate}` };
    
    setRescheduleData(newData);
    localStorage.setItem(RESCHEDULE_KEY, JSON.stringify(newData));

    // Simulação de Notificação Push / Toast Luxuoso
    const msg = newCount > 1 
      ? `Agendamento confirmado para o dia ${selectedDate}. Atenção: Débito de 50% aplicado via Asaas devido ao limite de reagendamentos.`
      : `Sessão agendada com sucesso para o dia ${selectedDate}. Notificação enviada ao seu dispositivo.`;
    
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 6000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500 relative">
      
      {showToast && (
        <div className="fixed top-12 right-12 z-[100] animate-in slide-in-from-right-10 duration-500">
           <div className="bg-[#0D0D0D] border-2 border-yellow-600 p-6 rounded-[30px] shadow-[0_0_50px_rgba(212,175,55,0.3)] flex items-center gap-4 max-w-md">
              <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center text-black shrink-0">
                 <BellRing size={24} />
              </div>
              <p className="text-sm font-bold text-gray-200 serif italic">{toastMsg}</p>
              <button onClick={() => setShowToast(false)}><XIcon size={16} className="text-gray-500" /></button>
           </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl serif italic mb-2">Refúgio Analítico</h2>
          <p className="text-gray-500 font-serif italic text-lg">"O tempo subjetivo é onde a cura acontece."</p>
        </div>
        <div className="bg-yellow-900/10 border border-yellow-900/20 px-8 py-5 rounded-[35px] flex items-center gap-5 shadow-xl">
          <CalendarIcon className="text-yellow-600" size={28} />
          <div>
            <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.3em] mb-1">Próxima Imersão</p>
            <p className="font-bold text-xl">{rescheduleData.lastDate || 'Nenhuma agendada'}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-[#0A0A0A] border border-white/5 rounded-[50px] p-10 md:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-10" />
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl serif italic">Setembro 2024</h3>
            <div className="flex gap-3">
              <button className="p-3 hover:bg-white/5 rounded-2xl border border-white/5 transition-all"><ChevronLeft size={20} /></button>
              <button className="p-3 hover:bg-white/5 rounded-2xl border border-white/5 transition-all"><ChevronRight size={20} /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-3 text-center mb-6 text-[10px] font-black text-gray-600 uppercase tracking-widest">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-3">
            {days.map(d => {
              const isWeekend = d % 7 === 0 || (d + 1) % 7 === 0;
              const isBooked = bookedDates.includes(d);
              const isAvailable = !isWeekend && d > 10 && !isBooked;
              
              return (
                <button
                  key={d}
                  disabled={!isAvailable}
                  onClick={() => setSelectedDate(d)}
                  className={`relative aspect-square rounded-2xl flex items-center justify-center font-bold text-lg transition-all border overflow-hidden ${
                    selectedDate === d ? 'gold-gradient text-black border-none scale-95 shadow-2xl shadow-yellow-900/40' :
                    isBooked ? 'bg-black border-white/5 text-gray-700 opacity-40 cursor-not-allowed' :
                    isAvailable ? 'bg-white/[0.03] border-white/10 hover:border-yellow-600/50 hover:bg-white/[0.05]' :
                    'opacity-10 cursor-not-allowed border-transparent'
                  }`}
                >
                  <span className="relative z-10">{d}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-8 text-[9px] uppercase font-black tracking-widest text-gray-600 border-t border-white/5 pt-8">
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white/5 border border-white/10 rounded-sm"></div>
                <span>Disponível</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-black border border-white/10 rounded-sm"></div>
                <span>Ocupado</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 gold-gradient rounded-sm"></div>
                <span>Sua Escolha</span>
             </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-[#0A0A0A] border border-white/5 p-10 rounded-[45px] shadow-xl">
            <h3 className="text-xl serif mb-6 flex items-center gap-3">
              <Clock size={22} className="text-yellow-600" /> Janelas de Tempo
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {hours.map(h => (
                <button key={h} className="py-3 px-4 rounded-2xl bg-white/[0.02] border border-white/5 text-xs font-bold hover:border-yellow-600 hover:text-yellow-600 transition-all">
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div className={`p-10 rounded-[45px] border-2 transition-all ${rescheduleData.count >= 1 ? 'bg-red-900/5 border-red-900/20' : 'bg-yellow-900/5 border-yellow-900/20'}`}>
            <div className="flex items-start gap-5 mb-6">
              <AlertCircle size={32} className={rescheduleData.count >= 1 ? 'text-red-600' : 'text-yellow-600'} />
              <div>
                <p className="font-bold text-lg mb-1">Status de Retenção</p>
                <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Reagendamentos: {rescheduleData.count}</p>
              </div>
            </div>
            {rescheduleData.count >= 1 && (
              <p className="text-xs text-red-500/80 leading-relaxed font-bold italic mb-6">
                Política de Vacância: O enquadre clínico exige compromisso. Próximas alterações resultarão em débito de 50% via Asaas.
              </p>
            )}
            <button 
              onClick={handleConfirm}
              className="w-full py-5 gold-gradient text-black font-black rounded-[28px] text-[10px] uppercase tracking-[0.3em] shadow-xl hover:scale-[1.03] transition-all"
            >
              Confirmar Imersão
            </button>
          </div>
          
          <div className="p-6 bg-white/[0.02] border border-white/5 rounded-[30px] text-center">
             <ShieldCheck size={20} className="mx-auto text-yellow-600/50 mb-3" />
             <p className="text-[9px] text-gray-600 uppercase font-black tracking-widest">Criptografia Analítica Ponta-a-Ponta</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduling;
