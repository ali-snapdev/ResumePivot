import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Sparkles, 
  Users, 
  Download,
  ArrowRight,
  CheckCircle,
  Target,
  Zap,
  Crown,
  Star,
  TrendingUp,
  Shield
} from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 animate-fade-in">
              <div className="relative">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ResumePivot
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/pricing">
                <Button variant="ghost" className="hover:bg-blue-50 transition-colors">Pricing</Button>
              </Link>
              <Link to="/login">
                <Button variant="ghost" className="hover:bg-blue-50 transition-colors">Sign In</Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-fade-in-up">
            <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-blue-200 px-4 py-2 text-sm font-medium hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-4 h-4 mr-2 animate-spin-slow" />
              AI-Powered Resume Tailoring
            </Badge>
          </div>
          
          <div className="animate-fade-in-up delay-200">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Tailor Your Resume for
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x"> Every Job</span>
            </h1>
          </div>
          
          <div className="animate-fade-in-up delay-400">
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your master resume into job-specific versions in minutes. 
              Perfect for experienced professionals applying to multiple role types.
            </p>
          </div>
          
          <div className="animate-fade-in-up delay-600">
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl px-8 py-4 text-lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-gray-300 hover:border-blue-300 hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 px-8 py-4 text-lg">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>

          {/* Social Proof */}
          <div className="animate-fade-in-up delay-800">
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500 mb-8">
              <div className="flex items-center">
                <div className="flex -space-x-2 mr-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-2 border-white"></div>
                </div>
                <span>2,500+ professionals</span>
              </div>
              <div className="flex items-center">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span>4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Everything You Need to Land Your Next Role
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Streamline your job application process with intelligent resume management
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: "Master Resume Management",
                description: "Upload and manage your comprehensive resume with all experiences and skills",
                color: "from-blue-500 to-blue-600",
                delay: "delay-100"
              },
              {
                icon: Target,
                title: "Intelligent Tagging",
                description: "Auto-tag experiences by functional role and industry domain for smart filtering",
                color: "from-green-500 to-green-600",
                delay: "delay-200"
              },
              {
                icon: Zap,
                title: "Job-Specific Generation",
                description: "Generate tailored resumes with relevant experiences and role-specific summaries",
                color: "from-purple-500 to-purple-600",
                delay: "delay-300"
              },
              {
                icon: Users,
                title: "Version Management",
                description: "Keep track of multiple resume versions with smart syncing capabilities",
                color: "from-orange-500 to-orange-600",
                delay: "delay-400"
              },
              {
                icon: Sparkles,
                title: "Cover Letter Generation",
                description: "Generate matching cover letters with configurable length and custom questions",
                color: "from-red-500 to-red-600",
                delay: "delay-500"
              },
              {
                icon: Download,
                title: "PDF Export",
                description: "Download professional PDF packages with resume and cover letter",
                color: "from-cyan-500 to-cyan-600",
                delay: "delay-600"
              }
            ].map((feature, index) => (
              <Card key={index} className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up ${feature.delay} group`}>
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How ResumePivot Works
            </h2>
            <p className="text-lg text-gray-600">
              From master resume to job-specific application in 4 simple steps
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                step: 1,
                title: "Upload Your Master Resume",
                description: "Upload your comprehensive resume or create one from scratch. Our system parses and structures your content.",
                color: "from-blue-500 to-blue-600"
              },
              {
                step: 2,
                title: "Auto-Tag Your Experiences",
                description: "AI automatically tags your experiences by functional role and industry domain. Review and adjust as needed.",
                color: "from-green-500 to-green-600"
              },
              {
                step: 3,
                title: "Analyze Job Descriptions",
                description: "Paste any job description and our AI extracts key requirements to filter your most relevant experiences.",
                color: "from-purple-500 to-purple-600"
              },
              {
                step: 4,
                title: "Generate & Download",
                description: "Get a tailored resume with role-specific summary, matching cover letter, and professional PDF export.",
                color: "from-orange-500 to-orange-600"
              }
            ].map((step, index) => (
              <div key={index} className={`flex items-start space-x-6 animate-fade-in-up delay-${(index + 1) * 200}`}>
                <div className={`w-12 h-12 bg-gradient-to-r ${step.color} text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg flex-shrink-0`}>
                  {step.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Start free, upgrade when you need more
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Free",
                price: "$0",
                description: "Perfect for trying out ResumePivot",
                features: ["1 Master Resume", "2 Resume Versions/month", "Basic Templates"],
                cta: "Get Started",
                popular: false,
                delay: "delay-100"
              },
              {
                name: "Pro",
                price: "$15",
                description: "For active job seekers",
                features: ["Unlimited Resume Versions", "Full Template Gallery", "Version Syncing"],
                cta: "Start Pro Trial",
                popular: true,
                delay: "delay-200"
              },
              {
                name: "Pro+",
                price: "$25",
                description: "For power users",
                features: ["Everything in Pro", "AI Enhancement", "Interview Prep"],
                cta: "Start Pro+ Trial",
                popular: false,
                delay: "delay-300"
              }
            ].map((plan, index) => (
              <Card key={index} className={`border-2 ${plan.popular ? 'border-blue-600 relative' : 'border-gray-200'} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up ${plan.delay}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center">
                    {plan.name}
                    {plan.name === "Pro+" && <Crown className="w-5 h-5 ml-2 text-purple-600" />}
                  </CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="text-4xl font-bold">
                    {plan.price}<span className="text-lg font-normal">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/register" className="block">
                    <Button className={`w-full ${plan.popular ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : ''} transform hover:scale-105 transition-all duration-200`}>
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12 animate-fade-in-up delay-400">
            <Link to="/pricing">
              <Button variant="outline" size="lg" className="border-2 border-gray-300 hover:border-blue-300 hover:bg-blue-50 transform hover:scale-105 transition-all duration-200">
                View Full Pricing Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Job Search?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who've streamlined their application process
            </p>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl px-8 py-4 text-lg font-semibold">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <FileText className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                ResumePivot
              </span>
            </div>
            <p className="text-gray-400 mb-8">
              © 2024 ResumePivot. All rights reserved. Built with ❤️ for job seekers.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                <span>2,500+ Users</span>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-2 text-yellow-400" />
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-800 { animation-delay: 0.8s; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  );
};

export default Index;