import { create } from 'zustand';
import { GameState, Character } from '../types/game';
import { generateRandomEvent } from '../utils/eventGenerator';

interface GameStore extends GameState {
  initGame: () => void;
  createCharacter: (name: string, gender: string) => void;
  advanceAge: () => void;
  triggerRandomEvent: () => void;
  updateStats: (updates: Partial<Character['stats']>) => void;
  setSaveName: (name: string) => void;
  resetGame: () => void;
}

const initialCharacter: Character = {
  id: '',
  name: '',
  age: 0,
  gender: '',
  stats: {
    health: 80,
    happiness: 70,
    stress: 30,
    intelligence: 50,
    charisma: 50,
    workEthic: 50,
  },
  wealth: 0,
  debt: 0,
  career: null,
  education: null,
  relationships: [],
  children: [],
  businesses: [],
  events: [],
};

export const useGameStore = create<GameStore>((set, get) => ({
  character: { ...initialCharacter },
  saveName: 'New Life',
  gameStarted: false,
  isPaused: false,
  lastEventLog: [],

  initGame: () => {
    set({ gameStarted: true });
  },

  createCharacter: (name: string, gender: string) => {
    set((state) => ({
      character: {
        ...state.character,
        id: Math.random().toString(36).substr(2, 9),
        name,
        gender,
        age: 0,
      },
    }));
  },

  advanceAge: () => {
    set((state) => {
      const newAge = state.character.age + 1;
      const character = { ...state.character, age: newAge };

      // Health decreases with age
      if (newAge > 50) {
        character.stats.health = Math.max(20, character.stats.health - 2);
      }

      return { character };
    });
  },

  triggerRandomEvent: () => {
    set((state) => {
      const event = generateRandomEvent(state.character);
      const character = { ...state.character };
      character.events.push(event);

      // Apply event effects
      if (event.effectsStats) {
        character.stats = { ...character.stats, ...event.effectsStats };
      }
      if (event.effectsWealth) {
        character.wealth += event.effectsWealth;
      }

      return {
        character,
        lastEventLog: [event, ...state.lastEventLog].slice(0, 10),
      };
    });
  },

  updateStats: (updates) => {
    set((state) => ({
      character: {
        ...state.character,
        stats: { ...state.character.stats, ...updates },
      },
    }));
  },

  setSaveName: (name: string) => {
    set({ saveName: name });
  },

  resetGame: () => {
    set({
      character: { ...initialCharacter },
      saveName: 'New Life',
      gameStarted: false,
      isPaused: false,
      lastEventLog: [],
    });
  },
}));
