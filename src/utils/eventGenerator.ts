import { Character, GameEvent } from '../types/game';
import { EVENT_TEMPLATES } from '../data/events';
import { v4 as uuidv4 } from 'uuid';

export const generateRandomEvent = (character: Character): GameEvent => {
  const categories = Object.keys(EVENT_TEMPLATES) as Array<keyof typeof EVENT_TEMPLATES>;
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  const templates = EVENT_TEMPLATES[randomCategory];
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

  return {
    id: uuidv4(),
    title: randomTemplate.title,
    description: randomTemplate.description,
    category: randomTemplate.category,
    age: character.age,
    effectsStats: randomTemplate.effectsStats,
    effectsWealth: randomTemplate.effectsWealth,
    effectsDebt: randomTemplate.effectsDebt,
    timestamp: new Date(),
  };
};

export const getAgePhase = (age: number): string => {
  if (age < 5) return 'Infant';
  if (age < 13) return 'Child';
  if (age < 18) return 'Teenager';
  if (age < 30) return 'Young Adult';
  if (age < 50) return 'Adult';
  if (age < 70) return 'Senior';
  return 'Elderly';
};
