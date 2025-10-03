import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Crown, CreditCard, Shield, CheckCircle, Zap, Info, TrendingDown } from 'lucide-react';

const Upgrade = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTier, setSelectedTier] = useState<'pro' | 'pro-plus'>('pro');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingEmail: ''
  });

  // Check if user is already on a paid plan
  const isExistingPaidUser = user?.subscriptionTier === 'pro' || user?.subscriptionTier === 'pro-plus';
  const isUpgradeFromPro = user?.subscriptionTier === 'pro' && selectedTier === 'pro-plus';
  const isDowngradeFromProPlus = user?.subscriptionTier === 'pro-plus' && selectedTier === 'pro';
  const isDowngrade = location.state?.isDowngrade || false;

  useEffect(() => {
    // Get selected tier from navigation state
    if (location.state?.selectedTier) {
      setSelectedTier(location.state.selectedTier);
    }
    
    // Pre-fill email if user is logged in
    if (user?.email) {
      setPaymentData(prev => ({ ...prev, billingEmail: user.email }));
    }
  }, [location.state, user]);

  const planDetails = {
    pro: {
      name: 'Pro',
      price: 15,
      features: [
        'Unlimited Resume Versions',
        '16 Total Templates (8 Premium)',
        'Advanced Version Syncing',
        'Keyword Alignment Analysis',
        'Priority Support',
        'Export Analytics'
      ]
    },
    'pro-plus': {
      name: 'Pro+',
      price: 25,
      features: [
        'Everything in Pro',
        'AI-Powered Content Enhancement',
        'Voice-to-Text Resume Input',
        'Interview Preparation Tools',
        'Advanced Analytics Dashboard',
        'Custom Template Builder',
        'White-label PDF Export'
      ]
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setPaymentData(prev => ({ ...prev, [field]: value }));
  };

  const handleUpgrade = async () => {
    if (!user) {
      showError('Please log in to upgrade your account');
      navigate('/login');
      return;
    }

    // For existing paid users upgrading/downgrading, skip payment validation
    if (!isUpgradeFromPro && !isDowngradeFromProPlus) {
      // Basic validation for new payment
      if (!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName) {
        showError('Please fill in all payment details');
        return;
      }
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Update user subscription in localStorage
      const users = JSON.parse(localStorage.getItem('resumepivot_users') || '[]');
      const updatedUsers = users.map((u: any) => 
        u.id === user.id 
          ? { ...u, subscriptionTier: selectedTier, lastModifiedDate: new Date().toISOString() }
          : u
      );
      localStorage.setItem('resumepivot_users', JSON.stringify(updatedUsers));
      
      // Update current user session
      const updatedUser = { ...user, subscriptionTier: selectedTier };
      localStorage.setItem('resumepivot_user', JSON.stringify(updatedUser));

      // Refresh user data in AuthContext to trigger re-renders
      refreshUser();

      const actionText = isDowngradeFromProPlus ? 'switched' : isUpgradeFromPro ? 'upgraded' : 'subscribed';
      showSuccess(`Successfully ${actionText} to ${planDetails[selectedTier].name}! ${isDowngradeFromProPlus ? 'Pro+ features have been disabled.' : 'Welcome to premium features.'}`);
      
      // Redirect to dashboard after successful upgrade
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (error) {
      showError('Payment failed. Please try again or contact support.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-4">Login Required</h2>
            <p className="text-gray-600 mb-6">Please log in to upgrade your account.</p>
            <Button onClick={() => navigate('/login')}>
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentPlan = planDetails[selectedTier];
  const priceDifference = isUpgradeFromPro 
    ? currentPlan.price - planDetails.pro.price 
    : isDowngradeFromProPlus 
    ? currentPlan.price - planDetails['pro-plus'].price 
    : currentPlan.price;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={() => navigate('/pricing')} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Pricing
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">
              {isDowngradeFromProPlus 
                ? `Switch to ${currentPlan.name}` 
                : isUpgradeFromPro 
                ? `Upgrade to ${currentPlan.name}` 
                : `Subscribe to ${currentPlan.name}`
              }
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Plan Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {selectedTier === 'pro-plus' && <Crown className="h-5 w-5 mr-2 text-purple-600" />}
                {isDowngradeFromProPlus && <TrendingDown className="h-5 w-5 mr-2 text-orange-600" />}
                {currentPlan.name} Plan
              </CardTitle>
              <CardDescription>
                {isDowngradeFromProPlus 
                  ? `You're switching from Pro+ to ${currentPlan.name}`
                  : isUpgradeFromPro 
                  ? `You're upgrading from Pro to ${currentPlan.name}`
                  : `You're subscribing to ${currentPlan.name} from ${user.subscriptionTier?.toUpperCase() || 'FREE'}`
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="text-3xl font-bold mb-2">
                  ${currentPlan.price}<span className="text-lg font-normal">/month</span>
                </div>
                {(isUpgradeFromPro || isDowngradeFromProPlus) && (
                  <div className={`text-sm ${isDowngradeFromProPlus ? 'text-green-600' : 'text-gray-600'}`}>
                    {isDowngradeFromProPlus ? 'Credit' : 'Additional'} ${Math.abs(priceDifference)}/month {isDowngradeFromProPlus ? 'from' : 'to'} your current {isDowngradeFromProPlus ? 'Pro+' : 'Pro'} plan
                  </div>
                )}
                <p className="text-sm text-gray-600">Billed monthly, cancel anytime</p>
              </div>

              <div className="space-y-2 mb-6">
                <h4 className="font-semibold text-gray-900">What's included:</h4>
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    {feature.includes('AI-Powered') || feature.includes('Voice-to-Text') || feature.includes('Interview') ? (
                      <Zap className="h-4 w-4 text-purple-600 mr-3" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                    )}
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Plan Switcher */}
              <div className="space-y-3">
                <Label>Select Plan:</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={selectedTier === 'pro' ? 'default' : 'outline'}
                    onClick={() => setSelectedTier('pro')}
                    className="h-auto p-3"
                    disabled={user.subscriptionTier === 'pro'}
                  >
                    <div className="text-center">
                      <div className="font-semibold">Pro</div>
                      <div className="text-sm">$15/month</div>
                      {user.subscriptionTier === 'pro' && (
                        <Badge className="mt-1 bg-green-100 text-green-800 text-xs">Current</Badge>
                      )}
                    </div>
                  </Button>
                  <Button
                    variant={selectedTier === 'pro-plus' ? 'default' : 'outline'}
                    onClick={() => setSelectedTier('pro-plus')}
                    className="h-auto p-3"
                    disabled={user.subscriptionTier === 'pro-plus'}
                  >
                    <div className="text-center">
                      <div className="font-semibold flex items-center justify-center">
                        <Crown className="h-4 w-4 mr-1" />
                        Pro+
                      </div>
                      <div className="text-sm">$25/month</div>
                      {user.subscriptionTier === 'pro-plus' && (
                        <Badge className="mt-1 bg-green-100 text-green-800 text-xs">Current</Badge>
                      )}
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                {(isUpgradeFromPro || isDowngradeFromProPlus) ? 'Confirm Plan Change' : 'Payment Details'}
              </CardTitle>
              <CardDescription>
                {(isUpgradeFromPro || isDowngradeFromProPlus)
                  ? 'We\'ll use your existing payment method for this plan change'
                  : 'Your payment information is secure and encrypted'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {(isUpgradeFromPro || isDowngradeFromProPlus) ? (
                // Existing customer plan change confirmation
                <>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Existing Payment Method:</strong> We'll {isDowngradeFromProPlus ? 'credit your account and adjust billing on' : 'charge'} your existing card ending in ****4242 for the {isDowngradeFromProPlus ? 'plan change' : 'upgrade'}.
                    </AlertDescription>
                  </Alert>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Billing Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current {isDowngradeFromProPlus ? 'Pro+' : 'Pro'} Plan</span>
                        <span>${isDowngradeFromProPlus ? planDetails['pro-plus'].price : planDetails.pro.price}/month</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{isDowngradeFromProPlus ? 'Switch' : 'Upgrade'} to {currentPlan.name}</span>
                        <span>${currentPlan.price}/month</span>
                      </div>
                      <Separator />
                      <div className={`flex justify-between font-semibold ${isDowngradeFromProPlus ? 'text-green-600' : ''}`}>
                        <span>{isDowngradeFromProPlus ? 'Monthly Credit' : 'Additional Monthly Charge'}</span>
                        <span>{isDowngradeFromProPlus ? '-' : '+'}${Math.abs(priceDifference)}/month</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Prorated for remaining billing period</span>
                        <span>Calculated at checkout</span>
                      </div>
                      {isDowngradeFromProPlus && (
                        <div className="mt-2 p-2 bg-green-50 rounded text-xs text-green-700">
                          <strong>Note:</strong> You'll receive a $10/month credit on your next billing cycle.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="billingEmail">Billing Email</Label>
                    <Input
                      id="billingEmail"
                      type="email"
                      value={paymentData.billingEmail}
                      onChange={(e) => handleInputChange('billingEmail', e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>
                </>
              ) : (
                // New customer payment form
                <>
                  <div className="space-y-2">
                    <Label htmlFor="cardholderName">Cardholder Name</Label>
                    <Input
                      id="cardholderName"
                      value={paymentData.cardholderName}
                      onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        value={paymentData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        value={paymentData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="billingEmail">Billing Email</Label>
                    <Input
                      id="billingEmail"
                      type="email"
                      value={paymentData.billingEmail}
                      onChange={(e) => handleInputChange('billingEmail', e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>

                  <Separator />

                  {/* Order Summary */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>{currentPlan.name} Plan</span>
                      <span>${currentPlan.price}/month</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>${currentPlan.price}/month</span>
                    </div>
                  </div>
                </>
              )}

              <Button 
                onClick={handleUpgrade} 
                className="w-full" 
                disabled={isProcessing}
                size="lg"
                variant={isDowngradeFromProPlus ? 'destructive' : 'default'}
              >
                {isProcessing ? (
                  <>Processing...</>
                ) : isDowngradeFromProPlus ? (
                  <>
                    <TrendingDown className="h-4 w-4 mr-2" />
                    Confirm Switch to Pro - Save $10/month
                  </>
                ) : isUpgradeFromPro ? (
                  <>
                    <Crown className="h-4 w-4 mr-2" />
                    Confirm Upgrade to Pro+ - +$10/month
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Subscribe to {currentPlan.name} - ${currentPlan.price}/month
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center text-sm text-gray-600 mt-4">
                <Shield className="h-4 w-4 mr-2" />
                <span>Secured by 256-bit SSL encryption</span>
              </div>

              <div className="text-xs text-gray-500 text-center">
                {isDowngradeFromProPlus 
                  ? 'By switching plans, you agree to lose access to Pro+ features. You can upgrade back anytime from your account settings.'
                  : isUpgradeFromPro 
                  ? 'By upgrading, you agree to the additional charges. You can downgrade anytime from your account settings.'
                  : 'By subscribing, you agree to our Terms of Service and Privacy Policy. You can cancel anytime from your account settings.'
                }
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <Shield className="h-4 w-4 mr-2" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              <span>30-Day Money Back</span>
            </div>
            <div className="flex items-center">
              <CreditCard className="h-4 w-4 mr-2" />
              <span>Cancel Anytime</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upgrade;