import React from 'react';
import { MasterResume, ResumeVersion, ResumeTemplate } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar, GraduationCap, Award, Briefcase } from 'lucide-react';

interface ResumeTemplateRendererProps {
  masterResume: MasterResume;
  resumeVersion: ResumeVersion;
  template: ResumeTemplate;
}

const ResumeTemplateRenderer: React.FC<ResumeTemplateRendererProps> = ({
  masterResume,
  resumeVersion,
  template
}) => {
  const selectedExperiences = masterResume.workExperiences.filter(exp => 
    resumeVersion.selectedExperiences.includes(exp.id)
  );

  const primaryRgb = (() => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(template.styles.primaryColor);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 0, 0';
  })();

  const accentRgb = (() => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(template.styles.accentColor);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 0, 0';
  })();

  const containerStyle = {
    fontFamily: template.styles.fontFamily,
    backgroundColor: template.id === 'luxury-gold' ? '#fafafa' : template.id === 'elegant-rose' ? '#fdf2f8' : template.id === 'corporate-charcoal' ? '#f9fafb' : 'white',
    minHeight: '100vh'
  };

  // Header rendering based on template style
  const renderHeader = () => {
    const { headerStyle } = template.styles;
    
    switch (headerStyle) {
      case 'sidebar-left':
      case 'sidebar-burgundy':
        return (
          <div className="flex min-h-screen">
            <div 
              className="w-1/3 p-6 text-white flex flex-col justify-start"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold mb-2">
                  {masterResume.personalInfo.firstName}
                </h1>
                <h1 className="text-2xl font-bold mb-4">
                  {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-sm opacity-90">{resumeVersion.tagline}</p>
              </div>
              
              <div className="space-y-2 text-sm opacity-90">
                <div className="flex items-center">
                  <Mail className="h-3 w-3 mr-2" />
                  <span className="break-all text-xs">{masterResume.personalInfo.email}</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-3 w-3 mr-2" />
                  <span className="text-xs">{masterResume.personalInfo.phone}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-2" />
                  <span className="text-xs">{masterResume.personalInfo.location}</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 p-6">
              {renderMainContent(true)}
            </div>
          </div>
        );

      case 'circular-accent':
        return (
          <div>
            <div className="flex items-center mb-8">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center mr-6"
                style={{ backgroundColor: template.styles.primaryColor }}
              >
                <span className="text-white font-bold text-lg">
                  {masterResume.personalInfo.firstName.charAt(0)}{masterResume.personalInfo.lastName.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-lg mb-2" style={{ color: template.styles.primaryColor }}>
                  {resumeVersion.tagline}
                </p>
                <div 
                  className="w-16 h-1 rounded"
                  style={{ backgroundColor: template.styles.accentColor }}
                ></div>
              </div>
            </div>
            {renderMainContent()}
          </div>
        );

      case 'elegant-oval':
        return (
          <div>
            <div 
              className="relative w-full h-24 mb-8 flex items-center justify-center rounded-full mx-auto"
              style={{ 
                backgroundColor: template.styles.accentColor,
                maxWidth: '600px'
              }}
            >
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-1" style={{ color: template.styles.primaryColor }}>
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-sm" style={{ color: template.styles.primaryColor }}>
                  {resumeVersion.tagline}
                </p>
              </div>
            </div>
            <div 
              className="w-full h-0.5 mb-8"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            {renderMainContent()}
          </div>
        );

      case 'corporate-box':
        return (
          <div>
            <div 
              className="mx-4 my-4 p-6 rounded-lg flex items-center justify-between"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-white">
                <h1 className="text-2xl font-bold mb-2">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-sm opacity-90 mb-1">{resumeVersion.tagline}</p>
                <p className="text-xs opacity-80">
                  {masterResume.personalInfo.email} | {masterResume.personalInfo.phone}
                </p>
              </div>
              <div 
                className="w-16 h-16 flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: template.styles.secondaryColor }}
              >
                PHOTO
              </div>
            </div>
            {renderMainContent()}
          </div>
        );

      case 'artistic-diagonal':
        return (
          <div>
            <div 
              className="relative h-24 mb-8"
              style={{
                background: `linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%)`
              }}
            >
              <div className="absolute inset-0 flex items-center px-8">
                <div className="text-white">
                  <h1 className="text-2xl font-bold mb-1">
                    {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                  </h1>
                  <p className="text-sm opacity-90">{resumeVersion.tagline}</p>
                </div>
              </div>
            </div>
            {renderMainContent()}
          </div>
        );

      case 'gradient-banner':
        return (
          <div>
            <div 
              className="w-full h-32 mb-8 flex items-center justify-center text-white"
              style={{
                background: `linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%)`
              }}
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-lg opacity-90">{resumeVersion.tagline}</p>
              </div>
            </div>
            {renderMainContent()}
          </div>
        );

      case 'luxury-centered':
        return (
          <div>
            <div className="text-center mb-8">
              <div 
                className="w-full h-0.5 mb-6"
                style={{ backgroundColor: template.styles.accentColor }}
              ></div>
              <h1 className="text-3xl font-bold mb-2" style={{ color: template.styles.primaryColor }}>
                {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
              </h1>
              <p className="text-lg mb-6" style={{ color: template.styles.primaryColor }}>
                {resumeVersion.tagline}
              </p>
              <div 
                className="w-full h-0.5 mb-6"
                style={{ backgroundColor: template.styles.accentColor }}
              ></div>
            </div>
            {renderMainContent()}
          </div>
        );

      case 'executive-banner':
        return (
          <div>
            <div 
              className="w-full h-28 mb-2 flex items-center justify-center text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-lg opacity-90">{resumeVersion.tagline}</p>
              </div>
            </div>
            <div 
              className="w-full h-1 mb-8"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            {renderMainContent()}
          </div>
        );

      case 'modern-split':
        return (
          <div>
            <div 
              className="w-full h-20 mb-1 flex items-center px-8 text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="flex-1">
                <h1 className="text-2xl font-bold">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-sm opacity-90">{resumeVersion.tagline}</p>
              </div>
              <div className="text-right text-sm opacity-90">
                <p>{masterResume.personalInfo.email}</p>
                <p>{masterResume.personalInfo.phone}</p>
              </div>
            </div>
            <div 
              className="w-full h-1 mb-8"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            {renderMainContent()}
          </div>
        );

      default:
        // Default header styles (centered-banner, centered-traditional, etc.)
        return (
          <div>
            <div 
              className="w-full p-6 text-white mb-8"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">
                  {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                </h1>
                <p className="text-lg opacity-90 mb-4">{resumeVersion.tagline}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm opacity-90">
                  <div className="flex items-center justify-center md:justify-start">
                    <Mail className="h-4 w-4 mr-2" />
                    <span className="break-all">{masterResume.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <Phone className="h-4 w-4 mr-2" />
                    <span>{masterResume.personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{masterResume.personalInfo.location}</span>
                  </div>
                  {masterResume.personalInfo.linkedIn && (
                    <div className="flex items-center justify-center md:justify-start">
                      <Linkedin className="h-4 w-4 mr-2" />
                      <span className="break-all">{masterResume.personalInfo.linkedIn}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {renderMainContent()}
          </div>
        );
    }
  };

  // Section header rendering based on template style
  const renderSectionHeader = (title: string, icon?: React.ReactNode) => {
    const { sectionStyle } = template.styles;
    
    switch (sectionStyle) {
      case 'gold-accents':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-2 h-2 mr-3"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'gold-squares':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-3 h-3 mr-3"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'circular-gradient':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-3 h-3 rounded-full mr-3"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'rose-circles':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-4 h-4 rounded-full mr-3"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'arrow-bullets':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-0 h-0 mr-3"
              style={{
                borderTop: '6px solid transparent',
                borderBottom: '6px solid transparent',
                borderLeft: `10px solid ${template.styles.accentColor}`
              }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'diamond-bullets':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-3 h-3 mr-3 transform rotate-45"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'square-bullets':
        return (
          <div className="flex items-center mb-4">
            <div 
              className="w-2 h-2 mr-3"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'clean-lines':
        return (
          <div className="mb-4">
            <h2 className="text-xl font-bold mb-2" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
            <div 
              className="w-full h-0.5"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
          </div>
        );

      case 'thick-dividers':
        return (
          <div className="mb-4">
            <div 
              className="w-full h-1 mb-2"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
          </div>
        );

      case 'underlined':
        return (
          <div className="mb-4">
            <h2 className="text-xl font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </h2>
            <div 
              className="w-full h-px mt-1"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
          </div>
        );

      case 'subtle-dividers':
        return (
          <div className="mb-4">
            <h2 className="text-sm font-medium uppercase tracking-wide mb-1" style={{ color: template.styles.secondaryColor }}>
              {title}
            </h2>
            <div 
              className="w-8 h-px"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
          </div>
        );

      default:
        return (
          <h2 className="text-xl font-bold mb-4" style={{ color: template.styles.primaryColor }}>
            {icon && <span className="mr-2">{icon}</span>}
            {title}
          </h2>
        );
    }
  };

  // Main content rendering
  const renderMainContent = (isSidebar = false) => {
    const contentClass = isSidebar ? "" : "p-6";
    
    return (
      <div className={contentClass}>
        {/* Professional Summary */}
        <section className="mb-8">
          {renderSectionHeader('PROFESSIONAL SUMMARY')}
          <p className="text-gray-700 leading-relaxed">
            {resumeVersion.summary}
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-8">
          {renderSectionHeader('WORK EXPERIENCE', <Briefcase className="h-5 w-5" />)}
          
          <div className="space-y-6">
            {selectedExperiences.map((experience) => (
              <div key={experience.id} className="relative">
                {template.styles.sectionStyle === 'vertical-accent' && (
                  <div 
                    className="absolute left-0 top-0 w-1 h-full"
                    style={{ backgroundColor: template.styles.accentColor }}
                  ></div>
                )}
                
                <div className={template.styles.sectionStyle === 'vertical-accent' ? 'pl-6' : ''}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{experience.position}</h3>
                      <p 
                        className="text-base font-semibold mb-1"
                        style={{ color: `rgb(${accentRgb})` }}
                      >
                        {experience.company}
                      </p>
                      <div className="flex items-center text-gray-600 mb-3">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span className="text-sm">
                          {new Date(experience.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                          {experience.endDate ? new Date(experience.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 ml-4">
                      {experience.tags.map((tag) => (
                        <Badge 
                          key={tag.id} 
                          className="text-xs"
                          style={{ 
                            backgroundColor: `${template.styles.accentColor}20`,
                            color: template.styles.accentColor,
                            border: `1px solid ${template.styles.accentColor}40`
                          }}
                        >
                          {tag.value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3 leading-relaxed">{experience.description}</p>
                  
                  {experience.achievements.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {experience.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start">
                            <span 
                              className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                              style={{ backgroundColor: template.styles.accentColor }}
                            ></span>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-8">
          {renderSectionHeader('EDUCATION', <GraduationCap className="h-5 w-5" />)}
          
          <div className="space-y-4">
            {masterResume.education.map((edu) => (
              <div key={edu.id} className="relative">
                {template.styles.sectionStyle === 'vertical-accent' && (
                  <div 
                    className="absolute left-0 top-0 w-1 h-full"
                    style={{ backgroundColor: template.styles.accentColor }}
                  ></div>
                )}
                
                <div className={template.styles.sectionStyle === 'vertical-accent' ? 'pl-6' : ''}>
                  <h3 className="text-lg font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <p 
                    className="text-base font-semibold mb-1"
                    style={{ color: `rgb(${accentRgb})` }}
                  >
                    {edu.institution}
                  </p>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">
                      {new Date(edu.graduationDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    {edu.gpa && (
                      <span className="ml-4 text-sm">GPA: {edu.gpa}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          {renderSectionHeader('SKILLS')}
          
          <div className="flex flex-wrap gap-3">
            {resumeVersion.selectedSkills.map((skill, index) => (
              <span 
                key={index}
                className="px-4 py-2 rounded-full text-sm font-medium border-2"
                style={{ 
                  borderColor: template.styles.accentColor,
                  color: template.styles.accentColor,
                  backgroundColor: `${template.styles.accentColor}10`
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Certifications */}
        {masterResume.certifications.length > 0 && (
          <section className="mb-8">
            {renderSectionHeader('CERTIFICATIONS', <Award className="h-5 w-5" />)}
            
            <div className="grid grid-cols-1 gap-3">
              {masterResume.certifications.map((cert, index) => (
                <div key={index} className="flex items-center">
                  <Award 
                    className="h-4 w-4 mr-3 flex-shrink-0" 
                    style={{ color: template.styles.accentColor }}
                  />
                  <span className="text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  };

  return (
    <div style={containerStyle} className="w-full max-w-4xl mx-auto">
      {renderHeader()}
    </div>
  );
};

export default ResumeTemplateRenderer;