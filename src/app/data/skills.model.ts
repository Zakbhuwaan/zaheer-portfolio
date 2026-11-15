export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface SkillsHeader {
  title: string;
  highlight: string;
  description: string;
}

export interface SkillsData {
  header: SkillsHeader;
  groups: SkillGroup[];
}
