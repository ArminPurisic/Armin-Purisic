
export interface Project {
  id: number;
  title: string;
  description: string;
  result: string;
  imageUrl: string;
}

export interface LearningGoal {
  id: number;
  title: string;
  description: string;
  reflection: string;
  status: 'Behaald' | 'In ontwikkeling' | 'Nog te starten';
  details?: {
    phase1: string;
    phase2: string;
    feedback?: string;
    imageUrl?: string;
  };
}

export interface InternshipTask {
  id: number;
  title: string;
  description: string;
}
