import React from 'react';
import { ResumeTemplate } from '@/utils/mockData';

interface ResumePreviewThumbnailProps {
  template: ResumeTemplate;
  onClick: () => void;
}

const ResumePreviewThumbnail: React.FC<ResumePreviewThumbnailProps> = ({ template, onClick }) => {
  const renderThumbnailContent = () => {
    const { headerStyle, sectionStyle } = template.styles;
    
    return (
      <div 
        className="w-full h-full relative overflow-hidden"
        style={{ 
          backgroundColor: template.id === 'luxury-gold' ? '#fafafa' : template.id === 'elegant-rose' ? '#fdf2f8' : template.id === 'corporate-charcoal' ? '#f9fafb' : 'white',
          fontFamily: template.styles.fontFamily
        }}
      >
        {/* Match exact header styles from ResumeTemplateRenderer */}
        {(headerStyle === 'sidebar-left' || headerStyle === 'sidebar-burgundy') && (
          <>
            <div 
              className="absolute left-0 top-0 w-1/3 h-full"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="p-2 text-white text-center">
                <div className="text-[8px] font-bold mb-1">SARAH</div>
                <div className="text-[8px] font-bold mb-2">CHEN</div>
                <div className="text-[5px] opacity-80 mb-3">Product Manager • Tech Expert</div>
                <div className="text-[4px] opacity-70 space-y-1">
                  <div>sarah.chen@email.com</div>
                  <div>(555) 123-4567</div>
                  <div>San Francisco, CA</div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/3 top-0 right-0 h-full p-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'circular-accent' && (
          <>
            <div className="flex items-start p-2 mb-2">
              <div 
                className="w-5 h-5 rounded-full mr-2 flex items-center justify-center"
                style={{ backgroundColor: template.styles.primaryColor }}
              >
                <span className="text-white text-[5px] font-bold">SC</span>
              </div>
              <div className="flex-1">
                <div className="text-[7px] font-bold">SARAH CHEN</div>
                <div className="text-[5px] mb-1" style={{ color: template.styles.primaryColor }}>Product Manager • Tech Expert</div>
                <div 
                  className="w-3 h-0.5"
                  style={{ backgroundColor: template.styles.accentColor }}
                ></div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'elegant-oval' && (
          <>
            <div 
              className="w-full h-5 mb-2 flex items-center justify-center rounded-full mx-auto"
              style={{ 
                backgroundColor: template.styles.accentColor,
                maxWidth: '85%'
              }}
            >
              <div className="text-center">
                <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>Sarah Chen</div>
              </div>
            </div>
            <div 
              className="w-full h-px mb-2"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'corporate-box' && (
          <>
            <div 
              className="mx-1 my-1 p-2 rounded flex items-center justify-between mb-2"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-white">
                <div className="text-[6px] font-bold">SARAH CHEN</div>
                <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
                <div className="text-[3px] opacity-80">sarah.chen@email.com | (555) 123-4567</div>
              </div>
              <div 
                className="w-3 h-3 flex items-center justify-center text-white text-[3px] font-bold"
                style={{ backgroundColor: template.styles.secondaryColor }}
              >
                PH
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'artistic-diagonal' && (
          <>
            <div 
              className="h-5 mb-2 flex items-center px-2"
              style={{
                background: `linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%)`
              }}
            >
              <div className="text-white">
                <div className="text-[6px] font-bold">SARAH CHEN</div>
                <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'gradient-banner' && (
          <>
            <div 
              className="w-full h-7 mb-2 flex items-center justify-center text-white"
              style={{
                background: `linear-gradient(135deg, ${template.styles.primaryColor} 0%, ${template.styles.accentColor} 100%)`
              }}
            >
              <div className="text-center">
                <div className="text-[7px] font-bold">SARAH CHEN</div>
                <div className="text-[5px] opacity-90">Product Manager • Tech Expert</div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'luxury-centered' && (
          <>
            <div className="text-center px-2 mb-2">
              <div 
                className="w-full h-px mb-1"
                style={{ backgroundColor: template.styles.accentColor }}
              ></div>
              <div className="text-[7px] font-bold mb-1" style={{ color: template.styles.primaryColor }}>SARAH CHEN</div>
              <div className="text-[5px] mb-1" style={{ color: template.styles.primaryColor }}>Product Manager • Tech Expert</div>
              <div 
                className="w-full h-px mb-2"
                style={{ backgroundColor: template.styles.accentColor }}
              ></div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'executive-banner' && (
          <>
            <div 
              className="w-full h-6 mb-1 flex items-center justify-center text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center">
                <div className="text-[7px] font-bold">SARAH CHEN</div>
                <div className="text-[5px] opacity-90">Product Manager • Tech Expert</div>
              </div>
            </div>
            <div 
              className="w-full h-0.5 mb-2"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'modern-split' && (
          <>
            <div 
              className="w-full h-4 mb-1 flex items-center px-2 text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="flex-1">
                <div className="text-[6px] font-bold">SARAH CHEN</div>
                <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
              </div>
              <div className="text-right text-[3px] opacity-90">
                <div>sarah.chen@email.com</div>
                <div>(555) 123-4567</div>
              </div>
            </div>
            <div 
              className="w-full h-0.5 mb-2"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'split-header' && (
          <>
            <div 
              className="w-full h-4 mb-1 flex items-center px-2 text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="flex-1">
                <div className="text-[6px] font-bold">SARAH CHEN</div>
                <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
              </div>
              <div className="text-right text-[3px] opacity-90">
                <div>sarah.chen@email.com</div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'full-width-banner' && (
          <>
            <div 
              className="w-full h-8 mb-2 flex items-center justify-center text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center">
                <div className="text-[7px] font-bold">SARAH CHEN</div>
                <div className="text-[5px] opacity-90">Product Manager • Tech Expert</div>
                <div className="text-[4px] opacity-80">sarah.chen@email.com | (555) 123-4567</div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {headerStyle === 'top-banner' && (
          <>
            <div 
              className="w-full h-7 mb-1 p-2 text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-[6px] font-bold">SARAH CHEN</div>
              <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
              <div className="text-[3px] opacity-80">sarah.chen@email.com | (555) 123-4567</div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}

        {/* Default headers for remaining templates */}
        {!['sidebar-left', 'sidebar-burgundy', 'circular-accent', 'elegant-oval', 'corporate-box', 'artistic-diagonal', 'gradient-banner', 'luxury-centered', 'executive-banner', 'modern-split', 'split-header', 'full-width-banner', 'top-banner'].includes(headerStyle) && (
          <>
            <div 
              className="w-full h-5 mb-2 flex items-center justify-center text-white"
              style={{ backgroundColor: template.styles.primaryColor }}
            >
              <div className="text-center">
                <div className="text-[6px] font-bold">SARAH CHEN</div>
                <div className="text-[4px] opacity-90">Product Manager • Tech Expert</div>
              </div>
            </div>
            <div className="px-2">
              {renderSectionContent()}
            </div>
          </>
        )}
      </div>
    );
  };

  const renderSectionContent = () => {
    return (
      <>
        {/* Experience Section */}
        <div className="mb-3">
          {renderSectionHeader('EXPERIENCE')}
          <div className="text-[5px] mb-1">Senior Product Manager</div>
          <div className="text-[4px] text-gray-600 mb-1">TechCorp Inc.</div>
        </div>

        {/* Education Section */}
        <div className="mb-3">
          {renderSectionHeader('EDUCATION')}
          <div className="text-[5px] mb-1">MBA Business Admin</div>
          <div className="text-[4px] text-gray-600 mb-1">Stanford University</div>
        </div>

        {/* Skills Section */}
        <div>
          {renderSectionHeader('SKILLS')}
          <div className="flex gap-1 flex-wrap">
            <div 
              className="text-[3px] px-1 py-0.5 rounded"
              style={{ 
                backgroundColor: `${template.styles.accentColor}20`,
                color: template.styles.accentColor,
                border: `1px solid ${template.styles.accentColor}40`
              }}
            >
              Strategy
            </div>
            <div 
              className="text-[3px] px-1 py-0.5 rounded"
              style={{ 
                backgroundColor: `${template.styles.accentColor}20`,
                color: template.styles.accentColor,
                border: `1px solid ${template.styles.accentColor}40`
              }}
            >
              Analysis
            </div>
          </div>
        </div>
      </>
    );
  };

  const renderSectionHeader = (title: string) => {
    const { sectionStyle } = template.styles;
    
    switch (sectionStyle) {
      case 'gold-accents':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'gold-squares':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'circular-gradient':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 rounded-full mr-1"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'rose-circles':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 rounded-full mr-1"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'arrow-bullets':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-0 h-0 mr-1"
              style={{
                borderTop: '1px solid transparent',
                borderBottom: '1px solid transparent',
                borderLeft: `2px solid ${template.styles.accentColor}`
              }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'diamond-bullets':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1 transform rotate-45"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'square-bullets':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'clean-lines':
        return (
          <div className="mb-1">
            <div className="text-[6px] font-bold mb-0.5" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
            <div 
              className="w-full h-px"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
          </div>
        );

      case 'thick-dividers':
        return (
          <div className="mb-1">
            <div 
              className="w-full h-0.5 mb-0.5"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'underlined':
        return (
          <div className="mb-1">
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
            <div 
              className="w-full h-px mt-0.5"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
          </div>
        );

      case 'subtle-dividers':
        return (
          <div className="mb-1">
            <div className="text-[5px] font-medium uppercase tracking-wide mb-0.5" style={{ color: template.styles.secondaryColor }}>
              {title}
            </div>
            <div 
              className="w-2 h-px"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
          </div>
        );

      case 'vertical-accent':
        return (
          <div className="text-[6px] font-bold mb-1" style={{ color: template.styles.primaryColor }}>
            {title}
          </div>
        );

      case 'creative-blocks':
        return (
          <div className="text-[6px] font-bold mb-1" style={{ color: template.styles.primaryColor }}>
            {title}
          </div>
        );

      case 'dotted-timeline':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 rounded-full mr-1"
              style={{ backgroundColor: template.styles.accentColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'square-accents':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      case 'square-minimal':
        return (
          <div className="flex items-center mb-1">
            <div 
              className="w-1 h-1 mr-1"
              style={{ backgroundColor: template.styles.primaryColor }}
            ></div>
            <div className="text-[6px] font-bold" style={{ color: template.styles.primaryColor }}>
              {title}
            </div>
          </div>
        );

      default:
        return (
          <div className="text-[6px] font-bold mb-1" style={{ color: template.styles.primaryColor }}>
            {title}
          </div>
        );
    }
  };

  return (
    <div 
      className="w-full bg-white border border-gray-300 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02] shadow-sm"
      style={{ 
        aspectRatio: '8.5 / 11'
      }}
      onClick={onClick}
    >
      {renderThumbnailContent()}
    </div>
  );
};

export default ResumePreviewThumbnail;