
import React, { useState } from 'react';
import { X, Camera, MapPin, Clipboard, ArrowLeft, LayoutGrid, User as UserIcon } from 'lucide-react';

interface IssueFormProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const IssueForm: React.FC<IssueFormProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    unit: '',
    room: '',
    assignedTo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-white dark:bg-slate-950 md:bg-slate-900/60 md:backdrop-blur-sm md:items-center md:justify-center animate-in fade-in duration-300">
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 md:rounded-2xl md:w-full md:max-w-lg md:max-h-[90vh] md:shadow-2xl overflow-hidden animate-in slide-in-from-bottom-full md:slide-in-from-bottom-8 duration-300 transition-colors">
        
        {/* Header Responsivo */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="md:hidden mr-2 p-1 text-slate-500 dark:text-slate-400">
                <ArrowLeft size={20} />
            </button>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Clipboard className="hidden md:block text-blue-600" size={20} />
                Nova Ocorrência
            </h3>
          </div>
          <button onClick={onClose} className="hidden md:block p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
            <X size={20} className="text-slate-400 dark:text-slate-500" />
          </button>
          <button onClick={handleSubmit} className="md:hidden text-blue-700 dark:text-blue-400 font-bold text-sm">
            Salvar
          </button>
        </div>

        {/* Corpo do Formulário */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Título da Ocorrência</label>
            <input 
              required
              type="text" 
              placeholder="Ex: Vazamento no ralo"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-colors"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Unidade</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input 
                  required
                  type="text" 
                  placeholder="Ex: 101"
                  className="w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-colors"
                  value={formData.unit}
                  onChange={e => setFormData({...formData, unit: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Ambiente</label>
              <div className="relative">
                <LayoutGrid size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input 
                  required
                  type="text" 
                  placeholder="Ex: Sala"
                  className="w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-colors"
                  value={formData.room}
                  onChange={e => setFormData({...formData, room: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Quem vai resolver</label>
            <div className="relative">
              <UserIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input 
                required
                type="text" 
                placeholder="Nome do responsável (Ex: João Eletricista)"
                className="w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm dark:text-white transition-colors"
                value={formData.assignedTo}
                onChange={e => setFormData({...formData, assignedTo: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Descrição Técnica</label>
            <textarea 
              rows={4}
              placeholder="Descreva o problema..."
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none text-sm resize-none dark:text-white transition-colors"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Foto da Evidência</label>
             <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 hover:border-blue-300 dark:hover:border-blue-900 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700">
                    <Camera size={24} className="text-blue-600" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase mt-1">Abrir Câmera</p>
             </div>
          </div>
        </form>

        {/* Footer (Desktop Only) */}
        <div className="hidden md:flex p-6 border-t border-slate-100 dark:border-slate-800 gap-3">
          <button onClick={onClose} className="flex-1 py-3 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
            Descartar
          </button>
          <button onClick={handleSubmit} className="flex-1 py-3 text-sm font-bold bg-slate-900 dark:bg-blue-600 text-white hover:bg-black dark:hover:bg-blue-700 rounded-xl transition-all shadow-lg shadow-slate-900/20 dark:shadow-blue-900/20">
            Salvar Pendência
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueForm;
