import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { CheckCircle, Crown, ArrowLeft, Zap, AlertTriangle, X, Mail, MessageSquare, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [showDowngradeDialog, setShowDowngradeDialog] = useState(false);
  const [showProDowngradeDialog, setShowProDowngradeDialog] = useState(false);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [isProcessingDowngrade, setIsProcessingDowngrade] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleUpgrade = (tier: 'pro' | 'pro-plus') => {
    // If user is already Pro+ and trying to go to Pro, show downgrade confirmation
    if (user?.subscriptionTier === 'pro-plus' && tier === 'pro') {
      setShowProDowngradeDialog(true);
      return;
    }
    
    navigate('/upgrade', { state: { selectedTier: tier } });
  };

  const getCurrentTierBadge = (tier: string) => {
    if (user?.subscriptionTier === tier) {
      return <Badge className="ml-2 bg-green-100 text-green-800">Current Plan</Badge>;
    }
    return null;
  };

  const handleDowngradeToFree = () => {
    setShowDowngradeDialog(true);
  };

  const handleContactSales = () => {
    // Pre-fill form if user is logged in
    if (user) {
      setContactForm(prev => ({
        ...prev,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email
      }));
    }
    setShowContactDialog(true);
  };

  const handleContactFormChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitContact = async () => {
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      showError('Please fill in all fields');
      return;
    }

    setIsSubmittingContact(true);

    try {
      // Simulate sending contact form
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      showSuccess('Thank you for contacting us! We\'ll get back to you within 24 hours.');
      setShowContactDialog(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      showError('Failed to send message. Please try again.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const confirmDowngrade = async () => {
    if (!user) return;

    setIsProcessingDowngrade(true);

    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Update user subscription in localStorage
      const users = JSON.parse(localStorage.getItem('resumepivot_users') || '[]');
      const updatedUsers = users.map((u: any) => 
        u.id === user.id 
          ? { ...u, subscriptionTier: 'free', lastModifiedDate: new Date().toISOString() }
          : u
      );
      localStorage.setItem('resumepivot_users', JSON.stringify(updatedUsers));
      
      // Update current user session
      const updatedUser = { ...user, subscriptionTier: 'free' };
      localStorage.setItem('resumepivot_user', JSON.stringify(updatedUser));

      // Refresh user data in AuthContext to trigger re-renders
      refreshUser();

      setShowDowngradeDialog(false);
      showSuccess('Successfully downgraded to Free plan. Your existing data is preserved.');
      
      // Redirect to dashboard after successful downgrade
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (error) {
      showError('Failed to downgrade. Please try again or contact support.');
    } finally {
      setIsProcessingDowngrade(false);
    }
  };

  const confirmProDowngrade = () => {
    // Close the dialog and navigate to upgrade page for Pro+ to Pro switch
    setShowProDowngradeDialog(false);
    navigate('/upgrade', { state: { selectedTier: 'pro', isDowngrade: true } });
  };

  const getPremiumBenefitsLost = () => {
    const currentTier = user?.subscriptionTier;
    
    if (currentTier === 'pro') {
      return [
        'Unlimited Resume Versions (limited to 2/month)',
        'Access to 8 Premium Templates',
        'Advanced Version Syncing',
        'Keyword Alignment Analysis',
        'Priority Support',
        'Export Analytics'
      ];
    } else if (currentTier === 'pro-plus') {
      return [
        'Unlimited Resume Versions (limited to 2/month)',
        'Access to 8 Premium Templates',
        'Advanced Version Syncing',
        'Keyword Alignment Analysis',
        'Priority Support',
        'Export Analytics',
        'AI-Powered Content Enhancement',
        'Voice-to-Text Resume Input',
        'Interview Preparation Tools',
        'Advanced Analytics Dashboard',
        'Custom Template Builder',
        'White-label PDF Export'
      ];
    }
    
    return [];
  };

  const getProPlusFeaturesLost = () => {
    return [
      'AI-Powered Content Enhancement',
      'Voice-to-Text Resume Input',
      'Interview Preparation Tools',
      'Advanced Analytics Dashboard',
      'Custom Template Builder',
      'White-label PDF Export'
    ];
  };

  const getButtonText = (tier: 'pro' | 'pro-plus') => {
    if (!user) {
      return tier === 'pro' ? 'Start Pro Trial' : 'Start Pro+ Trial';
    }
    
    const currentTier = user.subscriptionTier;
    
    if (currentTier === 'free') {
      return `Upgrade to ${tier === 'pro' ? 'Pro' : 'Pro+'}`;
    } else if (currentTier === 'pro' && tier === 'pro-plus') {
      return 'Upgrade to Pro+';
    } else if (currentTier === 'pro-plus' && tier === 'pro') {
      return 'Downgrade to Pro';
    }
    
    return `Switch to ${tier === 'pro' ? 'Pro' : 'Pro+'}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">Pricing Plans</h1>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Choose the Perfect Plan for Your Career
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Unlock the full potential of ResumePivot with our flexible pricing options. 
            Start free and upgrade when you need more features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Free Plan */}
          <Card className="border-2 relative">
            <CardHeader>
              <CardTitle className="flex items-center">
                Free
                {getCurrentTierBadge('free')}
              </CardTitle>
              <CardDescription>Perfect for trying out ResumePivot</CardDescription>
              <div className="text-3xl font-bold">$0<span className="text-lg font-normal">/month</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>1 Master Resume</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>2 Resume Versions per month</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>8 Basic Templates</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>PDF Export</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Cover Letter Generation</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Basic Tag Management</span>
                </li>
              </ul>
              {user?.subscriptionTier === 'free' ? (
                <Button className="w-full" variant="outline" disabled>
                  Current Plan
                </Button>
              ) : user?.subscriptionTier ? (
                <Button className="w-full" variant="destructive" onClick={handleDowngradeToFree}>
                  Downgrade to Free
                </Button>
              ) : (
                <Link to="/register" className="block">
                  <Button className="w-full" variant="outline">Get Started Free</Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Pro Plan */}
          <Card className="border-2 border-blue-600 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-600 text-white">Most Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center">
                Pro
                {getCurrentTierBadge('pro')}
              </CardTitle>
              <CardDescription>For active job seekers</CardDescription>
              <div className="text-3xl font-bold">$15<span className="text-lg font-normal">/month</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Everything in Free</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Unlimited Resume Versions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>16 Total Templates (8 Premium)</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Advanced Version Syncing</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Keyword Alignment Analysis</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Priority Support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Export Analytics</span>
                </li>
              </ul>
              {user?.subscriptionTier === 'pro' ? (
                <Button className="w-full" disabled>
                  Current Plan
                </Button>
              ) : (
                <Button 
                  className="w-full" 
                  onClick={() => handleUpgrade('pro')}
                  variant={user?.subscriptionTier === 'pro-plus' ? 'destructive' : 'default'}
                >
                  {getButtonText('pro')}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Pro+ Plan */}
          <Card className="border-2 relative">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Crown className="h-5 w-5 mr-2 text-purple-600" />
                Pro+
                {getCurrentTierBadge('pro-plus')}
              </CardTitle>
              <CardDescription>For power users and professionals</CardDescription>
              <div className="text-3xl font-bold">$25<span className="text-lg font-normal">/month</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                  <span>Everything in Pro</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>AI-Powered Content Enhancement</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>Voice-to-Text Resume Input</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>Interview Preparation Tools</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>Advanced Analytics Dashboard</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>Custom Template Builder</span>
                </li>
                <li className="flex items-center">
                  <Zap className="h-4 w-4 text-purple-600 mr-3" />
                  <span>White-label PDF Export</span>
                </li>
              </ul>
              {user?.subscriptionTier === 'pro-plus' ? (
                <Button className="w-full" disabled>
                  Current Plan
                </Button>
              ) : (
                <Button className="w-full" variant="outline" onClick={() => handleUpgrade('pro-plus')}>
                  {getButtonText('pro-plus')}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, 
                and you'll be charged or credited proportionally.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">What happens to my data if I downgrade?</h4>
              <p className="text-gray-600">
                Your data is always safe. If you downgrade, you'll keep all your existing resume versions, 
                but you may be limited in creating new ones based on your plan limits.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer refunds?</h4>
              <p className="text-gray-600">
                We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, 
                contact our support team for a full refund.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Is my data secure?</h4>
              <p className="text-gray-600">
                Absolutely. We use enterprise-grade security measures to protect your personal information 
                and resume data. All data is encrypted both in transit and at rest.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section - Now Functional */}
        <div className="text-center mt-12 bg-blue-600 rounded-lg p-8 text-white">
          {user ? (
            // Logged in user - personalized CTA
            <>
              <h3 className="text-2xl font-bold mb-4">
                Ready to {user.subscriptionTier === 'free' ? 'Unlock Premium Features' : 'Maximize Your Job Search'}?
              </h3>
              <p className="text-lg mb-6 opacity-90">
                {user.subscriptionTier === 'free' 
                  ? 'Upgrade to Pro or Pro+ to access unlimited resume versions and premium templates'
                  : 'You\'re all set! Head back to your dashboard to create amazing resumes'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user.subscriptionTier === 'free' ? (
                  <>
                    <Button size="lg" variant="secondary" onClick={() => handleUpgrade('pro')}>
                      <Crown className="mr-2 h-4 w-4" />
                      Upgrade to Pro
                    </Button>
                    <Button size="lg" variant="outline" className="text-blue-600 bg-white hover:bg-gray-50" onClick={handleContactSales}>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contact Support
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" variant="secondary" onClick={() => navigate('/dashboard')}>
                      <ArrowRight className="mr-2 h-4 w-4" />
                      Go to Dashboard
                    </Button>
                    <Button size="lg" variant="outline" className="text-blue-600 bg-white hover:bg-gray-50" onClick={handleContactSales}>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contact Support
                    </Button>
                  </>
                )}
              </div>
            </>
          ) : (
            // Not logged in - general CTA
            <>
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Job Search?</h3>
              <p className="text-lg mb-6 opacity-90">
                Join thousands of professionals who've streamlined their application process with ResumePivot
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button size="lg" variant="secondary">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Start Free Trial
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-blue-600 bg-white hover:bg-gray-50" onClick={handleContactSales}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contact Sales
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Contact Sales Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              Contact Our Team
            </DialogTitle>
            <DialogDescription>
              Have questions about our plans or need help? We're here to assist you!
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactName">Name</Label>
              <Input
                id="contactName"
                value={contactForm.name}
                onChange={(e) => handleContactFormChange('name', e.target.value)}
                placeholder="Your full name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={contactForm.email}
                onChange={(e) => handleContactFormChange('email', e.target.value)}
                placeholder="your.email@example.com"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactSubject">Subject</Label>
              <Input
                id="contactSubject"
                value={contactForm.subject}
                onChange={(e) => handleContactFormChange('subject', e.target.value)}
                placeholder="What can we help you with?"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactMessage">Message</Label>
              <Textarea
                id="contactMessage"
                value={contactForm.message}
                onChange={(e) => handleContactFormChange('message', e.target.value)}
                placeholder="Tell us more about your question or request..."
                rows={4}
              />
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowContactDialog(false)}
              disabled={isSubmittingContact}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitContact}
              disabled={isSubmittingContact}
              className="w-full sm:w-auto"
            >
              {isSubmittingContact ? 'Sending...' : 'Send Message'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Downgrade to Free Confirmation Dialog */}
      <Dialog open={showDowngradeDialog} onOpenChange={setShowDowngradeDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center text-red-600">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Confirm Downgrade to Free
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to downgrade to the Free plan? You will lose access to the following premium benefits:
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <Alert className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Your existing data will be preserved</strong>, but you'll lose access to premium features and be limited to free tier restrictions.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900 mb-2">You will lose access to:</h4>
              <ul className="space-y-1 text-sm">
                {getPremiumBenefitsLost().map((benefit, index) => (
                  <li key={index} className="flex items-center text-red-600">
                    <X className="h-3 w-3 mr-2 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowDowngradeDialog(false)}
              disabled={isProcessingDowngrade}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmDowngrade}
              disabled={isProcessingDowngrade}
              className="w-full sm:w-auto"
            >
              {isProcessingDowngrade ? 'Processing...' : 'Yes, Downgrade to Free'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Downgrade from Pro+ to Pro Confirmation Dialog */}
      <Dialog open={showProDowngradeDialog} onOpenChange={setShowProDowngradeDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center text-orange-600">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Confirm Downgrade to Pro
            </DialogTitle>
            <DialogDescription>
              You're switching from Pro+ to Pro. You will lose access to the following Pro+ exclusive features:
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <Alert className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Your data will be preserved</strong>, but you'll lose access to Pro+ exclusive features. You'll keep all Pro features.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900 mb-2">You will lose access to these Pro+ features:</h4>
              <ul className="space-y-1 text-sm">
                {getProPlusFeaturesLost().map((feature, index) => (
                  <li key={index} className="flex items-center text-orange-600">
                    <X className="h-3 w-3 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowProDowngradeDialog(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmProDowngrade}
              className="w-full sm:w-auto"
            >
              Continue to Payment Page
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Pricing;