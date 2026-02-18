
import React, { useState, useRef, useEffect } from 'react';
import { Plus, Search, Filter, Camera, CheckCircle2, Clock, UserCheck, MapPin, History, Inbox, HardHat, Printer, X, Check } from 'lucide-react';
import { Issue, IssueStatus, User, UserLevel } from '../types';

interface SnagListProps {
  user: User;
  issues: Issue[];
  onAddIssue: () => void;
  onUpdateStatus: (id: string, status: IssueStatus) => void;
  filterStatus?: IssueStatus;
}

const SnagList: React.FC<SnagListProps> = ({ user, issues, onAddIssue, onUpdateStatus, filterStatus }) => {
  const [internalTab, setInternalTab] = useState<'pending' | 'history'>(
    filterStatus === IssueStatus.RESOLVED ? 'pending' : 'pending'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStatusFilter, setActiveStatusFilter] = useState<IssueStatus | 'ALL'>('ALL');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const filterMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(event.target as Node)) {
        setShowFilterMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isApprovalView = filterStatus === IssueStatus.RESOLVED;

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = 
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      issue.location.unit.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (isApprovalView) {
      if (internalTab === 'pending') {
        return issue.status === IssueStatus.RESOLVED;
      } else {
        return issue.status === IssueStatus.APPROVED;
      }
    }

    if (activeStatusFilter !== 'ALL') {
      return issue.status === activeStatusFilter;
    }

    return true;
  });

  const handleExport = () => {
    window.print();
  };

  const statusOptions = [
    { label: 'Todos os Status', value: 'ALL' },
    { label: 'Abertas', value: IssueStatus.OPEN, color: 'text-red-500' },
    { label: 'Resolvidas', value: IssueStatus.RESOLVED, color: 'text-blue-600' },
    { label: 'Aprovadas', value: IssueStatus.APPROVED, color: 'text-green-500' },
  ];

  // Gerar linhas vazias para completar 15 linhas como no PDF original
  const emptyRowsNeeded = Math.max(0, 15 - filteredIssues.length);

  return (
    <div className="space-y-4 pb-12">
      <style>{`
        @media screen {
          .print-only { display: none !important; }
        }
        @media print {
          body * { visibility: hidden !important; }
          .print-only, .print-only * { visibility: visible !important; }
          .print-only { 
            display: block !important;
            position: absolute !important; 
            left: 0 !important; 
            top: 0 !important; 
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            background: white !important;
          }
          .no-print { display: none !important; }
          
          .print-table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-top: 10px;
            table-layout: fixed;
          }
          .print-table th { 
            background-color: black !important; 
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color: white !important; 
            padding: 8px 4px; 
            text-align: center; 
            font-size: 7pt;
            font-weight: bold;
            border: 1px solid black;
            text-transform: uppercase;
          }
          .print-table td { 
            border: 1px solid black; 
            padding: 6px 4px; 
            font-size: 8pt;
            vertical-align: middle;
            color: black !important;
            height: 25px;
            word-wrap: break-word;
          }
          .print-table tr:nth-child(even) td {
            background-color: #f2f2f2 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print-header-info {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 10px;
            border-bottom: 2px solid black;
            padding-bottom: 5px;
          }
          @page {
            size: landscape;
            margin: 1cm;
          }
        }
      `}</style>

      {/* Estrutura de Impressão baseada no PDF */}
      <div className="print-only">
        <div className="print-header-info">
          <div>
            <h1 style={{fontSize: '14pt', fontWeight: '900', margin: 0, color: 'black'}}>RELATÓRIO DE PENDÊNCIAS - HOUSE GARDEN</h1>
            <p style={{fontSize: '9pt', margin: 0, color: 'black'}}>Emissão: {new Date().toLocaleDateString('pt-BR')}</p>
          </div>
          <div style={{textAlign: 'right'}}>
            <p style={{fontSize: '8pt', margin: 0, color: 'black'}}>Responsável Técnico: {user.name}</p>
          </div>
        </div>
        <table className="print-table">
          <thead>
            <tr>
              <th style={{width: '40px'}}>ITEM</th>
              <th style={{width: '60px'}}>APTO</th>
              <th style={{width: '100px'}}>AMBIENTE</th>
              <th>DESCRIÇÃO</th>
              <th style={{width: '130px'}}>QUEM VAI RESOLVER</th>
              <th style={{width: '150px'}}>OBS.</th>
            </tr>
          </thead>
          <tbody>
            {filteredIssues.map((issue, index) => (
              <tr key={issue.id}>
                <td style={{textAlign: 'center'}}>{index + 1}</td>
                <td style={{textAlign: 'center'}}>{issue.location.unit}</td>
                <td style={{textAlign: 'center'}}>{issue.location.room}</td>
                <td style={{textAlign: 'left'}}>{issue.title} - {issue.description}</td>
                <td style={{textAlign: 'center'}}>{issue.assignedTo || '-'}</td>
                <td></td>
              </tr>
            ))}
            {Array.from({ length: emptyRowsNeeded }).map((_, i) => (
              <tr key={`empty-${i}`}>
                <td style={{textAlign: 'center'}}>{filteredIssues.length + i + 1}</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-1 px-1 no-print">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
          {isApprovalView ? 'Gestão de Aprovações' : 'Snag List'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isApprovalView 
            ? (internalTab === 'pending' ? 'Aguardando sua validação' : 'Registro de itens aprovados')
            : `${filteredIssues.length} pendências encontradas`
          }
        </p>
      </div>

      {isApprovalView && (
        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors no-print">
          <button 
            onClick={() => setInternalTab('pending')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              internalTab === 'pending' 
              ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
          >
            <Inbox size={16} /> Para Aprovar
          </button>
          <button 
            onClick={() => setInternalTab('history')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              internalTab === 'history' 
              ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
          >
            <History size={16} /> Histórico
          </button>
        </div>
      )}

      <div className="flex gap-2 no-print items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por apto ou título..." 
            className="w-full pl-9 pr-10 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 shadow-sm dark:text-white transition-colors"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <X size={14} />
            </button>
          )}
        </div>
        
        {!isApprovalView && (
          <div className="relative" ref={filterMenuRef}>
            <button 
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`p-2.5 bg-white dark:bg-slate-900 border rounded-xl shadow-sm transition-all flex items-center gap-2 ${
                activeStatusFilter !== 'ALL' 
                ? 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-900/10' 
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Filter size={18} />
            </button>
            
            {showFilterMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden">
                <div className="p-2 space-y-1">
                  {statusOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setActiveStatusFilter(opt.value as any);
                        setShowFilterMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between ${
                        activeStatusFilter === opt.value 
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className={opt.color}>{opt.label}</span>
                      {activeStatusFilter === opt.value && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-200 dark:shadow-blue-900/20 active:scale-95 transition-all"
        >
          <Printer size={16} />
          <span className="hidden sm:inline">Exportar</span>
        </button>
      </div>

      {filteredIssues.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center opacity-50 space-y-3 no-print">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
             <Inbox size={32} className="text-slate-400" />
          </div>
          <p className="text-sm font-bold text-slate-600 dark:text-slate-300">Nenhum item encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 no-print">
          {filteredIssues.map(issue => (
            <div key={issue.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
              <div className="relative h-40 bg-slate-100 dark:bg-slate-800 transition-colors">
                {issue.photoUrl ? (
                  <img src={issue.photoUrl} alt={issue.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-600 gap-1">
                    <Camera size={32} />
                    <span className="text-[10px] uppercase font-black tracking-widest">Sem Foto</span>
                  </div>
                )}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider shadow-md ${
                  issue.status === IssueStatus.OPEN ? 'bg-red-500 text-white' : 
                  issue.status === IssueStatus.RESOLVED ? 'bg-blue-600 text-white' : 
                  'bg-green-500 text-white'
                }`}>
                  {issue.status === IssueStatus.OPEN ? 'Aberta' : 
                   issue.status === IssueStatus.RESOLVED ? 'Resolvida' : 'Aprovada'}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug flex-1">{issue.title}</h4>
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                     <MapPin size={10} className="text-blue-600" />
                     <span className="text-[10px] font-bold">{issue.location.floor}º - {issue.location.unit}</span>
                  </div>
                </div>

                {issue.assignedTo && (
                  <div className="flex items-center gap-2 px-2 py-1.5 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800 transition-colors">
                    <HardHat size={12} className="text-slate-400" />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 truncate">
                      Responsável: {issue.assignedTo}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase leading-none">Criado por</span>
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{issue.createdBy.split(' ')[0]}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase leading-none">Data</span>
                    <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">{issue.createdAt}</span>
                  </div>
                </div>

                <div className="pt-1">
                  {issue.status === IssueStatus.OPEN && (
                     <button 
                      onClick={() => onUpdateStatus(issue.id, IssueStatus.RESOLVED)}
                      className="w-full bg-blue-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-blue-200 dark:shadow-blue-900/20"
                    >
                      <CheckCircle2 size={16} /> Enviar para Aprovação
                    </button>
                  )}
                  
                  {issue.status === IssueStatus.RESOLVED && user.level === UserLevel.ENGENHARIA && (
                     <button 
                      onClick={() => onUpdateStatus(issue.id, IssueStatus.APPROVED)}
                      className="w-full bg-green-500 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-green-200 dark:shadow-green-900/20"
                    >
                      <UserCheck size={16} /> Dar Aprovação Final
                    </button>
                  )}

                  {issue.status === IssueStatus.APPROVED && (
                    <div className="w-full bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-400 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-green-100 dark:border-green-900/30">
                      <CheckCircle2 size={16} /> Aprovado
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isApprovalView && (
        <button
          onClick={onAddIssue}
          className="fixed bottom-24 right-6 md:hidden w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-all z-40 border-4 border-white dark:border-slate-800 no-print"
        >
          <Plus size={28} />
        </button>
      )}
    </div>
  );
};

export default SnagList;
