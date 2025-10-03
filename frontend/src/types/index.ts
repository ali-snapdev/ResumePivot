export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  subscriptionTier: 'free' | 'pro' | 'pro-plus';
  createdDate: string;
  lastModifiedDate: string;
  lastLoginDate: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
  tags: Tag[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  graduationDate: string;
  gpa?: string;
}

export interface Tag {
  id: string;
  type: 'functional_role' | 'industry_domain';
  value: string;
  color: string;
}

export interface MasterResume {
  id: string;
  userId: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    linkedIn?: string;
    website?: string;
  };
  workExperiences: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications: string[];
  createdDate: string;
  lastModifiedDate: string;
  parsingStatus: 'pending' | 'completed' | 'failed';
}

export interface ResumeVersion {
  id: string;
  userId: string;
  masterResumeId: string;
  name: string;
  targetRole: string;
  targetCompany?: string;
  summary: string;
  tagline: string;
  selectedExperiences: string[]; // Work experience IDs
  selectedSkills: string[];
  jobDescription?: string;
  templateId: string; // Added template selection
  createdDate: string;
  lastModifiedDate: string;
  syncStatus: 'synced' | 'out_of_sync' | 'modified';
}

export interface CoverLetter {
  id: string;
  userId: string;
  resumeVersionId: string;
  content: string;
  length: 'short' | 'medium' | 'long';
  customQuestions: { question: string; answer: string }[];
  createdDate: string;
  lastModifiedDate: string;
}

export interface JobAnalysis {
  functionalRole: string;
  industryDomain: string;
  requiredSkills: string[];
  keyRequirements: string[];
}

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  isPremium: boolean;
  previewImage: string;
  styles: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    headerStyle: string;
    sectionStyle: string;
    accentColor: string;
  };
}