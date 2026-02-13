
import React, { useState, useEffect } from 'react';
import { 
  Settings, Shield, Bell, HelpCircle, LogOut, ChevronRight, 
  Award, CheckCircle, AlertCircle, ArrowLeft, Moon, Sun, 
  Globe, Smartphone, Mail, Trash2, UserCog, UserPlus, X, Edit2
} from 'lucide-react';
import { User, UserLevel } from '../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

type SubView = 'main' | 'notifications' | 'preferences' | 'achievements' | 'userManagement';

interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  level: UserLevel;
  password?: string;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const [activeSubView, setActiveSubView] = useState<SubView>('main');
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
  
  const [managedUsers, setManagedUsers] = useState<ManagedUser[]>([
    { id: '1', name: 'João Silva', email: 'joao.silva@civix.com', role: 'Encarregado de Elétrica', level: UserLevel.ENCARREGADO },
    { id: '2', name: 'Maria Souza', email: 'maria.souza@civix.com', role: 'Mestre de Obras', level: UserLevel.ENCARREGADO },
    { id: '3', name: 'Ricardo Santos', email: 'admin@civix.com', role: 'Engenheiro Residente', level: UserLevel.ENGENHARIA },
  ]);

  const [formData, setFormData] = useState<Partial<ManagedUser>>({
    name: '',
    email: '',
    role: '',
    level: UserLevel.ENCARREGADO,
    password: ''
  });

  const [settings, setSettings] = useState({
    push: true,
    email: false,
    darkMode: document.documentElement.classList.contains('dark'),
    language: 'Português (BR)',
    unitSystem: 'Métrico'
  });

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as any] }));
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Tem certeza que deseja remover este acesso?')) {
      setManagedUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const handleEditUser = (u: ManagedUser) => {
    setEditingUser(u);
    setFormData({
      name: u.name,
      email: u.email,
      role: u.role,
      level: u.level,
      password: '' 
    });
    setIsAddingUser(true);
  };

  const handleSaveUser = () => {
    if (!formData.name || !formData.email) return;

    if (editingUser) {
      setManagedUsers(prev => prev.map(u => 
        u.id === editingUser.id ? { ...u, ...formData as ManagedUser } : u
      ));
    } else {
      const newUser: ManagedUser = {
        id: Date.now().toString(),
        name: formData.name || '',
        email: formData.email || '',
        role: formData.role || '',
        level: formData.level || UserLevel.ENCARREGADO,
        password: formData.password || ''
      };
      setManagedUsers(prev => [...prev, newUser]);
    }
    
    setIsAddingUser(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', role: '', level: UserLevel.ENCARREGADO, password: '' });
  };

  const renderHeader = (title: string) => (
    <div className="flex items-center gap-4 mb-6">
      <button 
        onClick={() => {
          setActiveSubView('main');
          setIsAddingUser(false);
          setEditingUser(null);
        }}
        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 dark:text-slate-400 transition-colors"
      >
        <ArrowLeft size={20} />
      </button>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
    </div>
  );

  if (activeSubView === 'userManagement') {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        {renderHeader('Gerenciar Perfis')}
        
        <div className="space-y-4">
          {!isAddingUser ? (
            <>
              <button 
                onClick={() => {
                  setIsAddingUser(true);
                  setEditingUser(null);
                  setFormData({ name: '', email: '', role: '', level: UserLevel.ENCARREGADO, password: '' });
                }}
                className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900/20 active:scale-[0.98] transition-all"
              >
                <UserPlus size={18} /> Adicionar Novo Usuário
              </button>

              <div className="space-y-3">
                <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2">Usuários Ativos ({managedUsers.length})</h3>
                {managedUsers.map(u => (
                  <div key={u.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold">
                        {u.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{u.name}</span>
                        <div className="flex items-center gap-2">
                           <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase">{u.role}</span>
                           <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${u.level === UserLevel.ENGENHARIA ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                              {u.level}
                           </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => handleEditUser(u)}
                        title="Editar Perfil" 
                        className="p-2 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(u.id)}
                        title="Remover Acesso" 
                        className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 animate-in zoom-in-95 duration-200 transition-colors">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-slate-800 dark:text-white">{editingUser ? 'Editar Colaborador' : 'Novo Colaborador'}</h3>
                <button onClick={() => { setIsAddingUser(false); setEditingUser(null); }} className="text-slate-400 dark:text-slate-500"><X size={20} /></button>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-white transition-colors" 
                    placeholder="Ex: Lucas Mendes" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">E-mail Corporativo</label>
                  <input 
                    type="email" 
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-white transition-colors" 
                    placeholder="lucas@civix.com" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Cargo</label>
                    <input 
                      type="text" 
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-white transition-colors" 
                      placeholder="Ex: Pintor" 
                      value={formData.role}
                      onChange={e => setFormData({...formData, role: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nível de Acesso</label>
                    <select 
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-white appearance-none transition-colors"
                      value={formData.level}
                      onChange={e => setFormData({...formData, level: e.target.value as UserLevel})}
                    >
                      <option value={UserLevel.ENCARREGADO}>Encarregado</option>
                      <option value={UserLevel.ENGENHARIA}>Engenharia</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">
                    {editingUser ? 'Alterar Senha' : 'Senha Inicial'}
                  </label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-white transition-colors" 
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                  {editingUser && <p className="text-[9px] text-slate-400 dark:text-slate-500 ml-1">Deixe em branco para manter a senha atual.</p>}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => { setIsAddingUser(false); setEditingUser(null); }} className="flex-1 py-3 text-sm font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-xl">Cancelar</button>
                <button onClick={handleSaveUser} className="flex-1 py-3 text-sm font-bold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-100 dark:shadow-blue-900/20">
                  {editingUser ? 'Salvar Alterações' : 'Criar Acesso'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeSubView === 'notifications') {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        {renderHeader('Notificações')}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl transition-colors"><Smartphone size={18} /></div>
              <div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Notificações Push</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Alertas em tempo real no celular</p>
              </div>
            </div>
            <button 
              onClick={() => toggleSetting('push')}
              className={`w-11 h-6 rounded-full transition-colors relative ${settings.push ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.push ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl transition-colors"><Mail size={18} /></div>
              <div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Relatórios por E-mail</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Resumo diário de pendências</p>
              </div>
            </div>
            <button 
              onClick={() => toggleSetting('email')}
              className={`w-11 h-6 rounded-full transition-colors relative ${settings.email ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.email ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeSubView === 'preferences') {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        {renderHeader('Preferências')}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
            <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-slate-400 dark:text-slate-500" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Idioma</span>
              </div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{settings.language}</span>
            </div>
            <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                {settings.darkMode ? <Moon size={18} className="text-slate-400 dark:text-slate-500" /> : <Sun size={18} className="text-slate-400 dark:text-slate-500" />}
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Modo Escuro</span>
              </div>
              <button 
                onClick={() => toggleSetting('darkMode')}
                className={`w-11 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.darkMode ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings size={18} className="text-slate-400 dark:text-slate-500" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Unidades</span>
              </div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{settings.unitSystem}</span>
            </div>
          </div>
          
          <button className="w-full flex items-center gap-2 justify-center p-4 text-red-500 font-bold text-xs uppercase tracking-widest bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/30 transition-colors">
            <Trash2 size={16} /> Limpar Cache do App
          </button>
        </div>
      </div>
    );
  }

  if (activeSubView === 'achievements') {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        {renderHeader('Minhas Conquistas')}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Olho de Águia', desc: '100+ Pendências', icon: <Award className="text-amber-500" /> },
            { label: 'Finalizador', desc: 'Pavimento 100%', icon: <CheckCircle className="text-green-500" /> },
            { label: 'Rápido', desc: 'Solução < 24h', icon: <Shield className="text-blue-500" /> },
            { label: 'Mestre Obra', desc: '6 Meses Ativo', icon: <Award className="text-purple-500" /> }
          ].map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center gap-2 shadow-sm transition-colors">
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-slate-700 transition-colors">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.label}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-center text-center space-y-3 py-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-slate-900 dark:bg-black flex items-center justify-center text-white text-3xl font-black border-4 border-white dark:border-slate-800 shadow-xl transition-all">
            {user.name.charAt(0)}
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-slate-800 flex items-center justify-center text-white shadow-md">
            <Shield size={14} />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
          <div className="flex items-center justify-center gap-2">
             <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">{user.role}</p>
             <span className="bg-blue-600 text-white text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-tighter">
                {user.level === UserLevel.ENGENHARIA ? 'Engenharia' : 'Encarregado'}
             </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 px-2">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 transition-colors">
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Pendências Resolvidas</span>
          <div className="flex items-center gap-2">
            <CheckCircle size={20} className="text-green-500" />
            <span className="text-2xl font-black text-slate-800 dark:text-slate-100">42</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 transition-colors">
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Pendências Abertas</span>
          <div className="flex items-center gap-2">
            <AlertCircle size={20} className="text-blue-600" />
            <span className="text-2xl font-black text-slate-800 dark:text-slate-100">08</span>
          </div>
        </div>
      </div>

      {/* Seção MASTER (Engenharia) Only */}
      {user.level === UserLevel.ENGENHARIA && (
        <div className="space-y-2">
          <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2 ml-1">Administração do Sistema</h3>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
            <button 
              onClick={() => setActiveSubView('userManagement')}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 text-white rounded-xl"><UserCog size={18} /></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Gerenciar Perfis</span>
              </div>
              <ChevronRight size={16} className="text-slate-400 dark:text-slate-500" />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2 ml-1">Configurações do App</h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
          <button 
            onClick={() => setActiveSubView('notifications')}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl transition-colors"><Bell size={18} /></div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Notificações</span>
            </div>
            <ChevronRight size={16} className="text-slate-400 dark:text-slate-500" />
          </button>
          <button 
            onClick={() => setActiveSubView('preferences')}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl transition-colors"><Settings size={18} /></div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Preferências</span>
            </div>
            <ChevronRight size={16} className="text-slate-400 dark:text-slate-500" />
          </button>
          <button 
            onClick={() => setActiveSubView('achievements')}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl transition-colors"><Award size={18} /></div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Conquistas</span>
            </div>
            <ChevronRight size={16} className="text-slate-400 dark:text-slate-500" />
          </button>
        </div>
      </div>

      <div className="space-y-2 pt-2">
        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2 ml-1">Suporte e Conta</h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl transition-colors"><HelpCircle size={18} /></div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Ajuda & FAQ</span>
            </div>
            <ChevronRight size={16} className="text-slate-400 dark:text-slate-500" />
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 p-4 hover:bg-red-50 dark:hover:bg-red-900/10 text-red-500 transition-colors"
          >
            <div className="p-2 bg-red-50 dark:bg-red-900/10 text-red-600 rounded-xl transition-colors"><LogOut size={18} /></div>
            <span className="text-sm font-bold">Sair do Aplicativo</span>
          </button>
        </div>
      </div>

      <div className="text-center pb-4">
        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Versão v2.4.12 - Build #9023</p>
      </div>
    </div>
  );
};

export default Profile;
