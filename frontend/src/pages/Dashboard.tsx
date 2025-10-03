import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MasterResume, ResumeVersion } from '@/types';
import { createSampleMasterResume } from '@/utils/mockData';
import { generateResumePDF } from '@/utils/pdfGenerator';
import { showSuccess, showError } from '@/utils/toast';
import { 
  FileText, 
  Plus, 
  Upload, 
  Eye, 
  Edit, 
  Download,
  Calendar,
  Tag,
  Users,
  Crown,
  Palette,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>([]);
  const [downloadingVersions, setDownloadingVersions] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Scroll to top when dashboard loads
    window.scrollTo(0, 0);
    
    if (user) {
      // Load master resume
      const savedMasterResume = localStorage.getItem(`master_resume_${user.id}`);
      if (savedMasterResume) {
        setMasterResume(JSON.parse(savedMasterResume));
      }

      // Load resume versions
      const savedVersions = localStorage.getItem(`resume_versions_${user.id}`);
      if (savedVersions) {
        setResumeVersions(JSON.parse(savedVersions));
      }
    }
  }, [user]);

  const handleCreateSampleResume = () => {
    if (user) {
      const sampleResume = createSampleMasterResume(user.id);
      setMasterResume(sampleResume);
      localStorage.setItem(`master_resume_${user.id}`, JSON.stringify(sampleResume));
      showSuccess('Sample master resume created!');
    }
  };

  const handleViewMasterResume = () => {
    navigate('/master-resume/view');
  };

  const handleEditMasterResume = () => {
    navigate('/master-resume/edit');
  };

  const handleViewResumeVersion = (versionId: string) => {
    navigate(`/resume-version/${versionId}/view`);
  };

  const handleDownloadResumeVersion = async (version: ResumeVersion) => {
    if (!masterResume) return;
    
    setDownloadingVersions(prev => new Set(prev).add(version.id));
    
    try {
      await generateResumePDF(masterResume, version);
      showSuccess('Resume PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation failed:', error);
      showError('Failed to generate PDF. Please try again.');
    } finally {
      setDownloadingVersions(prev => {
        const newSet = new Set(prev);
        newSet.delete(version.id);
        return newSet;
      });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getSubscriptionBadge = () => {
    const tierColors = {
      free: 'bg-gray-100 text-gray-800',
      pro: 'bg-blue-100 text-blue-800',
      'pro-plus': 'bg-purple-100 text-purple-800'
    };
    
    return (
      <Badge className={tierColors[user?.subscriptionTier || 'free']}>
        {user?.subscriptionTier === 'pro-plus' && <Crown className="w-3 h-3 mr-1" />}
        {user?.subscriptionTier?.toUpperCase() || 'FREE'}
      </Badge>
    );
  };

  const canCreateMoreVersions = () => {
    if (user?.subscriptionTier === 'free') {
      return resumeVersions.length < 2;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">ResumePivot</h1>
              {getSubscriptionBadge()}
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate('/templates')}>
                <Palette className="h-4 w-4 mr-2" />
                Browse Templates
              </Button>
              <Button variant="outline" onClick={() => navigate('/pricing')}>
                <Crown className="h-4 w-4 mr-2" />
                View Pricing
              </Button>
              <span className="text-sm text-gray-600">
                Welcome, {user?.firstName}!
              </span>
              <Button variant="outline" onClick={handleLogout}>
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Master Resume</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {masterResume ? '1' : '0'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Resume Versions</p>
                  <p className="text-2xl font-bold text-gray-900">{resumeVersions.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Tag className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Tagged Experiences</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {masterResume?.workExperiences.reduce((acc, exp) => acc + exp.tags.length, 0) || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Master Resume Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Master Resume
              </CardTitle>
              <CardDescription>
                Your comprehensive resume containing all experiences and skills
              </CardDescription>
            </CardHeader>
            <CardContent>
              {masterResume ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">
                        {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {masterResume.workExperiences.length} experiences • {masterResume.skills.length} skills
                      </p>
                      <p className="text-xs text-gray-500">
                        Last updated: {new Date(masterResume.lastModifiedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={handleViewMasterResume}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleEditMasterResume}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No master resume</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Get started by uploading your resume or creating a sample one.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <Button>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Resume
                    </Button>
                    <Button variant="outline" onClick={handleCreateSampleResume}>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Sample
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resume Versions Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Resume Versions
                </div>
                {masterResume && canCreateMoreVersions() && (
                  <Button size="sm" onClick={() => navigate('/create-version')}>
                    <Plus className="h-4 w-4 mr-1" />
                    Create Version
                  </Button>
                )}
              </CardTitle>
              <CardDescription>
                Tailored resumes for specific job applications
                {user?.subscriptionTier === 'free' && (
                  <span className="block text-xs text-orange-600 mt-1">
                    Free tier: {resumeVersions.length}/2 versions used
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {resumeVersions.length > 0 ? (
                <div className="space-y-3">
                  {resumeVersions.map((version) => (
                    <div key={version.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{version.name}</h4>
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
                      <div className="flex space-x-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewResumeVersion(version.id)}
                          title="View Resume Version"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDownloadResumeVersion(version)}
                          title="Download PDF Resume"
                          disabled={downloadingVersions.has(version.id)}
                        >
                          {downloadingVersions.has(version.id) ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Download className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No resume versions</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {masterResume 
                      ? "Create your first tailored resume version for a specific job."
                      : "Upload a master resume first to create tailored versions."
                    }
                  </p>
                  {masterResume && canCreateMoreVersions() && (
                    <div className="mt-6">
                      <Button onClick={() => navigate('/create-version')}>
                        <Plus className="mr-2 h-4 w-4" />
                        Create First Version
                      </Button>
                    </div>
                  )}
                  {!canCreateMoreVersions() && (
                    <div className="mt-6">
                      <Button variant="outline" onClick={() => navigate('/upgrade')}>
                        <Crown className="mr-2 h-4 w-4" />
                        Upgrade to Pro
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        {(masterResume || resumeVersions.length > 0) && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest resume management activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {masterResume && (
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Master resume updated</span>
                    <span className="text-gray-400">
                      {new Date(masterResume.lastModifiedDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {resumeVersions.slice(0, 3).map((version) => (
                  <div key={version.id} className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-gray-600">Created version "{version.name}"</span>
                    <span className="text-gray-400">
                      {new Date(version.createdDate).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;