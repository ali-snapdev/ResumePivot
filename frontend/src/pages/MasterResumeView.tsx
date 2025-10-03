import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MasterResume } from '@/types';
import { ArrowLeft, Edit, Mail, Phone, MapPin, Globe, Linkedin, Calendar, GraduationCap, Award, Briefcase } from 'lucide-react';

const MasterResumeView = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [masterResume, setMasterResume] = useState<MasterResume | null>(null);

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

  if (!masterResume) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Master Resume</h1>
            </div>
            <Button onClick={() => navigate('/master-resume/edit')}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Resume
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Personal Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl">
              {masterResume.personalInfo.firstName} {masterResume.personalInfo.lastName}
            </CardTitle>
            <CardDescription className="text-lg">Professional Profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <span>{masterResume.personalInfo.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span>{masterResume.personalInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span>{masterResume.personalInfo.location}</span>
              </div>
              {masterResume.personalInfo.linkedIn && (
                <div className="flex items-center space-x-2">
                  <Linkedin className="h-4 w-4 text-gray-500" />
                  <span>{masterResume.personalInfo.linkedIn}</span>
                </div>
              )}
              {masterResume.personalInfo.website && (
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-gray-500" />
                  <span>{masterResume.personalInfo.website}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="mr-2 h-5 w-5" />
              Work Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {masterResume.workExperiences.map((experience, index) => (
                <div key={experience.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{experience.position}</h3>
                      <p className="text-gray-600 font-medium">{experience.company}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-500">
                          {new Date(experience.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                          {experience.endDate ? new Date(experience.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 ml-4">
                      {experience.tags.map((tag) => (
                        <Badge key={tag.id} className={`text-xs ${tag.color}`}>
                          {tag.value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mt-2">{experience.description}</p>
                  {experience.achievements.length > 0 && (
                    <div className="mt-3">
                      <h4 className="font-medium text-gray-900 mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {experience.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="text-gray-700">{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {index < masterResume.workExperiences.length - 1 && <Separator className="mt-6" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="mr-2 h-5 w-5" />
              Education
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {masterResume.education.map((edu, index) => (
                <div key={edu.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{edu.degree} in {edu.field}</h3>
                      <p className="text-gray-600 font-medium">{edu.institution}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">
                            {new Date(edu.graduationDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        {edu.gpa && (
                          <span className="text-sm text-gray-500">GPA: {edu.gpa}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {index < masterResume.education.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {masterResume.skills.map((skill, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Certifications */}
        {masterResume.certifications.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="mr-2 h-5 w-5" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {masterResume.certifications.map((cert, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-gray-400" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Resume Metadata */}
        <Card>
          <CardHeader>
            <CardTitle>Resume Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Created:</span> {new Date(masterResume.createdDate).toLocaleDateString()}
              </div>
              <div>
                <span className="font-medium">Last Modified:</span> {new Date(masterResume.lastModifiedDate).toLocaleDateString()}
              </div>
              <div>
                <span className="font-medium">Parsing Status:</span> 
                <Badge variant={masterResume.parsingStatus === 'completed' ? 'default' : 'secondary'} className="ml-2">
                  {masterResume.parsingStatus}
                </Badge>
              </div>
              <div>
                <span className="font-medium">Total Experiences:</span> {masterResume.workExperiences.length}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MasterResumeView;