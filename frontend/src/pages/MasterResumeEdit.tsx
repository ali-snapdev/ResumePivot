import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MasterResume, WorkExperience, Education, Tag } from '@/types';
import { ALL_TAGS } from '@/utils/mockData';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Save, Plus, Trash2, Tag as TagIcon } from 'lucide-react';

const MasterResumeEdit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      const savedMasterResume = localStorage.getItem(`master_resume_${user.id}`);
      if (savedMasterResume) {
        setMasterResume(JSON.parse(savedMasterResume));
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleSave = async () => {
    if (!masterResume || !user) return;

    setIsLoading(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const updatedResume = {
      ...masterResume,
      lastModifiedDate: new Date().toISOString()
    };

    localStorage.setItem(`master_resume_${user.id}`, JSON.stringify(updatedResume));
    setMasterResume(updatedResume);
    
    setIsLoading(false);
    showSuccess('Master resume updated successfully!');
  };

  const updatePersonalInfo = (field: string, value: string) => {
    if (!masterResume) return;
    setMasterResume({
      ...masterResume,
      personalInfo: {
        ...masterResume.personalInfo,
        [field]: value
      }
    });
  };

  const addWorkExperience = () => {
    if (!masterResume) return;
    const newExperience: WorkExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      achievements: [],
      tags: []
    };
    setMasterResume({
      ...masterResume,
      workExperiences: [...masterResume.workExperiences, newExperience]
    });
  };

  const updateWorkExperience = (index: number, field: string, value: any) => {
    if (!masterResume) return;
    const updatedExperiences = [...masterResume.workExperiences];
    updatedExperiences[index] = {
      ...updatedExperiences[index],
      [field]: value
    };
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const removeWorkExperience = (index: number) => {
    if (!masterResume) return;
    const updatedExperiences = masterResume.workExperiences.filter((_, i) => i !== index);
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const addAchievement = (expIndex: number) => {
    if (!masterResume) return;
    const updatedExperiences = [...masterResume.workExperiences];
    updatedExperiences[expIndex].achievements.push('');
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const updateAchievement = (expIndex: number, achIndex: number, value: string) => {
    if (!masterResume) return;
    const updatedExperiences = [...masterResume.workExperiences];
    updatedExperiences[expIndex].achievements[achIndex] = value;
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const removeAchievement = (expIndex: number, achIndex: number) => {
    if (!masterResume) return;
    const updatedExperiences = [...masterResume.workExperiences];
    updatedExperiences[expIndex].achievements = updatedExperiences[expIndex].achievements.filter((_, i) => i !== achIndex);
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const toggleTag = (expIndex: number, tag: Tag) => {
    if (!masterResume) return;
    const updatedExperiences = [...masterResume.workExperiences];
    const experience = updatedExperiences[expIndex];
    const tagExists = experience.tags.some(t => t.id === tag.id);
    
    if (tagExists) {
      experience.tags = experience.tags.filter(t => t.id !== tag.id);
    } else {
      experience.tags = [...experience.tags, tag];
    }
    
    setMasterResume({
      ...masterResume,
      workExperiences: updatedExperiences
    });
  };

  const addEducation = () => {
    if (!masterResume) return;
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      graduationDate: '',
      gpa: ''
    };
    setMasterResume({
      ...masterResume,
      education: [...masterResume.education, newEducation]
    });
  };

  const updateEducation = (index: number, field: string, value: string) => {
    if (!masterResume) return;
    const updatedEducation = [...masterResume.education];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value
    };
    setMasterResume({
      ...masterResume,
      education: updatedEducation
    });
  };

  const removeEducation = (index: number) => {
    if (!masterResume) return;
    const updatedEducation = masterResume.education.filter((_, i) => i !== index);
    setMasterResume({
      ...masterResume,
      education: updatedEducation
    });
  };

  const updateSkills = (skillsText: string) => {
    if (!masterResume) return;
    const skillsArray = skillsText.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0);
    setMasterResume({
      ...masterResume,
      skills: skillsArray
    });
  };

  const updateCertifications = (certsText: string) => {
    if (!masterResume) return;
    const certsArray = certsText.split('\n').map(cert => cert.trim()).filter(cert => cert.length > 0);
    setMasterResume({
      ...masterResume,
      certifications: certsArray
    });
  };

  if (!masterResume) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate('/master-resume/view')} className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to View
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Edit Master Resume</h1>
            </div>
            <Button onClick={handleSave} disabled={isLoading}>
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Personal Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your contact details and basic information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={masterResume.personalInfo.firstName}
                  onChange={(e) => updatePersonalInfo('firstName', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={masterResume.personalInfo.lastName}
                  onChange={(e) => updatePersonalInfo('lastName', e.target.value)}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={masterResume.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={masterResume.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={masterResume.personalInfo.location}
                onChange={(e) => updatePersonalInfo('location', e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="linkedIn">LinkedIn (Optional)</Label>
                <Input
                  id="linkedIn"
                  value={masterResume.personalInfo.linkedIn || ''}
                  onChange={(e) => updatePersonalInfo('linkedIn', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                  id="website"
                  value={masterResume.personalInfo.website || ''}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Work Experience</CardTitle>
                <CardDescription>Add and edit your professional experience</CardDescription>
              </div>
              <Button onClick={addWorkExperience} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {masterResume.workExperiences.map((experience, index) => (
                <div key={experience.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">Experience {index + 1}</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeWorkExperience(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Position</Label>
                        <Input
                          value={experience.position}
                          onChange={(e) => updateWorkExperience(index, 'position', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input
                          value={experience.company}
                          onChange={(e) => updateWorkExperience(index, 'company', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Input
                          type="month"
                          value={experience.startDate}
                          onChange={(e) => updateWorkExperience(index, 'startDate', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Date (Leave empty if current)</Label>
                        <Input
                          type="month"
                          value={experience.endDate}
                          onChange={(e) => updateWorkExperience(index, 'endDate', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea
                        value={experience.description}
                        onChange={(e) => updateWorkExperience(index, 'description', e.target.value)}
                        rows={3}
                      />
                    </div>
                    
                    {/* Tags */}
                    <div className="space-y-2">
                      <Label className="flex items-center">
                        <TagIcon className="h-4 w-4 mr-2" />
                        Tags
                      </Label>
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm text-gray-600">Functional Roles</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {ALL_TAGS.filter(tag => tag.type === 'functional_role').map((tag) => (
                              <Badge
                                key={tag.id}
                                className={`cursor-pointer ${
                                  experience.tags.some(t => t.id === tag.id) 
                                    ? tag.color 
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                                onClick={() => toggleTag(index, tag)}
                              >
                                {tag.value}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">Industry Domains</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {ALL_TAGS.filter(tag => tag.type === 'industry_domain').map((tag) => (
                              <Badge
                                key={tag.id}
                                className={`cursor-pointer ${
                                  experience.tags.some(t => t.id === tag.id) 
                                    ? tag.color 
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                                onClick={() => toggleTag(index, tag)}
                              >
                                {tag.value}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Achievements */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Key Achievements</Label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addAchievement(index)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Achievement
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {experience.achievements.map((achievement, achIndex) => (
                          <div key={achIndex} className="flex items-center space-x-2">
                            <Input
                              value={achievement}
                              onChange={(e) => updateAchievement(index, achIndex, e.target.value)}
                              placeholder="Describe a key achievement..."
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeAchievement(index, achIndex)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Education</CardTitle>
                <CardDescription>Add your educational background</CardDescription>
              </div>
              <Button onClick={addEducation} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Education
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {masterResume.education.map((edu, index) => (
                <div key={edu.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">Education {index + 1}</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeEducation(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Institution</Label>
                      <Input
                        value={edu.institution}
                        onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Degree</Label>
                        <Input
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Field of Study</Label>
                        <Input
                          value={edu.field}
                          onChange={(e) => updateEducation(index, 'field', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Graduation Date</Label>
                        <Input
                          type="month"
                          value={edu.graduationDate}
                          onChange={(e) => updateEducation(index, 'graduationDate', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>GPA (Optional)</Label>
                        <Input
                          value={edu.gpa || ''}
                          onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Skills</CardTitle>
            <CardDescription>Enter your skills separated by commas</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={masterResume.skills.join(', ')}
              onChange={(e) => updateSkills(e.target.value)}
              placeholder="Product Strategy, Data Analysis, Cross-functional Leadership..."
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
            <CardDescription>Enter each certification on a new line</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={masterResume.certifications.join('\n')}
              onChange={(e) => updateCertifications(e.target.value)}
              placeholder="Certified Scrum Product Owner (CSPO)&#10;Google Analytics Certified&#10;AWS Cloud Practitioner"
              rows={4}
            />
          </CardContent>
        </Card>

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

export default MasterResumeEdit;