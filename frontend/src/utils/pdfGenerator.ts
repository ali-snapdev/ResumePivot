import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { MasterResume, ResumeVersion, ResumeTemplate } from '@/types';
import { RESUME_TEMPLATES } from './mockData';

// Create a hidden div with the exact template rendering
const createResumeHTML = (
  masterResume: MasterResume,
  resumeVersion: ResumeVersion,
  template: ResumeTemplate
): HTMLElement => {
  const selectedExperiences = masterResume.workExperiences.filter(exp => 
    resumeVersion.selectedExperiences.includes(exp.id)
  );

  const container = document.createElement('div');
  container.style.width = '8.5in';
  container.style.minHeight = '11in';
  container.style.fontFamily = template.styles.fontFamily;
  container.style.backgroundColor = template.id === 'luxury-gold' ? '#fafafa' : 
                                   template.id === 'elegant-rose' ? '#fdf2f8' : 
                                   template.id === 'corporate-charcoal' ? '#f9fafb' : 'white';
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.padding = '0';
  container.style.margin = '0';
  container.style.boxSizing = 'border-box';

  // Generate the exact same HTML structure as the template renderer
  const generateHeaderHTML = () => {
    const { headerStyle } = template.styles;
    
    switch (headerStyle) {
      case 'sidebar-left':
      case 'sidebar-burgundy':
        return `
          <div style="display: flex; min-height: 100vh;">
            <div style="width: 33.333%; padding: 2rem; color: white; display: flex; flex-direction: column; background-color: ${template.styles.primaryColor};">
              <div style="text-align: center; margin-bottom: 3rem;">
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.5rem; margin: 0;">
                  ${masterResume.personalInfo.firstName}
                </h1>
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 1.5rem; margin-top: 0.5rem;">
                  ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 0.875rem; opacity: 0.9; margin: 0;">${resumeVersion.tagline}</p>
              </div>
              
              <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem; opacity: 0.9;">
                <div style="display: flex; align-items: center;">
                  <span style="margin-right: 0.5rem;">✉</span>
                  <span style="word-break: break-all; font-size: 0.75rem;">${masterResume.personalInfo.email}</span>
                </div>
                <div style="display: flex; align-items: center;">
                  <span style="margin-right: 0.5rem;">📞</span>
                  <span style="font-size: 0.75rem;">${masterResume.personalInfo.phone}</span>
                </div>
                <div style="display: flex; align-items: center;">
                  <span style="margin-right: 0.5rem;">📍</span>
                  <span style="font-size: 0.75rem;">${masterResume.personalInfo.location}</span>
                </div>
              </div>
            </div>
            
            <div style="flex: 1; padding: 1.5rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;

      case 'circular-accent':
        return `
          <div style="padding: 2rem;">
            <div style="display: flex; align-items: center; margin-bottom: 3rem;">
              <div style="width: 5rem; height: 5rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 2rem; background-color: ${template.styles.primaryColor};">
                <span style="color: white; font-weight: bold; font-size: 1.125rem;">
                  ${masterResume.personalInfo.firstName.charAt(0)}${masterResume.personalInfo.lastName.charAt(0)}
                </span>
              </div>
              <div style="flex: 1;">
                <h1 style="font-size: 2.25rem; font-weight: bold; color: #111827; margin-bottom: 0.5rem; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.25rem; margin-bottom: 1rem; color: ${template.styles.primaryColor}; margin-top: 0.5rem;">
                  ${resumeVersion.tagline}
                </p>
                <div style="width: 4rem; height: 0.25rem; border-radius: 0.125rem; background-color: ${template.styles.accentColor};"></div>
              </div>
            </div>
            ${generateMainContentHTML()}
          </div>
        `;

      case 'elegant-oval':
        return `
          <div style="padding: 2rem;">
            <div style="position: relative; width: 100%; height: 6rem; margin-bottom: 3rem; display: flex; align-items: center; justify-content: center; border-radius: 50%; max-width: 700px; margin-left: auto; margin-right: auto; background-color: ${template.styles.accentColor};">
              <div style="text-align: center;">
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.25rem; color: ${template.styles.primaryColor}; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.125rem; color: ${template.styles.primaryColor}; margin: 0;">
                  ${resumeVersion.tagline}
                </p>
              </div>
            </div>
            <div style="width: 100%; height: 0.125rem; margin-bottom: 3rem; background-color: ${template.styles.accentColor};"></div>
            ${generateMainContentHTML()}
          </div>
        `;

      case 'corporate-box':
        return `
          <div style="padding: 2rem;">
            <div style="margin: 1rem; padding: 2rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: space-between; background-color: ${template.styles.primaryColor};">
              <div style="color: white;">
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.75rem; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.125rem; opacity: 0.9; margin-bottom: 0.5rem; margin-top: 0.75rem;">${resumeVersion.tagline}</p>
                <p style="font-size: 0.875rem; opacity: 0.8; margin: 0;">
                  ${masterResume.personalInfo.email} | ${masterResume.personalInfo.phone}
                </p>
              </div>
              <div style="width: 5rem; height: 5rem; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.875rem; font-weight: bold; background-color: ${template.styles.secondaryColor};">
                PHOTO
              </div>
            </div>
            ${generateMainContentHTML()}
          </div>
        `;

      case 'artistic-diagonal':
        return `
          <div>
            <div style="position: relative; height: 6rem; margin-bottom: 2rem; background: linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%);">
              <div style="position: absolute; inset: 0; display: flex; align-items: center; padding: 0 2rem;">
                <div style="color: white;">
                  <h1 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.25rem; margin: 0;">
                    ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                  </h1>
                  <p style="font-size: 0.875rem; opacity: 0.9; margin: 0;">${resumeVersion.tagline}</p>
                </div>
              </div>
            </div>
            <div style="padding: 2rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;

      case 'gradient-banner':
        return `
          <div>
            <div style="width: 100%; height: 8rem; margin-bottom: 2rem; display: flex; align-items: center; justify-content: center; color: white; background: linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%);">
              <div style="text-align: center;">
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.5rem; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.125rem; opacity: 0.9; margin: 0;">${resumeVersion.tagline}</p>
              </div>
            </div>
            <div style="padding: 2rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;

      case 'luxury-centered':
        return `
          <div style="padding: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
              <div style="width: 100%; height: 0.125rem; margin-bottom: 1.5rem; background-color: ${template.styles.accentColor};"></div>
              <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.5rem; color: ${template.styles.primaryColor}; margin: 0;">
                ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
              </h1>
              <p style="font-size: 1.125rem; margin-bottom: 1.5rem; color: ${template.styles.primaryColor}; margin-top: 0.5rem;">
                ${resumeVersion.tagline}
              </p>
              <div style="width: 100%; height: 0.125rem; margin-bottom: 1.5rem; background-color: ${template.styles.accentColor};"></div>
            </div>
            ${generateMainContentHTML()}
          </div>
        `;

      case 'executive-banner':
        return `
          <div>
            <div style="width: 100%; height: 7rem; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: center; color: white; background-color: ${template.styles.primaryColor};">
              <div style="text-align: center;">
                <h1 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.5rem; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.125rem; opacity: 0.9; margin: 0;">${resumeVersion.tagline}</p>
              </div>
            </div>
            <div style="width: 100%; height: 0.25rem; margin-bottom: 2rem; background-color: ${template.styles.accentColor};"></div>
            <div style="padding: 2rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;

      case 'modern-split':
        return `
          <div>
            <div style="width: 100%; height: 5rem; margin-bottom: 0.25rem; display: flex; align-items: center; padding: 0 2rem; color: white; background-color: ${template.styles.primaryColor};">
              <div style="flex: 1;">
                <h1 style="font-size: 1.5rem; font-weight: bold; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 0.875rem; opacity: 0.9; margin: 0;">${resumeVersion.tagline}</p>
              </div>
              <div style="text-align: right; font-size: 0.875rem; opacity: 0.9;">
                <p style="margin: 0;">${masterResume.personalInfo.email}</p>
                <p style="margin: 0;">${masterResume.personalInfo.phone}</p>
              </div>
            </div>
            <div style="width: 100%; height: 0.25rem; margin-bottom: 2rem; background-color: ${template.styles.accentColor};"></div>
            <div style="padding: 2rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;

      default:
        return `
          <div>
            <div style="width: 100%; padding: 2rem; color: white; background-color: ${template.styles.primaryColor};">
              <div style="text-align: center;">
                <h1 style="font-size: 2.25rem; font-weight: bold; margin-bottom: 0.5rem; margin: 0;">
                  ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}
                </h1>
                <p style="font-size: 1.25rem; opacity: 0.9; margin-bottom: 1rem; margin-top: 0.5rem;">${resumeVersion.tagline}</p>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; font-size: 0.875rem; opacity: 0.9;">
                  <div style="display: flex; align-items: center; justify-content: center;">
                    <span style="margin-right: 0.5rem;">✉</span>
                    <span style="word-break: break-all;">${masterResume.personalInfo.email}</span>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: center;">
                    <span style="margin-right: 0.5rem;">📞</span>
                    <span>${masterResume.personalInfo.phone}</span>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: center;">
                    <span style="margin-right: 0.5rem;">📍</span>
                    <span>${masterResume.personalInfo.location}</span>
                  </div>
                  ${masterResume.personalInfo.linkedIn ? `
                  <div style="display: flex; align-items: center; justify-content: center;">
                    <span style="margin-right: 0.5rem;">🔗</span>
                    <span style="word-break: break-all;">${masterResume.personalInfo.linkedIn}</span>
                  </div>
                  ` : ''}
                </div>
              </div>
            </div>
            <div style="padding: 2rem;">
              ${generateMainContentHTML()}
            </div>
          </div>
        `;
    }
  };

  const generateSectionHeaderHTML = (title: string, icon?: string) => {
    const { sectionStyle } = template.styles;
    
    switch (sectionStyle) {
      case 'gold-accents':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0.5rem; height: 0.5rem; margin-right: 0.75rem; background-color: ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'gold-squares':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0.75rem; height: 0.75rem; margin-right: 0.75rem; background-color: ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'circular-gradient':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0.75rem; height: 0.75rem; border-radius: 50%; margin-right: 0.75rem; background-color: ${template.styles.primaryColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'rose-circles':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 1rem; height: 1rem; border-radius: 50%; margin-right: 0.75rem; background-color: ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'arrow-bullets':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0; height: 0; margin-right: 0.75rem; border-top: 6px solid transparent; border-bottom: 6px solid transparent; border-left: 10px solid ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'diamond-bullets':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0.75rem; height: 0.75rem; margin-right: 0.75rem; transform: rotate(45deg); background-color: ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'square-bullets':
        return `
          <div style="display: flex; align-items: center; margin-bottom: 1rem;">
            <div style="width: 0.5rem; height: 0.5rem; margin-right: 0.75rem; background-color: ${template.styles.accentColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'clean-lines':
        return `
          <div style="margin-bottom: 1rem;">
            <h2 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
            <div style="width: 100%; height: 0.125rem; background-color: ${template.styles.primaryColor};"></div>
          </div>
        `;

      case 'thick-dividers':
        return `
          <div style="margin-bottom: 1rem;">
            <div style="width: 100%; height: 0.25rem; margin-bottom: 0.5rem; background-color: ${template.styles.primaryColor};"></div>
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
          </div>
        `;

      case 'underlined':
        return `
          <div style="margin-bottom: 1rem;">
            <h2 style="font-size: 1.25rem; font-weight: bold; color: ${template.styles.primaryColor}; margin: 0;">
              ${title}
            </h2>
            <div style="width: 100%; height: 1px; margin-top: 0.5rem; background-color: ${template.styles.primaryColor};"></div>
          </div>
        `;

      case 'subtle-dividers':
        return `
          <div style="margin-bottom: 1rem;">
            <h2 style="font-size: 0.875rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; color: ${template.styles.secondaryColor}; margin: 0;">
              ${title}
            </h2>
            <div style="width: 2rem; height: 1px; background-color: ${template.styles.accentColor};"></div>
          </div>
        `;

      default:
        return `
          <h2 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem; color: ${template.styles.primaryColor}; margin: 0;">
            ${icon ? `<span style="margin-right: 0.5rem;">${icon}</span>` : ''}
            ${title}
          </h2>
        `;
    }
  };

  const generateMainContentHTML = () => {
    const isSidebar = template.styles.headerStyle.includes('sidebar');
    
    return `
      <div style="${isSidebar ? '' : 'padding: 1.5rem;'}">
        <!-- Professional Summary -->
        <section style="margin-bottom: 2rem;">
          ${generateSectionHeaderHTML('PROFESSIONAL SUMMARY')}
          <p style="color: #374151; line-height: 1.625; margin: 0;">
            ${resumeVersion.summary}
          </p>
        </section>

        <!-- Work Experience -->
        <section style="margin-bottom: 2rem;">
          ${generateSectionHeaderHTML('WORK EXPERIENCE', '💼')}
          
          <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            ${selectedExperiences.map((experience) => `
              <div style="position: relative;">
                ${template.styles.sectionStyle === 'vertical-accent' ? `
                  <div style="position: absolute; left: 0; top: 0; width: 0.25rem; height: 100%; background-color: ${template.styles.accentColor};"></div>
                ` : ''}
                
                <div style="${template.styles.sectionStyle === 'vertical-accent' ? 'padding-left: 1.5rem;' : ''}">
                  <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 0.5rem;">
                    <div style="flex: 1;">
                      <h3 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin: 0;">${experience.position}</h3>
                      <p style="font-size: 1rem; font-weight: 600; margin-bottom: 0.25rem; color: ${template.styles.accentColor}; margin-top: 0.25rem;">
                        ${experience.company}
                      </p>
                      <div style="display: flex; align-items: center; color: #4b5563; margin-bottom: 0.75rem;">
                        <span style="margin-right: 0.5rem;">📅</span>
                        <span style="font-size: 0.875rem;">
                          ${new Date(experience.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                          ${experience.endDate ? new Date(experience.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                        </span>
                      </div>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.25rem; margin-left: 1rem;">
                      ${experience.tags.map((tag) => `
                        <span style="font-size: 0.75rem; padding: 0.125rem 0.5rem; border-radius: 0.375rem; background-color: ${template.styles.accentColor}20; color: ${template.styles.accentColor}; border: 1px solid ${template.styles.accentColor}40;">
                          ${tag.value}
                        </span>
                      `).join('')}
                    </div>
                  </div>
                  
                  <p style="color: #374151; margin-bottom: 0.75rem; line-height: 1.625; margin: 0;">${experience.description}</p>
                  
                  ${experience.achievements.length > 0 ? `
                    <div style="margin-top: 0.75rem;">
                      <h4 style="font-weight: 600; color: #111827; margin-bottom: 0.5rem; margin: 0;">Key Achievements:</h4>
                      <ul style="display: flex; flex-direction: column; gap: 0.25rem; margin: 0; padding: 0; list-style: none;">
                        ${experience.achievements.map((achievement) => `
                          <li style="display: flex; align-items: flex-start;">
                            <span style="width: 0.5rem; height: 0.5rem; border-radius: 50%; margin-top: 0.5rem; margin-right: 0.75rem; flex-shrink: 0; background-color: ${template.styles.accentColor};"></span>
                            <span style="color: #374151;">${achievement}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Education -->
        <section style="margin-bottom: 2rem;">
          ${generateSectionHeaderHTML('EDUCATION', '🎓')}
          
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${masterResume.education.map((edu) => `
              <div style="position: relative;">
                ${template.styles.sectionStyle === 'vertical-accent' ? `
                  <div style="position: absolute; left: 0; top: 0; width: 0.25rem; height: 100%; background-color: ${template.styles.accentColor};"></div>
                ` : ''}
                
                <div style="${template.styles.sectionStyle === 'vertical-accent' ? 'padding-left: 1.5rem;' : ''}">
                  <h3 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin: 0;">${edu.degree} in ${edu.field}</h3>
                  <p style="font-size: 1rem; font-weight: 600; margin-bottom: 0.25rem; color: ${template.styles.accentColor}; margin-top: 0.25rem;">
                    ${edu.institution}
                  </p>
                  <div style="display: flex; align-items: center; color: #4b5563;">
                    <span style="margin-right: 0.5rem;">📅</span>
                    <span style="font-size: 0.875rem;">
                      ${new Date(edu.graduationDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    ${edu.gpa ? `<span style="margin-left: 1rem; font-size: 0.875rem;">GPA: ${edu.gpa}</span>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Skills -->
        <section style="margin-bottom: 2rem;">
          ${generateSectionHeaderHTML('SKILLS')}
          
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            ${resumeVersion.selectedSkills.map((skill) => `
              <span style="padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.875rem; font-weight: 500; border: 2px solid ${template.styles.accentColor}; color: ${template.styles.accentColor}; background-color: ${template.styles.accentColor}10;">
                ${skill}
              </span>
            `).join('')}
          </div>
        </section>

        <!-- Certifications -->
        ${masterResume.certifications.length > 0 ? `
          <section style="margin-bottom: 2rem;">
            ${generateSectionHeaderHTML('CERTIFICATIONS', '🏆')}
            
            <div style="display: grid; grid-template-columns: 1fr; gap: 0.75rem;">
              ${masterResume.certifications.map((cert) => `
                <div style="display: flex; align-items: center;">
                  <span style="color: ${template.styles.accentColor}; margin-right: 0.75rem; flex-shrink: 0;">🏆</span>
                  <span style="color: #374151;">${cert}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  };

  container.innerHTML = generateHeaderHTML();
  return container;
};

export const generateResumePDF = (
  masterResume: MasterResume,
  resumeVersion: ResumeVersion,
  templateId?: string
): void => {
  const template = RESUME_TEMPLATES.find(t => t.id === (templateId || resumeVersion.templateId)) || RESUME_TEMPLATES[0];
  
  // Create the HTML element with exact template styling
  const resumeElement = createResumeHTML(masterResume, resumeVersion, template);
  document.body.appendChild(resumeElement);

  // Capture the element as canvas
  html2canvas(resumeElement, {
    scale: 2, // Higher resolution
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    width: resumeElement.offsetWidth,
    height: resumeElement.offsetHeight
  }).then(canvas => {
    // Remove the temporary element
    document.body.removeChild(resumeElement);

    // Create PDF from canvas
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    
    // Save the PDF
    const fileName = `${resumeVersion.name.replace(/\s+/g, '_')}_Resume.pdf`;
    pdf.save(fileName);
  }).catch(error => {
    console.error('Error generating PDF:', error);
    // Remove the temporary element in case of error
    if (document.body.contains(resumeElement)) {
      document.body.removeChild(resumeElement);
    }
  });
};

export const generateCoverLetterPDF = (
  coverLetterContent: string,
  resumeVersion: ResumeVersion,
  masterResume: MasterResume,
  templateId?: string
): void => {
  const template = RESUME_TEMPLATES.find(t => t.id === (templateId || resumeVersion.templateId)) || RESUME_TEMPLATES[0];
  
  // Create cover letter HTML with template styling
  const coverLetterElement = document.createElement('div');
  coverLetterElement.style.width = '8.5in';
  coverLetterElement.style.minHeight = '11in';
  coverLetterElement.style.fontFamily = template.styles.fontFamily;
  coverLetterElement.style.backgroundColor = 'white';
  coverLetterElement.style.position = 'absolute';
  coverLetterElement.style.left = '-9999px';
  coverLetterElement.style.top = '0';
  coverLetterElement.style.padding = '2rem';
  coverLetterElement.style.boxSizing = 'border-box';

  coverLetterElement.innerHTML = `
    <div>
      <h1 style="font-size: 1.5rem; font-weight: bold; color: ${template.styles.primaryColor}; margin-bottom: 1.5rem;">
        Cover Letter
      </h1>
      <div style="white-space: pre-wrap; font-size: 1rem; line-height: 1.5; color: #374151;">
        ${coverLetterContent}
      </div>
    </div>
  `;

  document.body.appendChild(coverLetterElement);

  html2canvas(coverLetterElement, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: 'white'
  }).then(canvas => {
    document.body.removeChild(coverLetterElement);

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    
    const fileName = `${resumeVersion.name.replace(/\s+/g, '_')}_CoverLetter.pdf`;
    pdf.save(fileName);
  }).catch(error => {
    console.error('Error generating cover letter PDF:', error);
    if (document.body.contains(coverLetterElement)) {
      document.body.removeChild(coverLetterElement);
    }
  });
};