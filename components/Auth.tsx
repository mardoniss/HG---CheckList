
import React, { useState } from 'react';
import { Building2, Lock, User as UserIcon, Eye, EyeOff, UserCheck, HardHat, ChevronRight } from 'lucide-react';
import { User, UserLevel } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState(''); 
  const [password, setPassword] = useState('123456');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) {
        alert("Por favor, selecione um perfil de acesso ou insira seu nome de usuário.");
        return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      // Lógica de perfil baseada no nome de usuário
      const isEng = username.toLowerCase().includes('admin') || 
                    username.toLowerCase().includes('ricardo') || 
                    username.toLowerCase().includes('eng');
      
      const user: User = {
        id: isEng ? 'eng-01' : 'enc-01',
        name: isEng ? 'Eng. Ricardo Santos' : 'Mestre João Silva',
        role: isEng ? 'Engenheiro Residente' : 'Mestre de Obras',
        level: isEng ? UserLevel.ENGENHARIA : UserLevel.ENCARREGADO
      };
      
      onLogin(user);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-900 dark:bg-black flex flex-col items-center justify-center p-6 transition-colors font-sans">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20 mb-4 transform -rotate-3">
            <Building2 size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Checklist <span className="text-blue-500">ERP</span></h1>
          <p className="text-slate-400 font-medium">Gestão de Obras de Alta Performance</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl space-y-6 transition-colors border border-transparent dark:border-slate-800">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Acesse o House Garden</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Entre com seu nome de usuário:</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button 
              type="button"
              onClick={() => setUsername('admin')}
              className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${username === 'admin' ? 'bg-blue-50 border-blue-600 dark:bg-blue-900/20' : 'bg-slate-50 border-slate-100 dark:bg-slate-800 dark:border-slate-700'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${username === 'admin' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>
                <HardHat size={20} />
              </div>
              <div className="text-left flex-1">
                <p className={`text-sm font-bold ${username === 'admin' ? 'text-blue-900 dark:text-blue-100' : 'text-slate-700 dark:text-slate-300'}`}>Engenharia / Master</p>
                <p className="text-[10px] text-slate-500">Aprovações e Visão Geral</p>
              </div>
              {username === 'admin' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
            </button>

            <button 
              type="button"
              onClick={() => setUsername('mestre')}
              className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${username === 'mestre' ? 'bg-blue-50 border-blue-600 dark:bg-blue-900/20' : 'bg-slate-50 border-slate-100 dark:bg-slate-800 dark:border-slate-700'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${username === 'mestre' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>
                <UserCheck size={20} />
              </div>
              <div className="text-left flex-1">
                <p className={`text-sm font-bold ${username === 'mestre' ? 'text-blue-900 dark:text-blue-100' : 'text-slate-700 dark:text-slate-300'}`}>Encarregado / Operacional</p>
                <p className="text-[10px] text-slate-500">Registro e Resolução de Pendências</p>
              </div>
              {username === 'mestre' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nome de Usuário</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <UserIcon size={18} />
                </div>
                <input 
                  required
                  type="text" 
                  value={username}
                  placeholder="Ex: ricardo.santos"
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Senha</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                   <Lock size={18} />
                </div>
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading || !username}
              className={`w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2 ${isLoading || !username ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Acessar Sistema <ChevronRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 text-[10px] uppercase font-bold tracking-[0.2em]">
          Checklist Engenharia &copy; 2024 • Build 9023
        </p>
      </div>
    </div>
  );
};

export default Auth;
