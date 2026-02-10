
import React, { useState, useEffect } from 'react';
import { 
  MoreHorizontal, 
  Search, 
  Filter, 
  Download, 
  Mail, 
  Calendar,
  UserPlus,
  AlertCircle,
  ShieldCheck,
  CreditCard,
  User as UserIcon,
  HeartPulse,
  ChevronRight,
  Sparkles,
  ExternalLink,
  History,
  Trash2,
  RefreshCw
} from 'lucide-react';
import { Client, User } from '../types';

const USERS_DB_KEY = 'perene_users_database';

const CRM: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const loadRealUsers = () => {
    const usersDbRaw = localStorage.getItem(USERS_DB_KEY);
    const usersDb: User[] = usersDbRaw ? JSON.parse(usersDbRaw) : [];
    
    // Converter o tipo User (global) para Client (específico do CRM)
    const clientsData: Client[] = usersDb.map((u, index) => ({
      id: (index + 1).toString(),
      name: u.fullName || u.name,
      email: u.email || '',
      plan: u.subscriptionPlan || 'Free',
      category: u.role === 'admin' ? 'user' : 'patient',
      health: 'green', // Default para novos
      lastSession: 'Recente',
      status: 'Active',
      totalSpent: u.subscriptionPlan === 'Percurso' ? 147.90 : u.subscriptionPlan === 'Divan' ? 800 : 0,
      rescheduleCount: 0,
      birthday: '---',
      loyaltyPoints: 0,
      interests: u.interests || ['Psicanálise']
    }));

    setClients(clientsData);
    if (clientsData.length > 0 && !selectedClient) {
      setSelectedClient(clientsData[0]);
    }
  };

  useEffect(() => {
    loadRealUsers();
  }, []);

  const clearDatabase = () => {
    if (confirm('Deseja limpar todos os registros de usuários? Esta ação é irreversível.')) {
      localStorage.removeItem(USERS_DB_KEY);
      loadRealUsers();
    }
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-in fade-in duration-500 pb-20">
      
      {/* Listagem de Clientes Reais */}
      <div className="xl:col-span-2 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A] p-6 rounded-[32px] border border-white/5 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rastrear subjetividade..." 
                className="bg-black/40 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-xs w-64 md:w-80 focus:outline-none focus:border-yellow-900/50 transition-all placeholder:italic"
              />
            </div>
            <button 
              onClick={loadRealUsers}
              className="p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-white border border-white/10 transition-colors"
              title="Atualizar Lista"
            >
              <RefreshCw size={18} />
            </button>
            <button 
              onClick={clearDatabase}
              className="p-2.5 bg-red-900/10 rounded-xl text-red-500 hover:bg-red-900/20 border border-red-900/10 transition-colors"
              title="Limpar Banco de Dados"
            >
              <Trash2 size={18} />
            </button>
          </div>
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">{clients.length} Usuários Reais</span>
             <button className="flex items-center gap-2 gold-gradient text-black px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-yellow-900/20">
                <UserPlus size={16} /> Novo Registro
             </button>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
          {filteredClients.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Identidade Real</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Nível Perene</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 text-center">Saúde</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Assinatura</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 text-right">Ação</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => (
                  <tr 
                    key={client.id} 
                    onClick={() => setSelectedClient(client)}
                    className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors group cursor-pointer ${selectedClient?.id === client.id ? 'bg-yellow-900/5' : ''}`}
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center font-black text-black text-xs shadow-lg">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${client.email}`} className="w-full h-full rounded-full" alt="Icon" />
                        </div>
                        <div>
                          <p className="font-bold text-sm group-hover:text-yellow-500 transition-colors">{client.name}</p>
                          <p className="text-[9px] text-gray-500 font-bold tracking-widest uppercase truncate max-w-[150px]">{client.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-widest border ${
                        client.plan === 'Percurso' ? 'bg-yellow-900/10 border-yellow-900/30 text-yellow-600' :
                        client.plan === 'Divan' ? 'bg-blue-900/10 border-blue-900/30 text-blue-500' :
                        'bg-gray-800 border-gray-700 text-gray-400'
                      }`}>
                        {client.plan}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className={`w-2 h-2 rounded-full mx-auto shadow-[0_0_10px_rgba(0,0,0,0.5)] bg-green-500 shadow-green-500/40`} />
                    </td>
                    <td className="px-8 py-5 font-mono text-sm font-bold text-yellow-600/80">R$ {client.totalSpent.toLocaleString('pt-BR')}</td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2.5 hover:bg-white/5 rounded-xl text-gray-600 hover:text-white transition-all"><ChevronRight size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
               <UserIcon size={48} className="text-gray-800" />
               <p className="serif italic text-gray-500">Nenhum usuário real cadastrado para exibição.</p>
            </div>
          )}
        </div>
      </div>

      {/* Detalhes do Usuário Selecionado */}
      <div className="xl:col-start-3 space-y-8">
        {selectedClient ? (
          <div className="bg-[#050505] border border-yellow-900/20 rounded-[45px] p-8 shadow-2xl relative overflow-hidden animate-in slide-in-from-right-4 duration-500">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-10 pointer-events-none" />
            
            <header className="flex flex-col items-center text-center relative z-10 mb-10">
              <div className="w-24 h-24 p-1 gold-gradient rounded-full mb-6 shadow-2xl">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedClient.email}`} 
                  className="w-full h-full bg-black rounded-full border border-black" 
                  alt="Identity"
                />
              </div>
              <h3 className="text-3xl serif italic mb-1">{selectedClient.name}</h3>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-600 mb-6">REGISTRO REAL NO SISTEMA</p>
              
              <div className="flex gap-3">
                 <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-yellow-600/10 hover:border-yellow-600/30 transition-all text-gray-400 hover:text-yellow-600"><Mail size={18} /></button>
                 <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-yellow-600/10 hover:border-yellow-600/30 transition-all text-gray-400 hover:text-yellow-600"><Calendar size={18} /></button>
                 <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-yellow-600/10 hover:border-yellow-600/30 transition-all text-gray-400 hover:text-yellow-600"><History size={18} /></button>
              </div>
            </header>

            <div className="space-y-8 relative z-10">
              <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[32px]">
                 <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 mb-4 flex items-center gap-2"><HeartPulse size={12} /> Status da Subjetividade</p>
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-serif italic text-gray-400">Presença Analítica</span>
                    <span className="text-[10px] font-bold uppercase text-green-500">Ativa</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[90%]" />
                 </div>
              </div>

              <div className="bg-yellow-900/5 border border-yellow-900/10 p-6 rounded-[32px]">
                 <p className="text-[9px] font-black uppercase tracking-[0.2em] text-yellow-600 mb-4 flex items-center gap-2"><CreditCard size={12} /> Integração Financeira Ativa</p>
                 <div className="space-y-3">
                   <div className="flex justify-between items-center text-xs">
                     <span className="text-gray-500">Plano Vigente</span>
                     <span className="font-bold text-white">{selectedClient.plan}</span>
                   </div>
                   <div className="flex justify-between items-center text-xs">
                     <span className="text-gray-500">Investimento Estimado</span>
                     <span className="font-mono font-bold text-yellow-600">R$ {selectedClient.totalSpent.toLocaleString('pt-BR')}</span>
                   </div>
                 </div>
              </div>

              <div>
                 <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 mb-4 flex items-center gap-2"><Sparkles size={12} /> Interesses Detectados</p>
                 <div className="flex flex-wrap gap-2">
                    {selectedClient.interests.map(i => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400">{i}</span>
                    ))}
                 </div>
              </div>

              <button className="w-full py-5 gold-gradient text-black font-black rounded-[28px] text-[10px] uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] transition-all">
                 Iniciar Escuta Clínica
              </button>
            </div>
          </div>
        ) : (
          <div className="h-[600px] border border-dashed border-white/10 rounded-[45px] flex flex-col items-center justify-center text-gray-600 p-12 text-center">
             <UserIcon size={48} className="mb-6 opacity-20" />
             <p className="serif italic text-lg">Selecione um registro real para gerenciar sua Identidade Clínica e Financeira.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CRM;
