import React from 'react';
import { ResumeTemplate } from '@/utils/mockData';
import { MasterResume, ResumeVersion } from '@/types';
import ResumeTemplateRenderer from './ResumeTemplateRenderer';

interface FullResumePreviewProps {
  template: ResumeTemplate;
}

const FullResumePreview: React.FC<FullResumePreviewProps> = ({ template }) => {
  // Create sample data that matches the structure expected by ResumeTemplateRenderer
  const sampleMasterResume: MasterResume = {
    id: 'sample-1',
    userId: 'sample-user',
    personalInfo: {
      firstName: 'Sarah',
      lastName: 'Chen',
      email: 'sarah.chen@email.com',
      phone: '(555) 123-4567',
      location: 'San Francisco, CA',
      linkedIn: 'linkedin.com/in/sarahchen',
      website: 'sarahchen.com'
    },
    workExperiences: [
      {
        id: '1',
        company: 'TechCorp Inc.',
        position: 'Senior Product Manager',
        startDate: '2021-03',
        endDate: '2024-01',
        description: 'Led product strategy and development for fintech payment solutions serving 2M+ users.',
        achievements: [
          'Increased user engagement by 45% through data-driven product improvements',
          'Launched 3 major features that generated $2M in additional revenue',
          'Managed cross-functional team of 12 engineers, designers, and analysts'
        ],
        tags: [
          { id: '1', type: 'functional_role', value: 'Product Manager', color: 'bg-blue-100 text-blue-800' },
          { id: '6', type: 'industry_domain', value: 'Fintech', color: 'bg-emerald-100 text-emerald-800' }
        ]
      },
      {
        id: '2',
        company: 'EduTech Solutions',
        position: 'Program Manager',
        startDate: '2019-06',
        endDate: '2021-02',
        description: 'Managed educational technology programs and partnerships with K-12 institutions.',
        achievements: [
          'Scaled program from 50 to 500+ partner schools',
          'Reduced implementation time by 60% through process optimization',
          'Led partnerships team of 8 members across 3 regions'
        ],
        tags: [
          { id: '2', type: 'functional_role', value: 'Program Manager', color: 'bg-green-100 text-green-800' },
          { id: '7', type: 'industry_domain', value: 'Education', color: 'bg-indigo-100 text-indigo-800' }
        ]
      },
      {
        id: '3',
        company: 'HealthTech Innovations',
        position: 'Strategic Partnerships Manager',
        startDate: '2017-08',
        endDate: '2019-05',
        description: 'Developed and managed strategic partnerships with healthcare providers and technology vendors.',
        achievements: [
          'Negotiated partnerships worth $5M+ in combined value',
          'Established relationships with 25+ healthcare systems',
          'Created partnership framework adopted company-wide'
        ],
        tags: [
          { id: '3', type: 'functional_role', value: 'Partnerships Manager', color: 'bg-purple-100 text-purple-800' },
          { id: '8', type: 'industry_domain', value: 'Healthcare', color: 'bg-pink-100 text-pink-800' }
        ]
      }
    ],
    education: [
      {
        id: '1',
        institution: 'Stanford University',
        degree: 'MBA',
        field: 'Business Administration',
        graduationDate: '2017-06',
        gpa: '3.8'
      },
      {
        id: '2',
        institution: 'UC Berkeley',
        degree: 'BS',
        field: 'Computer Science',
        graduationDate: '2015-05',
        gpa: '3.7'
      }
    ],
    skills: [
      'Product Strategy', 'Program Management', 'Data Analysis', 'Cross-functional Leadership',
      'Agile/Scrum', 'SQL', 'Python', 'Stakeholder Management', 'Partnership Development',
      'Financial Modeling', 'User Research', 'A/B Testing'
    ],
    certifications: [
      'Certified Scrum Product Owner (CSPO)',
      'Google Analytics Certified',
      'AWS Cloud Practitioner'
    ],
    createdDate: new Date().toISOString(),
    lastModifiedDate: new Date().toISOString(),
    parsingStatus: 'completed'
  };

  const sampleResumeVersion: ResumeVersion = {
    id: 'sample-version-1',
    userId: 'sample-user',
    masterResumeId: 'sample-1',
    name: 'Sample Resume Version',
    targetRole: 'Senior Product Manager',
    targetCompany: 'TechCorp Inc.',
    summary: 'Experienced product manager with 8+ years in tech and fintech. Proven track record of driving growth, leading cross-functional teams, and delivering measurable results. Expertise in product strategy, data analysis, and cross-functional leadership.',
    tagline: 'Product Manager • Tech Expert',
    selectedExperiences: ['1', '2', '3'], // Include all sample experiences
    selectedSkills: [
      'Product Strategy', 'Program Management', 'Data Analysis', 'Cross-functional Leadership',
      'Agile/Scrum', 'SQL', 'Python', 'Stakeholder Management'
    ],
    jobDescription: 'Sample job description for preview purposes',
    templateId: template.id,
    createdDate: new Date().toISOString(),
    lastModifiedDate: new Date().toISOString(),
    syncStatus: 'synced'
  };

  // Use the exact same ResumeTemplateRenderer component that's used for actual resumes
  return (
    <div className="w-full max-w-4xl mx-auto">
      <ResumeTemplateRenderer 
        masterResume={sampleMasterResume}
        resumeVersion={sampleResumeVersion}
        template={template}
      />
    </div>
  );
};

export default FullResumePreview;