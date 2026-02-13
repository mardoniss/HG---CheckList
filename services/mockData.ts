
import { Floor, Unit, Room, Activity, ActivityStatus } from '../types';
import { ROOM_NAMES, ACTIVITY_NAMES } from '../constants';

export const generateBuildingData = (): Floor[] => {
  const floors: Floor[] = [];
  
  // Obra com 1 apartamento por andar (ex: 25 andares = 25 unidades)
  for (let f = 1; f <= 25; f++) {
    const units: Unit[] = [];
    
    // Apenas 1 apartamento por pavimento
    const unitNumber = `${f}01`;
    
    const rooms: Room[] = ROOM_NAMES.map(roomName => ({
      id: `r-${unitNumber}-${roomName}`,
      name: roomName,
      activities: ACTIVITY_NAMES.map(actName => ({
        id: `a-${unitNumber}-${roomName}-${actName}`,
        name: actName,
        status: Math.random() > 0.7 ? ActivityStatus.COMPLETED : 
                Math.random() > 0.4 ? ActivityStatus.IN_PROGRESS : 
                ActivityStatus.NOT_STARTED
      }))
    }));

    units.push({
      id: `u-${unitNumber}`,
      number: unitNumber,
      rooms
    });

    floors.push({ number: f, units });
  }
  
  return floors;
};
