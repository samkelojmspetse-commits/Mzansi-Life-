export interface GameState {
  character: Character;
  saveName: string;
  gameStarted: boolean;
  isPaused: boolean;
  lastEventLog: GameEvent[];
}

export interface Character {
  id: string;
  name: string;
  age: number;
  gender: string;
  stats: CharacterStats;
  wealth: number;
  debt: number;
  career: Career | null;
  education: Education | null;
  relationships: Relationship[];
  children: Child[];
  businesses: Business[];
  events: GameEvent[];
}

export interface CharacterStats {
  health: number;      // 0-100
  happiness: number;   // 0-100
  stress: number;      // 0-100
  intelligence: number; // 0-100
  charisma: number;    // 0-100
  workEthic: number;   // 0-100
}

export interface Career {
  id: string;
  name: string;
  salary: number;
  startAge: number;
  educationRequired: string | null;
  description: string;
  growth: number; // % salary increase per year
}

export interface Education {
  id: string;
  name: string;
  type: 'primary' | 'secondary' | 'tertiary' | 'vocational';
  province: string;
  yearsRequired: number;
  cost: number;
  description: string;
}

export interface Relationship {
  id: string;
  name: string;
  type: 'friend' | 'partner' | 'spouse' | 'family';
  happiness: number;
}

export interface Child {
  id: string;
  name: string;
  age: number;
  mother: string;
  father: string;
}

export interface Business {
  id: string;
  name: string;
  type: string;
  founded: number; // age started
  profit: number;
  employees: number;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  category: 'career' | 'health' | 'relationship' | 'financial' | 'random' | 'provincial';
  age: number;
  effectsStats?: Partial<CharacterStats>;
  effectsWealth?: number;
  effectsDebt?: number;
  timestamp: Date;
}
