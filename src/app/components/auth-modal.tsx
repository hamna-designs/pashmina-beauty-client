import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/auth-context';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [showOTP, setShowOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup form
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const { login, signup, verifyOTP } = useAuth();

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(loginEmail, loginPassword);
      onSuccess();
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) return;
    
    setLoading(true);
    try {
      await signup(signupName, signupEmail, signupPhone, signupPassword);
      setShowOTP(true);
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    // Auto-verify when all 6 digits are entered
    if (newOtp.every(digit => digit !== '') && index === 5) {
      handleVerifyOTP(newOtp.join(''));
    }
  };

  const handleVerifyOTP = async (otpCode: string) => {
    setLoading(true);
    try {
      await verifyOTP(otpCode);
      onSuccess();
    } catch (error) {
      console.error('OTP verification failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-background rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-secondary/50 hover:bg-secondary transition-colors flex items-center justify-center group z-10"
        >
          <X className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        </button>

        <div className="p-8 md:p-10">
          {!showOTP ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Welcome</p>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2" style={{ fontWeight: 400 }}>
                  Sign in to book
                </h2>
                <p className="text-sm text-muted-foreground">
                  Create an account or login to continue
                </p>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mb-8 bg-secondary/40 rounded-full p-1.5">
                <button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-2.5 px-4 text-xs uppercase tracking-[0.2em] rounded-full transition-all ${
                    activeTab === 'login'
                      ? 'bg-foreground text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setActiveTab('signup')}
                  className={`flex-1 py-2.5 px-4 text-xs uppercase tracking-[0.2em] rounded-full transition-all ${
                    activeTab === 'signup'
                      ? 'bg-foreground text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Login Form */}
              {activeTab === 'login' && (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Phone or Email
                    </label>
                    <input
                      type="text"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="Enter password"
                      required
                    />
                  </div>

                  <button
                    type="button"
                    className="text-xs text-accent hover:text-accent/80 transition-colors"
                  >
                    Forgot password?
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all duration-500 hover:shadow-xl hover:shadow-foreground/30 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? 'Please wait...' : 'Continue'}
                      {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </span>
                  </button>
                </form>
              )}

              {/* Signup Form */}
              {activeTab === 'signup' && (
                <form onSubmit={handleSignup} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="Jane Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="Create password"
                      required
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-border text-accent focus:ring-accent focus:ring-offset-0"
                      required
                    />
                    <span className="text-xs text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading || !termsAccepted}
                    className="w-full px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all duration-500 hover:shadow-xl hover:shadow-foreground/30 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? 'Creating account...' : 'Create Account'}
                      {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </span>
                  </button>
                </form>
              )}
            </>
          ) : (
            // OTP Verification
            <div className="text-center">
              <div className="mb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Verify</p>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2" style={{ fontWeight: 400 }}>
                  Enter OTP
                </h2>
                <p className="text-sm text-muted-foreground">
                  We sent a code to {signupPhone}
                </p>
              </div>

              <div className="flex gap-3 justify-center mb-8">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOTPChange(index, e.target.value)}
                    className="w-12 h-14 text-center text-xl font-semibold bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  />
                ))}
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  className="text-xs text-accent hover:text-accent/80 transition-colors"
                >
                  Resend code
                </button>

                <button
                  type="button"
                  onClick={() => setShowOTP(false)}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Change phone number
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
