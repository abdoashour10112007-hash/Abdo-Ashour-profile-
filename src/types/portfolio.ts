export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export interface ProfileData {
  fullName: LocalizedText;
  displayName: LocalizedText;
  professionalTitle: LocalizedText;
  heroHeadlineRole: LocalizedText;
  heroIntro: LocalizedText;
  availabilityIndicator: LocalizedText;
  aboutLead: LocalizedText;
  aboutParagraphs: LocalizedList;
  aboutPillars: {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  location: LocalizedText;
  university: LocalizedText;
  faculty: LocalizedText;
  academicStatus: LocalizedText;
  expectedGraduation: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  portraitUrl: string;
  cvPdfUrl: string;
  cvFileName: string;
}

export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  levelLabel?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface ProjectScreenshot {
  id: string;
  url: string;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  slug: string;
  numberLabel: string;
  title: LocalizedText;
  category: LocalizedText;
  stageLabel: LocalizedText;
  year: string;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  problemStatement: LocalizedText;
  proposedSolution: LocalizedText;
  keyFeatures: LocalizedList;
  techStack: string[];
  techStackNote: LocalizedText;
  coverImage: string;
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface AchievementItem {
  id: string;
  title: LocalizedText;
  organization: LocalizedText;
  year: string;
  teamOrScope: LocalizedText;
  description: LocalizedText;
  category: 'competition' | 'volunteering' | 'education';
  certificateId?: string;
}

export interface TimelineItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  entryType: 'training' | 'volunteering' | 'academic' | 'employment';
  summary: LocalizedText;
  highlights: LocalizedList;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  category: LocalizedText;
  issueDate: string;
  imageUrl: string;
  isEditablePlaceholder: boolean;
  notes: LocalizedText;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortfolioData {
  profile: ProfileData;
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  timeline: TimelineItem[];
  certificates: CertificateItem[];
}
