export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  timeline: string;
  startingPrice: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Availability {
  status: string;
  responseTime: string;
  workingHours: string;
  remote: boolean;
  location: string;
}

export interface ServicesData {
  header: {
    title: string;
    subtitle: string;
  };
  services: Service[];
  process: {
    title: string;
    steps: ProcessStep[];
  };
  availability: Availability;
}
