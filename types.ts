
export type ServiceCategory = 'Dezinsecție' | 'Deratizare' | 'Dezinfecție' | 'Curățenie' | 'Facility Management';

export interface RoventService {
  id: string;
  title: string;
  description: string;
  pricePerSqm: number;
  category: ServiceCategory;
  imageUrl: string;
  targetedPests?: string[];
}

// Interface for AI-generated summaries of service events
export interface RoventEvent {
  title: string;
  description: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  time: string;
  status: 'Programat' | 'Finalizat' | 'În Curs';
  clientType: 'Rezidențial' | 'Comercial';
  address: string;
  certificateId?: string;
}

export interface DiagnosticResult {
  pestName: string;
  confidence: number;
  recommendedService: string;
  urgency: 'Low' | 'Medium' | 'High';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
