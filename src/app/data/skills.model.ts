export interface ColorScheme {
  gradient: string;
  border: string;
  hoverBorder: string;
  iconGradient: string;
  dotColor: string;
  techBg: string;
  techText: string;
  techBorder: string;
}

export interface ValueProposition {
  id: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  technologies: string[];
  colorScheme: ColorScheme;
}

export interface Metric {
  value: string;
  label: string;
  color: string;
}

export interface Results {
  title: string;
  metrics: Metric[];
}

export interface CTA {
  title: string;
  description: string;
  buttonText: string;
}

export interface SkillsHeader {
  title: string;
  highlight: string;
  subtitle: string;
  description: string;
}

export interface SkillsData {
  header: SkillsHeader;
  valuePropositions: ValueProposition[];
  results: Results;
  cta: CTA;
}