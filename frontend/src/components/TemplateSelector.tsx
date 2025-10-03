import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RESUME_TEMPLATES, ResumeTemplate } from '@/utils/mockData';
import { Crown, Check } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplateId: string;
  onTemplateSelect: (templateId: string) => void;
  userTier: 'free' | 'pro' | 'pro-plus';
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplateId,
  onTemplateSelect,
  userTier
}) => {
  const canUseTemplate = (template: ResumeTemplate) => {
    return !template.isPremium || userTier === 'pro' || userTier === 'pro-plus';
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Choose Resume Template</h3>
        <p className="text-sm text-gray-600 mb-4">
          Select a template that matches your style. Premium templates are available for Pro users.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {RESUME_TEMPLATES.map((template) => (
          <Card 
            key={template.id} 
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedTemplateId === template.id 
                ? 'ring-2 ring-blue-500 shadow-md' 
                : ''
            } ${
              !canUseTemplate(template) 
                ? 'opacity-60' 
                : ''
            }`}
            onClick={() => canUseTemplate(template) && onTemplateSelect(template.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center">
                  {template.name}
                  {template.isPremium && (
                    <Crown className="w-4 h-4 ml-2 text-yellow-500" />
                  )}
                </CardTitle>
                {selectedTemplateId === template.id && (
                  <Check className="w-5 h-5 text-blue-500" />
                )}
              </div>
              <CardDescription className="text-sm">
                {template.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="pt-0">
              {/* Template Preview */}
              <div 
                className="w-full h-32 rounded-md mb-3 border-2 border-gray-200 flex items-center justify-center text-xs"
                style={{ 
                  backgroundColor: template.styles.primaryColor + '10',
                  borderColor: template.styles.primaryColor + '30'
                }}
              >
                <div className="text-center">
                  <div 
                    className="w-16 h-2 mx-auto mb-2 rounded"
                    style={{ backgroundColor: template.styles.primaryColor }}
                  ></div>
                  <div className="space-y-1">
                    <div className="w-12 h-1 bg-gray-300 mx-auto rounded"></div>
                    <div className="w-10 h-1 bg-gray-300 mx-auto rounded"></div>
                    <div className="w-14 h-1 bg-gray-300 mx-auto rounded"></div>
                  </div>
                  <div 
                    className="w-8 h-1 mx-auto mt-2 rounded"
                    style={{ backgroundColor: template.styles.accentColor }}
                  ></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge 
                  variant={template.isPremium ? "default" : "secondary"}
                  className="text-xs"
                >
                  {template.isPremium ? 'Premium' : 'Free'}
                </Badge>
                
                {!canUseTemplate(template) && (
                  <Button size="sm" variant="outline" className="text-xs">
                    Upgrade to Use
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {userTier === 'free' && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <Crown className="w-5 h-5 text-blue-600 mr-2" />
            <div>
              <h4 className="font-medium text-blue-900">Unlock Premium Templates</h4>
              <p className="text-sm text-blue-700 mt-1">
                Upgrade to Pro to access all premium templates with advanced styling and formatting.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;