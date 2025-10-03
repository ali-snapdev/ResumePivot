import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RESUME_TEMPLATES, ResumeTemplate } from '@/utils/mockData';
import { ArrowLeft, Crown, Eye, Palette } from 'lucide-react';
import ResumePreviewThumbnail from '@/components/ResumePreviewThumbnail';
import FullResumePreview from '@/components/FullResumePreview';
import TemplateSelectionDialog from '@/components/TemplateSelectionDialog';

const Templates = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [previewTemplate, setPreviewTemplate] = useState<ResumeTemplate | null>(null);
  const [selectionTemplate, setSelectionTemplate] = useState<ResumeTemplate | null>(null);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [showSelectionDialog, setShowSelectionDialog] = useState(false);

  const canUseTemplate = (template: ResumeTemplate) => {
    return !template.isPremium || user?.subscriptionTier === 'pro' || user?.subscriptionTier === 'pro-plus';
  };

  const handleThumbnailClick = (template: ResumeTemplate) => {
    setPreviewTemplate(template);
    setShowPreviewDialog(true);
  };

  const handleSelectTemplate = (template: ResumeTemplate) => {
    if (!canUseTemplate(template)) return;
    
    setSelectionTemplate(template);
    setShowSelectionDialog(true);
  };

  const handleUpgradeToPro = () => {
    navigate('/upgrade', { state: { selectedTier: 'pro' } });
  };

  const handleViewPricing = () => {
    navigate('/pricing');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-semibold text-gray-900 flex items-center">
                <Palette className="mr-2 h-5 w-5" />
                Resume Templates
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={user?.subscriptionTier === 'free' ? 'bg-gray-100 text-gray-800' : 'bg-blue-100 text-blue-800'}>
                {user?.subscriptionTier?.toUpperCase() || 'FREE'}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Perfect Template</h2>
          <p className="text-gray-600">
            Click on any template preview to see the full-size version. Select a template to apply it to your resumes.
          </p>
        </div>

        {/* Template Grid - Responsive with proper aspect ratio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {RESUME_TEMPLATES.map((template) => (
            <div key={template.id} className="flex flex-col">
              {/* Template Header Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold flex items-center">
                    {template.name}
                    {template.isPremium && (
                      <Crown className="w-4 h-4 ml-2 text-yellow-500" />
                    )}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                <div className="flex items-center justify-between">
                  <Badge 
                    variant={template.isPremium ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {template.isPremium ? 'Premium' : 'Free'}
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleThumbnailClick(template)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Full Preview
                  </Button>
                </div>
              </div>

              {/* Resume Thumbnail - Larger and properly sized */}
              <div className="mb-4 flex-1">
                <ResumePreviewThumbnail 
                  template={template}
                  onClick={() => handleThumbnailClick(template)}
                />
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                {canUseTemplate(template) ? (
                  <Button 
                    className="w-full" 
                    onClick={() => handleSelectTemplate(template)}
                    disabled={!canUseTemplate(template)}
                  >
                    Select Template
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" className="w-full" disabled>
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade Required
                  </Button>
                )}

                {/* Template Details */}
                <div className="pt-2 border-t text-xs text-gray-600">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="font-medium">Style:</span> {template.styles.headerStyle}
                    </div>
                    <div>
                      <span className="font-medium">Font:</span> {template.styles.fontFamily.split(',')[0]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upgrade CTA for Free Users */}
        {user?.subscriptionTier === 'free' && (
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-8">
                <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Unlock Premium Templates</h3>
                <p className="text-gray-600 mb-6">
                  Get access to all premium templates with advanced styling, executive designs, and luxury formatting options.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={handleUpgradeToPro}>
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                  <Button size="lg" variant="outline" onClick={handleViewPricing}>
                    View Pricing
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Full Resume Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="flex items-center">
              {previewTemplate?.name}
              {previewTemplate?.isPremium && <Crown className="w-4 h-4 ml-2 text-yellow-500" />}
            </DialogTitle>
            <DialogDescription>
              Full-size preview of how your resume will look with this template
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            {previewTemplate && <FullResumePreview template={previewTemplate} />}
          </div>
        </DialogContent>
      </Dialog>

      {/* Template Selection Dialog */}
      {selectionTemplate && (
        <TemplateSelectionDialog
          isOpen={showSelectionDialog}
          onClose={() => setShowSelectionDialog(false)}
          template={selectionTemplate}
        />
      )}
    </div>
  );
};

export default Templates;