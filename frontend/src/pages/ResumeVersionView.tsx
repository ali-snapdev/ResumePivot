import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MasterResume, ResumeVersion, CoverLetter } from '@/types';
import { generateResumePDF, generateCoverLetterPDF } from '@/utils/pdfGenerator';
import { RESUME_TEMPLATES } from '@/utils/mockData';
import { showSuccess } from '@/utils/toast';
import { ArrowLeft, Edit, Download, FileText, Palette, Eye } from 'lucide-react';
import ResumeTemplateRenderer from '@/components/ResumeTemplateRenderer';

const ResumeVersionView = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { versionId } = useParams();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);
  const [resumeVersion, setResumeVersion] = useState<ResumeVersion | null>(null);
  const [coverLetter, setCoverLetter] = useState<CoverLetter | null>(null);
  const [viewMode, setViewMode] = useState<'styled' | 'simple'>('styled');

  useEffect(() => {
    if (user && versionId) {
      // Load master resume
      const savedMasterResume = localStorage.getItem(`master_resume_${user.id}`);
      if (savedMasterResume) {
        setMasterResume(JSON.parse(savedMasterResume));
      }

      // Load resume version
      const savedVersions = localStorage.getItem(`resume_versions_${user.id}`);
      if (savedVersions) {
        const versions = JSON.parse(savedVersions);
        const version = versions.find((v: ResumeVersion) => v.id === versionId);
        if (version) {
          setResumeVersion(version);
        } else {
          navigate('/dashboard');
        }
      }

      // Load cover letter
      const savedCoverLetters = localStorage.getItem(`cover_letters_${user.id}`);
      if (savedCoverLetters) {
        const coverLetters = JSON.parse(savedCoverLetters);
        const letter = coverLetters.find((cl: CoverLetter) => cl.resumeVersionId === versionId);
        if (letter) {
          setCoverLetter(letter);
        }
      }
    }
  }, [user, versionId, navigate]);

  const handleDownload = () => {
    if (!resumeVersion || !masterResume) return;
    
    generateResumePDF(masterResume, resumeVersion);
    showSuccess('Resume PDF downloaded successfully!');
  };

  const handleDownloadCoverLetter = () => {
    if (!coverLetter || !resumeVersion || !masterResume) return;
    
    generateCoverLetterPDF(coverLetter.content, resumeVersion, masterResume);
    showSuccess('Cover letter PDF downloaded successfully!');
  };

  if (!resumeVersion || !masterResume) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const currentTemplate = RESUME_TEMPLATES.find(t => t.id === resumeVersion.templateId) || RESUME_TEMPLATES[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">{resumeVersion.name}</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 mr-4">
                <Button
                  variant={viewMode === 'styled' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('styled')}
                >
                  <Palette className="h-4 w-4 mr-1" />
                  Styled View
                </Button>
                <Button
                  variant={viewMode === 'simple' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('simple')}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Simple View
                </Button>
              </div>
              <Button variant="outline" onClick={() => navigate(`/resume-version/${versionId}/edit`)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Version
              </Button>
              <Button onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="resume" className="space-y-6">
          <TabsList>
            <TabsTrigger value="resume">Resume</TabsTrigger>
            {coverLetter && <TabsTrigger value="cover-letter">Cover Letter</TabsTrigger>}
          </TabsList>

          <TabsContent value="resume" className="space-y-6">
            {viewMode === 'styled' ? (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <ResumeTemplateRenderer 
                  masterResume={masterResume}
                  resumeVersion={resumeVersion}
                  template={currentTemplate}
                />
              </div>
            ) : (
              <div className="space-y-6">
                {/* Template Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Palette className="mr-2 h-5 w-5" />
                      Template: {currentTemplate.name}
                    </CardTitle>
                    <CardDescription>
                      {currentTemplate.description}
                      {currentTemplate.isPremium && (
                        <Badge className="ml-2 bg-yellow-100 text-yellow-800">Premium</Badge>
                      )}
                    </CardDescription>
                  </CardHeader>
                </Card>

                {/* Simple view content - your existing cards */}
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">
                      {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                    </CardTitle>
                    <CardDescription className="text-lg font-medium text-blue-600">
                      {resumeVersion.tagline}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <span>{masterResume.personalInfo.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>{masterResume.personalInfo.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>{masterResume.personalInfo.location}</span>
                      </div>
                      {masterResume.personalInfo.linkedIn && (
                        <div className="flex items-center space-x-2">
                          <span>{masterResume.personalInfo.linkedIn}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Professional Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{resumeVersion.summary}</p>
                  </CardContent>
                </Card>

                {/* Version Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Version Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Target Role:</span> {resumeVersion.targetRole}
                      </div>
                      {resumeVersion.targetCompany && (
                        <div>
                          <span className="font-medium">Target Company:</span> {resumeVersion.targetCompany}
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Template:</span> {currentTemplate.name}
                      </div>
                      <div>
                        <span className="font-medium">Created:</span> {new Date(resumeVersion.createdDate).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {coverLetter && (
            <TabsContent value="cover-letter" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center">
                        <FileText className="mr-2 h-5 w-5" />
                        Cover Letter
                      </CardTitle>
                      <CardDescription>
                        Generated for {resumeVersion.targetRole}
                        {resumeVersion.targetCompany && ` at ${resumeVersion.targetCompany}`}
                      </CardDescription>
                    </div>
                    <Button variant="outline" onClick={handleDownloadCoverLetter}>
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                      {coverLetter.content}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default ResumeVersionView;