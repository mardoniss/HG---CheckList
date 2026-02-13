
import React, { useState } from 'react';
import { LayoutGrid, CheckCircle2, Clock, AlertCircle, ArrowLeft, Home } from 'lucide-react';
import { Floor, Unit, Room, ActivityStatus } from '../types';
import { STATUS_COLORS, STATUS_LABELS } from '../constants';

interface DashboardProps {
  floors: Floor[];
}

const Dashboard: React.FC<DashboardProps> = ({ floors }) => {
  const [selectedFloor, setSelectedFloor] = useState<Floor | null>(null);

  // Como há apenas 1 unidade por andar, pegamos a primeira unidade do pavimento selecionado
  const activeUnit = selectedFloor?.units[0] || null;

  if (!selectedFloor) {
    return (
      <div className="space-y-4 animate-in fade-in duration-500 pb-10">
        <div className="flex justify-between items-center px-1">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Pavimentos</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">25 andares (1 apto/andar)</p>
          </div>
          <div className="px-3 py-1 bg-green-50 dark:bg-green-900/20 rounded-full border border-green-100 dark:border-green-800 flex items-center gap-1.5 transition-colors">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            <span className="text-[10px] font-bold text-green-700 dark:text-green-400">72%</span>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {[...floors].reverse().map(floor => (
            <button
              key={floor.number}
              onClick={() => setSelectedFloor(floor)}
              className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm active:scale-95 transition-all text-center flex flex-col items-center gap-1 group"
            >
              <span className="text-slate-400 dark:text-slate-500 font-bold text-[9px] uppercase tracking-tighter group-hover:text-blue-500 transition-colors">Andar</span>
              <span className="text-2xl font-black text-slate-800 dark:text-white">{floor.number}º</span>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full overflow-hidden mt-2">
                <div 
                    className="bg-blue-600 h-full transition-all" 
                    style={{ width: `${Math.floor(Math.random() * 40) + 50}%` }}
                ></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-in slide-in-from-right duration-300 pb-10">
      <div className="flex items-center justify-between gap-4 mb-2">
        <button 
          onClick={() => setSelectedFloor(null)}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-bold hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={18} /> Voltar
        </button>
        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-2xl border border-blue-100 dark:border-blue-800 transition-colors">
            <Home size={16} className="text-blue-600" />
            <span className="text-sm font-black text-blue-700 dark:text-blue-300 uppercase tracking-tighter">Apto {activeUnit?.number}</span>
        </div>
      </div>

      <div className="flex flex-col px-1 mb-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedFloor.number}º Pavimento</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-widest">Controle de Ambientes e Atividades</p>
      </div>

      <div className="space-y-4">
        {activeUnit?.rooms.map(room => (
          <div key={room.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
            <div className="bg-slate-50 dark:bg-slate-800/50 px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center transition-colors">
              <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 uppercase tracking-tight">
                <LayoutGrid size={16} className="text-blue-600" />
                {room.name}
              </h3>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">{room.activities.length} Atividades</span>
            </div>
            <div className="p-4 space-y-4">
              {room.activities.map(activity => (
                <div key={activity.id} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{activity.name}</span>
                    <select 
                      defaultValue={activity.status}
                      className={`text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-xl border-none focus:ring-2 focus:ring-blue-600 appearance-none shadow-sm transition-all cursor-pointer ${STATUS_COLORS[activity.status]}`}
                    >
                      {Object.entries(STATUS_LABELS).map(([val, label]) => (
                        <option key={val} value={val} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">{label}</option>
                      ))}
                    </select>
                  </div>
                  {/* Barra de progresso visual para cada atividade */}
                  <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                            activity.status === ActivityStatus.COMPLETED ? 'bg-green-500 w-full' : 
                            activity.status === ActivityStatus.IN_PROGRESS ? 'bg-blue-500 w-1/2' : 
                            activity.status === ActivityStatus.DELAYED ? 'bg-red-500 w-1/3' : 'w-0'
                        }`}
                      ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
