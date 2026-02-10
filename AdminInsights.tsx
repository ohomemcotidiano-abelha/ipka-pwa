
import React from 'react';
import { BrainCircuit, AlertTriangle, Lightbulb, ArrowUpRight } from 'lucide-react';

const AdminInsights: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="max-w-4xl">
        <h2 className="text-3xl serif mb-4">Bloco Mental do Mês</h2>
        <p className="text-gray-400 leading-relaxed italic">
          Relatório gerado pelo sistema de monitoramento subjetivo. 
          Use esses dados para criar novos seminários ou ajustar abordagens clínicas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#0A0A0A] border border-yellow-900/20 p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><BrainCircuit size={120} /></div>
          <h3 className="text-xl serif font-bold mb-6 flex items-center gap-2">
            <AlertTriangle className="text-yellow-600" size={20} /> Queixas Predominantes
          </h3>
          <ul className="space-y-4">
            <li className="bg-white/5 p-4 rounded-xl border border-white/5">
              <p className="font-bold text-yellow-600 text-sm mb-1">Angústia da Liberdade (Sartre)</p>
              <p className="text-sm text-gray-400">Dificuldade recorrente citada em interações sobre escolhas profissionais.</p>
            </li>
            <li className="bg-white/5 p-4 rounded-xl border border-white/5">
              <p className="font-bold text-yellow-600 text-sm mb-1">Melancolia de Domingo</p>
              <p className="text-sm text-gray-400">Aumento detectado em buscas por temas de melancolia no encerramento da semana.</p>
            </li>
          </ul>
        </div>

        <div className="bg-[#0A0A0A] border border-white/5 p-8 rounded-3xl">
          <h3 className="text-xl serif font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="text-yellow-600" size={20} /> Oportunidades de Retenção
          </h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between group cursor-pointer">
              <div>
                <p className="font-bold text-lg">Seminário: A Angústia na Escolha</p>
                <p className="text-sm text-gray-500">Demanda alta detectada pelo engajamento nas trilhas.</p>
              </div>
              <ArrowUpRight className="text-gray-600 group-hover:text-yellow-600 transition-colors" />
            </div>
            <div className="flex items-center justify-between group cursor-pointer">
              <div>
                <p className="font-bold text-lg">Mentoria: Arte & Cura</p>
                <p className="text-sm text-gray-500">Interesse frequente em como "canalizar o sofrimento".</p>
              </div>
              <ArrowUpRight className="text-gray-600 group-hover:text-yellow-600 transition-colors" />
            </div>
          </div>
          <button className="w-full mt-10 gold-gradient text-black py-3 rounded-xl font-bold uppercase text-xs tracking-widest">
            Criar Lançamento Rápido
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminInsights;
