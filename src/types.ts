export interface Skill {
  name: string;
  category: 'Technical' | 'Soft';
}


export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
}


export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
}


export interface Service {
  title: string;
  description: string;
  icon: string;
}



