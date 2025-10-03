import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { MasterResume, ResumeVersion, CoverLetter } from '@/types';
import { generateCoverLetter } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Save, Briefcase, Tag as TagIcon, Palette } from 'lucide-react';
import TemplateSelector from '@/components/TemplateSelector';

const ResumeVersionEdit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { versionId } = useParams();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);
  const [resumeVersion, setResumeVersion] = useState<ResumeVersion | null>(null);
  const [coverLetter, setCoverLetter] = useState<CoverLetter | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  const handleSave = async () => {
    if (!resumeVersion || !user) return;

    setIsLoading(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const updatedVersion = {
      ...resumeVersion,
      lastModifiedDate: new Date().toISOString()
    };

    // Update resume version
    const savedVersions = localStorage.getItem(`resume_versions_${user.id}`);
    if (savedVersions) {
      const versions = JSON.parse(savedVersions);
      const updatedVersions = versions.map((v: ResumeVersion) => 
        v.id === versionId ? updatedVersion : v
      );
      localStorage.setItem(`resume_versions_${user.id}`, JSON.stringify(updatedVersions));
    }

    // Update cover letter if it exists
    if (coverLetter) {
      const updatedCoverLetter = {
        ...coverLetter,
        lastModifiedDate: new Date().toISOString()
      };
      
      const savedCoverLetters = localStorage.getItem(`cover_letters_${user.id}`);
      if (savedCoverLetters) {
        const coverLetters = JSON.parse(savedCoverLetters);
        const updatedCoverLetters = coverLetters.map((cl: CoverLetter) => 
          cl.resumeVersionId === versionId ? updatedCoverLetter : cl
        );
        localStorage.setItem(`cover_letters_${user.id}`, JSON.stringify(updatedCoverLetters));
      }
    }

    setResumeVersion(updatedVersion);
    setIsLoading(false);
    showSuccess('Resume version updated successfully!');
  };

  const updateResumeVersion = (field: string, value: any) => {
    if (!resumeVersion) return;
    setResumeVersion({
      ...resumeVersion,
      [field]: value
    });
  };

  const handleExperienceToggle = (experienceId: string) => {
    if (!resumeVersion) return;
    const selectedExperiences = resumeVersion.selectedExperiences.includes(experienceId)
      ? resumeVersion.selectedExperiences.filter(id => id !== experienceId)
      : [...resumeVersion.selectedExperiences, experienceId];
    
    updateResumeVersion('selectedExperiences', selectedExperiences);
  };

  const handleSkillToggle = (skill: string) => {
    if (!resumeVersion) return;
    const selectedSkills = resumeVersion.selectedSkills.includes(skill)
      ? resumeVersion.selectedSkills.filter(s => s !== skill)
      : [...resumeVersion.selectedSkills, skill];
    
    updateResumeVersion('selectedSkills', selectedSkills);
  };

  const updateCoverLetter = (field: string, value: any) => {
    if (!coverLetter) return;
    setCoverLetter({
      ...coverLetter,
      [field]: value
    });
  };

  const regenerateCoverLetter = () => {
    if (!resumeVersion || !masterResume) return;
    
    // Generate new cover letter with actual user name from master resume
    const newContent = generateCoverLetter(
      resumeVersion, 
      resumeVersion.jobDescription || '', 
      masterResume, 
      coverLetter?.length || 'medium'
    );
    
    updateCoverLetter('content', newContent);
    showSuccess(`Cover letter regenerated with ${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}'s name!`);
  };

  if (!resumeVersion || !masterResume) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate(`/resume-version/${versionId}/view`)} className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to View
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Edit {resumeVersion.name}</h1>
            </div>
            <Button onClick={handleSave} disabled={isLoading}>
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Basic Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Version Details</CardTitle>
            <CardDescription>Update the basic information for this resume version</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Version Name</Label>
                <Input
                  id="name"
                  value={resumeVersion.name}
                  onChange={(e) => updateResumeVersion('name', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetRole">Target Role</Label>
                <Input
                  id="targetRole"
                  value={resumeVersion.targetRole}
                  onChange={(e) => updateResumeVersion('targetRole', e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="targetCompany">Target Company (Optional)</Label>
              <Input
                id="targetCompany"
                value={resumeVersion.targetCompany || ''}
                onChange={(e) => updateResumeVersion('targetCompany', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tagline">Tagline</Label>
              <Input
                id="tagline"
                value={resumeVersion.tagline}
                onChange={(e) => updateResumeVersion('tagline', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="summary">Professional Summary</Label>
              <Textarea
                id="summary"
                value={resumeVersion.summary}
                onChange={(e) => updateResumeVersion('summary', e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Template Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Palette className="mr-2 h-5 w-5" />
              Resume Template
            </CardTitle>
            <CardDescription>
              Choose a different template for this resume version
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TemplateSelector
              selectedTemplateId={resumeVersion.templateId}
              onTemplateSelect={(templateId) => updateResumeVersion('templateId', templateId)}
              userTier={user?.subscriptionTier || 'free'}
            />
          </CardContent>
        </Card>

        {/* Experience Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="mr-2 h-5 w-5" />
              Select Work Experiences
            </CardTitle>
            <CardDescription>
              Choose which experiences to include in this resume version
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {masterResume.workExperiences.map((experience) => (
                <div key={experience.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                  <Checkbox
                    id={experience.id}
                    checked={resumeVersion.selectedExperiences.includes(experience.id)}
                    onCheckedChange={() => handleExperienceToggle(experience.id)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{experience.position}</h4>
                      <div className="flex space-x-1">
                        {experience.tags.map((tag) => (
                          <Badge key={tag.id} className={`text-xs ${tag.color}`}>
                            {tag.value}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{experience.company}</p>
                    <p className="text-sm text-gray-500 mt-1">{experience.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TagIcon className="mr-2 h-5 w-5" />
              Select Skills
            </CardTitle>
            <CardDescription>
              Choose which skills to highlight for this position
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {masterResume.skills.map((skill) => (
                <div key={skill} className="flex items-center space-x-2">
                  <Checkbox
                    id={skill}
                    checked={resumeVersion.selectedSkills.includes(skill)}
                    onCheckedChange={() => handleSkillToggle(skill)}
                  />
                  <Label htmlFor={skill} className="text-sm">{skill}</Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cover Letter */}
        {coverLetter && (
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Cover Letter</CardTitle>
                  <CardDescription>
                    Edit the cover letter for this application. Signature will use: {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={regenerateCoverLetter}>
                  Regenerate
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="coverLetterLength">Length</Label>
                <select
                  id="coverLetterLength"
                  value={coverLetter.length}
                  onChange={(e) => updateCoverLetter('length', e.target.value)}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="short">Short</option>
                  <option value="medium">Medium</option>
                  <option value="long">Long</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="coverLetterContent">Content</Label>
                <Textarea
                  id="coverLetterContent"
                  value={coverLetter.content}
                  onChange={(e) => updateCoverLetter('content', e.target.value)}
                  rows={12}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={isLoading} size="lg">
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? 'Saving Changes...' : 'Save All Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeVersionEdit;