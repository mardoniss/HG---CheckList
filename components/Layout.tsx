
import React from 'react';
import { LayoutDashboard, ClipboardList, HardHat, LogOut, Bell, Building2, User as UserIcon } from 'lucide-react';
import { User, UserLevel } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeTab: 'dashboard' | 'snaglist' | 'approvals' | 'profile';
  setActiveTab: (tab: 'dashboard' | 'snaglist' | 'approvals' | 'profile') => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, activeTab, setActiveTab, onLogout }) => {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 flex-col md:flex-row transition-colors">
      {/* Desktop Sidebar (Hidden on Mobile) */}
      <aside className="hidden md:flex w-64 bg-slate-900 dark:bg-black text-slate-300 flex-col fixed h-full shadow-xl z-20">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">Checklist</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest">House Garden</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button
            onClick={() => setActiveTab('snaglist')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'snaglist' ? 'bg-slate-800 text-white dark:bg-slate-800' : 'hover:bg-slate-800/50'}`}
          >
            <ClipboardList size={20} />
            <span className="font-medium">Snag List (Pendências)</span>
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-slate-800 text-white dark:bg-slate-800' : 'hover:bg-slate-800/50'}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard Obra</span>
          </button>
          {user.level === UserLevel.ENGENHARIA && (
            <button
              onClick={() => setActiveTab('approvals')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'approvals' ? 'bg-slate-800 text-white dark:bg-slate-800' : 'hover:bg-slate-800/50'}`}
            >
              <HardHat size={20} />
              <span className="font-medium flex-1 text-left">Aprovações</span>
            </button>
          )}
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'profile' ? 'bg-slate-800 text-white dark:bg-slate-800' : 'hover:bg-slate-800/50'}`}
          >
            <UserIcon size={20} />
            <span className="font-medium">Meu Perfil</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold border border-slate-600">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
            </div>
            <button onClick={onLogout}>
                <LogOut size={16} className="text-slate-500 hover:text-white cursor-pointer" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation (Hidden on Desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] transition-colors">
        <button 
          onClick={() => setActiveTab('snaglist')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'snaglist' ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <ClipboardList size={22} />
          <span className="text-[10px] font-bold uppercase">Pendências</span>
        </button>
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <LayoutDashboard size={22} />
          <span className="text-[10px] font-bold uppercase">Obra</span>
        </button>
        {user.level === UserLevel.ENGENHARIA && (
          <button 
            onClick={() => setActiveTab('approvals')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'approvals' ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}
          >
            <HardHat size={22} />
            <span className="text-[10px] font-bold uppercase">Aprovações</span>
          </button>
        )}
        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <UserIcon size={22} />
          <span className="text-[10px] font-bold uppercase">Perfil</span>
        </button>
      </nav>

      {/* Main Content Container */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen pb-20 md:pb-0">
        <header className="sticky top-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-5 md:px-8 z-30 shrink-0 transition-colors">
          <div className="flex flex-col">
            <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-none md:text-lg">House Garden</h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider md:text-xs">
              {activeTab === 'dashboard' ? 'Dashboard' : 
               activeTab === 'snaglist' ? 'Snag List' : 
               activeTab === 'profile' ? 'Meu Perfil' : 'Aprovações Eng.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 relative bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
            </button>
            <button onClick={() => setActiveTab('profile')} className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-xs border border-blue-200 dark:border-blue-800">
              {user.name.charAt(0)}
            </button>
          </div>
        </header>

        <section className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </section>
      </main>
    </div>
  );
};

export default Layout;
