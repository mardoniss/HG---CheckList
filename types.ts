
export enum UserLevel {
  ENCARREGADO = 'ENCARREGADO',
  ENGENHARIA = 'ENGENHARIA'
}

export enum IssueStatus {
  OPEN = 'OPEN',
  RESOLVED = 'RESOLVED',
  APPROVED = 'APPROVED'
}

export enum ActivityStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  DELAYED = 'DELAYED'
}

export interface User {
  id: string;
  name: string;
  role: string;
  level: UserLevel;
}

export interface Activity {
  id: string;
  name: string;
  status: ActivityStatus;
}

export interface Room {
  id: string;
  name: string;
  activities: Activity[];
}

export interface Unit {
  id: string;
  number: string;
  rooms: Room[];
}

export interface Floor {
  number: number;
  units: Unit[];
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  photoUrl?: string;
  solutionPhotoUrl?: string;
  status: IssueStatus;
  location: {
    floor: number;
    unit: string;
    room: string;
  };
  createdAt: string;
  createdBy: string;
  assignedTo?: string; // Novo campo para responsável
  resolvedAt?: string;
  approvedAt?: string;
}
