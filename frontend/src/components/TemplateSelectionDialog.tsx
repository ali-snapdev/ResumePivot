import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ResumeTemplate, ResumeVersion } from '@/types';
import { showSuccess } from '@/utils/toast';
import { Plus, RefreshCw, FileText, Calendar } from 'lucide-react';

interface TemplateSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  template: ResumeTemplate;
}

const TemplateSelectionDialog: React.FC<TemplateSelectionDialogProps> = ({
  isOpen,
  onClose,
  template
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>([]);

  useEffect(() => {
    if (user) {
      const savedVersions = localStorage.getItem(`resume_versions_${user.id}`);
      if (savedVersions) {
        setResumeVersions(JSON.parse(savedVersions));
      }
    }
  }, [user]);

  const handleCreateNewVersion = () => {
    // Save selected template as default
    localStorage.setItem(`default_template_${user?.id}`, template.id);
    onClose();
    navigate('/create-version');
    showSuccess(`Creating new resume with ${template.name} template`);
  };

  const handleApplyToVersion = (versionId: string) => {
    if (!user) return;

    // Update the specific version's template
    const savedVersions = localStorage.getItem(`resume_versions_${user.id}`);
    if (savedVersions) {
      const versions = JSON.parse(savedVersions);
      const updatedVersions = versions.map((v: ResumeVersion) => 
        v.id === versionId 
          ? { ...v, templateId: template.id, lastModifiedDate: new Date().toISOString() }
          : v
      );
      localStorage.setItem(`resume_versions_${user.id}`, JSON.stringify(updatedVersions));
      setResumeVersions(updatedVersions);
    }

    onClose();
    showSuccess(`Applied ${template.name} template to resume version`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            Apply {template.name} Template
            {template.isPremium && (
              <Badge className="ml-2 bg-yellow-100 text-yellow-800">Premium</Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            Choose how you'd like to use this template for your resumes.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Create New Version Option */}
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Plus className="mr-2 h-5 w-5 text-blue-600" />
                Create New Resume Version
              </CardTitle>
              <CardDescription>
                Start fresh with a new resume version using this template
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleCreateNewVersion} className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Create New Version with {template.name}
              </Button>
            </CardContent>
          </Card>

          {/* Apply to Existing Versions */}
          {resumeVersions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <RefreshCw className="mr-2 h-5 w-5 text-green-600" />
                  Apply to Existing Versions
                </CardTitle>
                <CardDescription>
                  Update the template for your existing resume versions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {resumeVersions.map((version) => (
                    <div key={version.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <h4 className="font-medium">{version.name}</h4>
                        </div>
                        <p className="text-sm text-gray-600">{version.targetRole}</p>
                        <div className="flex items-center mt-1 space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {version.tagline}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            <Calendar className="inline h-3 w-3 mr-1" />
                            {new Date(version.createdDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleApplyToVersion(version.id)}
                      >
                        Apply Template
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* No Existing Versions Message */}
          {resumeVersions.length === 0 && (
            <Card className="border-gray-200">
              <CardContent className="p-6 text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Resume Versions Yet</h3>
                <p className="text-gray-600 mb-4">
                  You don't have any resume versions to apply this template to. Create your first version to get started.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Template Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Template Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Style:</span> {template.styles.headerStyle}
              </div>
              <div>
                <span className="font-medium">Font:</span> {template.styles.fontFamily.split(',')[0]}
              </div>
              <div>
                <span className="font-medium">Type:</span> {template.isPremium ? 'Premium' : 'Free'}
              </div>
              <div>
                <span className="font-medium">Section Style:</span> {template.styles.sectionStyle}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TemplateSelectionDialog;