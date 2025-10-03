import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { MasterResume, ResumeVersion, WorkExperience } from '@/types';
import { analyzeJobDescription, generateCoverLetter, ALL_TAGS, RESUME_TEMPLATES } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Sparkles, FileText, Briefcase, Tag as TagIcon } from 'lucide-react';
import TemplateSelector from '@/components/TemplateSelector';

const CreateVersion = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    targetRole: '',
    targetCompany: '',
    jobDescription: ''
  });
  const [analysis, setAnalysis] = useState<{
    functionalRole: string;
    industryDomain: string;
    requiredSkills: string[];
  } | null>(null);
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [generatedTagline, setGeneratedTagline] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState(RESUME_TEMPLATES[0].id);

  useEffect(() => {
    if (user) {
      const savedMasterResume = localStorage.getItem(`master_resume_${user.id}`);
      if (savedMasterResume) {
        setMasterResume(JSON.parse(savedMasterResume));
      } else {
        showError('Please create a master resume first');
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleAnalyzeJob = () => {
    if (!formData.jobDescription.trim()) {
      showError('Please enter a job description');
      return;
    }

    const jobAnalysis = analyzeJobDescription(formData.jobDescription);
    setAnalysis(jobAnalysis);
    
    // Auto-select relevant experiences based on tags
    if (masterResume) {
      const relevantExperiences = masterResume.workExperiences.filter(exp =>
        exp.tags.some(tag => 
          tag.value === jobAnalysis.functionalRole || 
          tag.value === jobAnalysis.industryDomain
        )
      ).map(exp => exp.id);
      
      setSelectedExperiences(relevantExperiences);
      
      // Auto-select relevant skills
      const relevantSkills = masterResume.skills.filter(skill =>
        jobAnalysis.requiredSkills.some(reqSkill => 
          skill.toLowerCase().includes(reqSkill.toLowerCase()) ||
          reqSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      
      setSelectedSkills(relevantSkills);
      
      // Generate summary and tagline
      generateSummaryAndTagline(jobAnalysis, relevantExperiences);
    }
    
    setStep(2);
    showSuccess('Job description analyzed successfully!');
  };

  const generateSummaryAndTagline = (jobAnalysis: any, experienceIds: string[]) => {
    if (!masterResume) return;
    
    const selectedExps = masterResume.workExperiences.filter(exp => experienceIds.includes(exp.id));
    const totalYears = selectedExps.length * 2; // Rough estimate
    
    const summary = `Experienced ${jobAnalysis.functionalRole.toLowerCase()} with ${totalYears}+ years in ${jobAnalysis.industryDomain.toLowerCase()}. Proven track record of driving growth, leading cross-functional teams, and delivering measurable results. Expertise in ${jobAnalysis.requiredSkills.slice(0, 3).join(', ').toLowerCase()}.`;
    
    const tagline = `${jobAnalysis.functionalRole} • ${jobAnalysis.industryDomain} Expert`;
    
    setGeneratedSummary(summary);
    setGeneratedTagline(tagline);
  };

  const handleExperienceToggle = (experienceId: string) => {
    setSelectedExperiences(prev => 
      prev.includes(experienceId)
        ? prev.filter(id => id !== experienceId)
        : [...prev, experienceId]
    );
  };

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleCreateVersion = () => {
    if (!formData.name.trim()) {
      showError('Please enter a name for this resume version');
      return;
    }

    if (!user || !masterResume || !analysis) return;

    const newVersion: ResumeVersion = {
      id: Date.now().toString(),
      userId: user.id,
      masterResumeId: masterResume.id,
      name: formData.name,
      targetRole: formData.targetRole || analysis.functionalRole,
      targetCompany: formData.targetCompany,
      summary: generatedSummary,
      tagline: generatedTagline,
      selectedExperiences,
      selectedSkills,
      jobDescription: formData.jobDescription,
      templateId: selectedTemplateId,
      createdDate: new Date().toISOString(),
      lastModifiedDate: new Date().toISOString(),
      syncStatus: 'synced'
    };

    // Save resume version
    const existingVersions = JSON.parse(localStorage.getItem(`resume_versions_${user.id}`) || '[]');
    const updatedVersions = [...existingVersions, newVersion];
    localStorage.setItem(`resume_versions_${user.id}`, JSON.stringify(updatedVersions));

    // Generate and save cover letter
    const coverLetter = generateCoverLetter(newVersion, formData.jobDescription, masterResume);
    const coverLetterData = {
      id: Date.now().toString(),
      userId: user.id,
      resumeVersionId: newVersion.id,
      content: coverLetter,
      length: 'medium' as const,
      customQuestions: [],
      createdDate: new Date().toISOString(),
      lastModifiedDate: new Date().toISOString()
    };

    const existingCoverLetters = JSON.parse(localStorage.getItem(`cover_letters_${user.id}`) || '[]');
    const updatedCoverLetters = [...existingCoverLetters, coverLetterData];
    localStorage.setItem(`cover_letters_${user.id}`, JSON.stringify(updatedCoverLetters));

    showSuccess('Resume version created successfully!');
    navigate('/dashboard');
  };

  const getTagColor = (tagValue: string) => {
    const tag = ALL_TAGS.find(t => t.value === tagValue);
    return tag?.color || 'bg-gray-100 text-gray-800';
  };

  if (!masterResume) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">Create Resume Version</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="ml-2 font-medium">Job Analysis</span>
            </div>
            <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="ml-2 font-medium">Content & Template</span>
            </div>
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sparkles className="mr-2 h-5 w-5" />
                Job Description Analysis
              </CardTitle>
              <CardDescription>
                Paste the job description to automatically identify relevant experiences and skills
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Version Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Product Manager - TechCorp"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetRole">Target Role</Label>
                  <Input
                    id="targetRole"
                    value={formData.targetRole}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetRole: e.target.value }))}
                    placeholder="e.g., Senior Product Manager"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="targetCompany">Target Company (Optional)</Label>
                <Input
                  id="targetCompany"
                  value={formData.targetCompany}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetCompany: e.target.value }))}
                  placeholder="e.g., TechCorp Inc."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobDescription">Job Description *</Label>
                <Textarea
                  id="jobDescription"
                  value={formData.jobDescription}
                  onChange={(e) => setFormData(prev => ({ ...prev, jobDescription: e.target.value }))}
                  placeholder="Paste the complete job description here..."
                  rows={8}
                />
              </div>

              <Button onClick={handleAnalyzeJob} className="w-full">
                <Sparkles className="mr-2 h-4 w-4" />
                Analyze Job & Generate Resume
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 2 && analysis && (
          <div className="space-y-6">
            {/* Analysis Results */}
            <Card>
              <CardHeader>
                <CardTitle>Job Analysis Results</CardTitle>
                <CardDescription>
                  We've identified the following requirements from the job description
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Functional Role</Label>
                    <Badge className={`mt-1 ${getTagColor(analysis.functionalRole)}`}>
                      {analysis.functionalRole}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Industry Domain</Label>
                    <Badge className={`mt-1 ${getTagColor(analysis.industryDomain)}`}>
                      {analysis.industryDomain}
                    </Badge>
                  </div>
                </div>
                <div className="mt-4">
                  <Label className="text-sm font-medium text-gray-600">Key Skills Required</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {analysis.requiredSkills.map((skill, index) => (
                      <Badge key={index} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Template Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Choose Template</CardTitle>
                <CardDescription>
                  Select a template for your resume design
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TemplateSelector
                  selectedTemplateId={selectedTemplateId}
                  onTemplateSelect={setSelectedTemplateId}
                  userTier={user?.subscriptionTier || 'free'}
                />
              </CardContent>
            </Card>

            {/* Generated Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Generated Summary & Tagline</CardTitle>
                <CardDescription>
                  AI-generated content based on your experience and the job requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    value={generatedSummary}
                    onChange={(e) => setGeneratedSummary(e.target.value)}
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="tagline">Tagline (4-5 words)</Label>
                  <Input
                    id="tagline"
                    value={generatedTagline}
                    onChange={(e) => setGeneratedTagline(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Experience Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Select Relevant Experiences
                </CardTitle>
                <CardDescription>
                  Choose which work experiences to include in this resume version
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {masterResume.workExperiences.map((experience) => (
                    <div key={experience.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <Checkbox
                        id={experience.id}
                        checked={selectedExperiences.includes(experience.id)}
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
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TagIcon className="mr-2 h-5 w-5" />
                  Select Relevant Skills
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
                        checked={selectedSkills.includes(skill)}
                        onCheckedChange={() => handleSkillToggle(skill)}
                      />
                      <Label htmlFor={skill} className="text-sm">{skill}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Job Analysis
              </Button>
              <Button onClick={handleCreateVersion}>
                <FileText className="mr-2 h-4 w-4" />
                Create Resume Version
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateVersion;