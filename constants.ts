
import { ActivityStatus } from './types';

export const ROOM_NAMES = ['Sala', 'Cozinha', 'Banho 01', 'Banho 02', 'Quartos', 'Varanda'];
export const ACTIVITY_NAMES = ['Pintura', 'Revestimento', 'Elétrica', 'Hidráulica', 'Gesso'];

export const STATUS_COLORS = {
  [ActivityStatus.NOT_STARTED]: 'bg-slate-200 text-slate-700',
  [ActivityStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-700',
  [ActivityStatus.COMPLETED]: 'bg-green-100 text-green-700',
  [ActivityStatus.DELAYED]: 'bg-red-100 text-red-700',
};

export const STATUS_LABELS = {
  [ActivityStatus.NOT_STARTED]: 'Não Iniciado',
  [ActivityStatus.IN_PROGRESS]: 'Em Andamento',
  [ActivityStatus.COMPLETED]: 'Concluído',
  [ActivityStatus.DELAYED]: 'Atrasado',
};
