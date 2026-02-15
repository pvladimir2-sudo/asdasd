
import { RoventService, ServiceCategory } from './types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Dezinsecție',
  'Deratizare',
  'Dezinfecție',
  'Curățenie',
  'Facility Management'
];

export const MOCK_SERVICES: RoventService[] = [
  {
    id: 'ddd-1',
    title: 'Eliminare Gândaci și Furnici',
    description: 'Tratament complet de dezinsecție prin pulverizare și geluri de ultimă generație. Eficiență garantată pentru spații rezidențiale.',
    pricePerSqm: 5,
    category: 'Dezinsecție',
    imageUrl: 'https://images.unsplash.com/photo-1610490824276-027e83bc460d?q=80&w=800&auto=format&fit=crop',
    targetedPests: ['Gândaci de bucătărie', 'Furnici', 'Păianjeni']
  },
  {
    id: 'ddd-2',
    title: 'Control Rozătoare (Deratizare)',
    description: 'Monitorizarea și eliminarea șoarecilor și șobolanilor folosind stații de intoxicare securizate, ideale pentru depozite și restaurante.',
    pricePerSqm: 3.5,
    category: 'Deratizare',
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    targetedPests: ['Șoareci', 'Șobolani']
  },
  {
    id: 'ddd-3',
    title: 'Dezinfecție Virucidă/Bactericidă',
    description: 'Dezinfecție profesională prin nebulizare pentru clinici, birouri și spații comerciale. Avizat MS.',
    pricePerSqm: 8,
    category: 'Dezinfecție',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ddd-4',
    title: 'Combatere Ploșnițe de Pat',
    description: 'Tratament termic și chimic combinat pentru eliminarea totală a ploșnițelor în 2 etape.',
    pricePerSqm: 12,
    category: 'Dezinsecție',
    imageUrl: 'https://images.unsplash.com/photo-1632833073452-d1fa707bb141?q=80&w=800&auto=format&fit=crop',
    targetedPests: ['Ploșnițe']
  }
];

export const ROMANIAN_CITIES = ['București', 'Ilfov', 'Cluj', 'Timișoara', 'Brașov', 'Ploiești'];
