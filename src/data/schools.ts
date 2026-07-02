import { Education } from '../types/game';

export const SCHOOLS: Education[] = [
  // Primary Schools
  {
    id: 'primary_govt',
    name: 'Government Primary School',
    type: 'primary',
    province: 'Multiple',
    yearsRequired: 7,
    cost: 0,
    description: 'Free public education. Foundation for your future.',
  },
  {
    id: 'primary_private',
    name: 'Private Primary School',
    type: 'primary',
    province: 'Multiple',
    yearsRequired: 7,
    cost: 45000,
    description: 'Premium education with smaller classes and better resources.',
  },

  // Secondary Schools
  {
    id: 'secondary_govt',
    name: 'Government Secondary School',
    type: 'secondary',
    province: 'Multiple',
    yearsRequired: 5,
    cost: 0,
    description: 'Prepare for matric exams. Free but challenging.',
  },
  {
    id: 'secondary_private',
    name: 'Private Secondary School',
    type: 'secondary',
    province: 'Multiple',
    yearsRequired: 5,
    cost: 80000,
    description: 'Elite secondary education. Better matric pass rates.',
  },

  // Tertiary Education
  {
    id: 'wits',
    name: 'University of the Witwatersrand',
    type: 'tertiary',
    province: 'Gauteng',
    yearsRequired: 4,
    cost: 150000,
    description: 'Top university in Johannesburg. Strong engineering and medicine programs.',
  },
  {
    id: 'uct',
    name: 'University of Cape Town',
    type: 'tertiary',
    province: 'Western Cape',
    yearsRequired: 4,
    cost: 140000,
    description: 'Prestigious Cape Town university. Excellent business and law schools.',
  },
  {
    id: 'ukzn',
    name: 'University of KwaZulu-Natal',
    type: 'tertiary',
    province: 'KZN',
    yearsRequired: 4,
    cost: 120000,
    description: 'Growing university with strong engineering and IT programs.',
  },
  {
    id: 'tut',
    name: 'Tshwane University of Technology',
    type: 'tertiary',
    province: 'Gauteng',
    yearsRequired: 4,
    cost: 90000,
    description: 'Tech-focused institution. Affordable and practical.',
  },

  // Vocational
  {
    id: 'tvet_electrical',
    name: 'TVET College - Electrical',
    type: 'vocational',
    province: 'Multiple',
    yearsRequired: 2,
    cost: 25000,
    description: 'Skilled trade training. Fast route to employment.',
  },
  {
    id: 'tvet_plumbing',
    name: 'TVET College - Plumbing',
    type: 'vocational',
    province: 'Multiple',
    yearsRequired: 2,
    cost: 25000,
    description: 'Plumbing trade. High demand, good income potential.',
  },
];
