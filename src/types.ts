export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: string;
  details?: string[];
}

export interface ExperienceCard {
  id: string;
  organization: string;
  role: string;
  period: string;
  tasks: string[];
}

export interface GrowthJourneyItem {
  id: string;
  title: string;
  context: string;
  challenge: string;
  action: string[];
  result: string;
  learning: string;
  icon: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  status: 'studying' | 'completed_basics';
  description: string;
  keyConcepts: string[];
  progress: number; // percentage
}

export interface CoreValue {
  id: string;
  title: string;
  keyword: string;
  description: string;
  example: string;
  icon: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: string;
}
