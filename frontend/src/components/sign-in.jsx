import React, { useState } from 'react';
import { Eye, EyeOff, User } from 'lucide-react';
import { AvatarUploader } from '@/components/avatar-uploader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useTheme } from '@/context/ThemeContext';


// --- SUB-COMPONENTS ---

const GlassInputWrapper = ({
  children
}) => (
  <div
    className="rounded-2xl border transition-colors focus-within:border-violet-400 focus-within:bg-violet-50/10"
    style={{
      borderColor: 'var(--theme-border-primary)',
      backgroundColor: 'var(--theme-bg-tertiary)',
      opacity: 0.8
    }}>
    {children}
  </div>
);

// --- MAIN COMPONENT ---

export const SignInPage = ({
  title = <span className="font-light text-foreground tracking-tighter">Welcome</span>,
  description = "Access your account and continue your journey with us",
  onSignIn,
  onResetPassword,
  onCreateAccount,
  isSignup = false,
  avatarUrl,
  onAvatarUpload,
  passwordStrength,
  onPasswordChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center p-8 transition-colors duration-300"
      data-theme={theme}
      style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
      <div className={isSignup ? "w-full max-w-5xl grid md:grid-cols-2 gap-20 items-stretch min-h-[600px]" : "w-full max-w-md"}>
        {/* Form Section */}
        <section className="w-full">
          <div className="w-full">
            <div className="flex flex-col gap-6">
              <h1
                className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight"
                style={{ color: 'var(--theme-text-primary)' }}>{title}</h1>
              <p className="animate-element animate-delay-200 text-muted-foreground"
                style={{ color: 'var(--theme-text-secondary)' }}>{description}</p>

              <form className="space-y-5" onSubmit={onSignIn} aria-label={isSignup ? "Sign up form" : "Sign in form"}>
                <div className="animate-element animate-delay-300">
                  <label htmlFor="email" className="text-sm font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Email Address</label>
                  <GlassInputWrapper>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-required="true"
                      aria-label="Email address"
                      placeholder="Enter your email"
                      className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none"
                      style={{ color: 'var(--theme-text-primary)' }} />
                  </GlassInputWrapper>
                </div>

                {isSignup && (
                  <div className="animate-element animate-delay-350">
                    <label htmlFor="username" className="text-sm font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Username (optional)</label>
                    <GlassInputWrapper>
                      <input
                        id="username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        aria-label="Username (optional)"
                        placeholder="Choose a username"
                        className="w-full bg-transparent text-sm p-4 rounded-2xl"
                        style={{ color: 'var(--theme-text-primary)' }} />
                    </GlassInputWrapper>
                  </div>
                )}

                <div className="animate-element animate-delay-400">
                  <label htmlFor="password" className="text-sm font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Password</label>
                  <GlassInputWrapper>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete={isSignup ? 'new-password' : 'current-password'}
                        aria-required="true"
                        aria-label="Password"
                        placeholder="Enter your password"
                        onChange={isSignup ? onPasswordChange : undefined}
                        className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none"
                        style={{ color: 'var(--theme-text-primary)' }} />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        className="absolute inset-y-0 right-3 flex items-center">
                        {showPassword ? <EyeOff
                          className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" aria-hidden="true" /> : <Eye
                          className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" aria-hidden="true" />}
                      </button>
                    </div>
                  </GlassInputWrapper>
                  {isSignup && passwordStrength && (
                    <PasswordStrengthIndicator strength={passwordStrength} />
                  )}
                </div>

                {isSignup && (
                  <div className="animate-element animate-delay-450">
                    <label htmlFor="confirmPassword" className="text-sm font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Confirm Password</label>
                    <GlassInputWrapper>
                      <div className="relative">
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          autoComplete="new-password"
                          aria-required="true"
                          aria-label="Confirm password"
                          placeholder="Re-enter your password"
                          className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none"
                          style={{ color: 'var(--theme-text-primary)' }} />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                          aria-pressed={showConfirmPassword}
                          className="absolute inset-y-0 right-3 flex items-center">
                          {showConfirmPassword ? <EyeOff
                            className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" aria-hidden="true" /> : <Eye
                            className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" aria-hidden="true" />}
                        </button>
                      </div>
                    </GlassInputWrapper>
                  </div>
                )}

                {!isSignup && (
                  <div
                    className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="rememberMe" className="custom-checkbox" />
                      <span className="text-foreground/90" style={{ color: 'var(--theme-text-primary)' }}>Keep me signed in</span>
                    </label>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); onResetPassword?.(); }}
                      className="hover:underline text-violet-400 transition-colors">Reset password</a>
                  </div>
                )}

                {isSignup && (
                  <div className="animate-element animate-delay-550">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="terms"
                        required
                        aria-required="true"
                        aria-label="I agree to the Terms and Conditions and Privacy Policy"
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500 cursor-pointer"
                      />
                      <span className="text-sm" style={{ color: 'var(--theme-text-secondary)' }}>
                        I agree to the{' '}
                        <a href="#" className="text-violet-600 hover:underline">
                          Terms and Conditions
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-violet-600 hover:underline">
                          Privacy Policy
                        </a>
                      </span>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  className="animate-element animate-delay-600 w-full rounded-2xl py-4 font-medium cursor-pointer theme-button-hover-bg transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-button-bg)',
                    color: 'var(--theme-button-text)',
                    borderColor: 'var(--theme-button-border)',
                    borderWidth: '1px'
                  }}>
                  {isSignup ? 'Create Account' : 'Sign In'}
                </button>
              </form>

              <p
                className="animate-element animate-delay-900 text-center text-sm text-muted-foreground">
                {isSignup ? 'Already have an account?' : 'New to our platform?'} <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); onCreateAccount?.(); }}
                  className="text-violet-400 hover:underline transition-colors">{isSignup ? 'Sign In' : 'Create Account'}</a>
              </p>
            </div>
          </div>
        </section>

        {/* Avatar Uploader Section - Only shown for signup */}
        {isSignup && onAvatarUpload && (
          <section className="w-full flex items-center justify-center">
            <div className="w-full">
              <AvatarUploaderSection avatarUrl={avatarUrl} onAvatarUpload={onAvatarUpload} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
};


// Password Strength Indicator Component
const PasswordStrengthIndicator = ({ strength }) => {
  const getStrengthColor = () => {
    switch (strength) {
      case 'weak':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'strong':
        return 'bg-green-500';
      default:
        return 'bg-gray-300';
    }
  };

  const getStrengthWidth = () => {
    switch (strength) {
      case 'weak':
        return 'w-1/3';
      case 'medium':
        return 'w-2/3';
      case 'strong':
        return 'w-full';
      default:
        return 'w-0';
    }
  };

  return (
    <div className="mt-2 space-y-1">
      <div className="flex gap-1 h-1">
        <div className={`flex-1 rounded-full transition-all duration-300 ${getStrengthColor()} ${getStrengthWidth()}`}></div>
        <div className={`flex-1 rounded-full transition-all duration-300 ${strength === 'medium' || strength === 'strong' ? getStrengthColor() : 'bg-gray-200'}`}></div>
        <div className={`flex-1 rounded-full transition-all duration-300 ${strength === 'strong' ? getStrengthColor() : 'bg-gray-200'}`}></div>
      </div>
      <p className={`text-xs font-medium ${strength === 'weak' ? 'text-red-500' :
        strength === 'medium' ? 'text-yellow-600' :
          strength === 'strong' ? 'text-green-600' : 'text-gray-400'
        }`}>
        {strength === 'weak' && 'Weak password'}
        {strength === 'medium' && 'Medium strength'}
        {strength === 'strong' && 'Strong password'}
      </p>
    </div>
  );
};

// Avatar Uploader Section Component
const AvatarUploaderSection = ({ avatarUrl, onAvatarUpload }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-lg w-full h-full pb-20 px-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--theme-text-primary)' }}>Profile Picture</h3>
      </div>
      <AvatarUploader onUpload={onAvatarUpload}>
        <div className="cursor-pointer group">
          <Avatar className="h-64 w-64 border-4 group-hover:border-violet-400 transition-colors"
            style={{ borderColor: 'var(--theme-border-primary)' }}>
            <AvatarImage src={avatarUrl} alt="Profile" />
            <AvatarFallback style={{ backgroundColor: 'var(--theme-avatar-bg)' }}>
              <User className="h-32 w-32" style={{ color: 'var(--theme-avatar-icon)' }} />
            </AvatarFallback>
          </Avatar>
          <p className="text-xs mt-3 text-center" style={{ color: 'var(--theme-text-tertiary)' }}>Click to upload</p>
        </div>
      </AvatarUploader>


    </div>
  );
};