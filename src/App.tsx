import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  Facebook, 
  Check, 
  X, 
  Send,
  Lock,
  ArrowLeft
} from 'lucide-react';

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  facebookLink: string;
  birthday: string;
  studyLevel: string;
  fieldOfInterest: string;
}

interface SignInData {
  email: string;
  password: string;
}

interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ValidationState {
  email: boolean | null;
  facebook: boolean | null;
  passwordMatch: boolean | null;
}

type FormMode = 'signup' | 'signin' | 'reset' | 'changePassword';

function App() {
  const [formMode, setFormMode] = useState<FormMode>('signup');
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    facebookLink: '',
    birthday: '',
    studyLevel: '',
    fieldOfInterest: ''
  });

  const [signInData, setSignInData] = useState<SignInData>({
    email: '',
    password: ''
  });

  const [resetEmail, setResetEmail] = useState('');
  
  const [passwordChangeData, setPasswordChangeData] = useState<PasswordChangeData>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [validation, setValidation] = useState<ValidationState>({
    email: null,
    facebook: null,
    passwordMatch: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Facebook link validation
  const validateFacebookLink = (link: string): boolean => {
    if (!link) return true; // Optional field
    const facebookRegex = /^https?:\/\/(www\.)?(facebook\.com|fb\.com)\/[a-zA-Z0-9._%+-]+\/?$/;
    return facebookRegex.test(link);
  };

  // Password match validation
  const validatePasswordMatch = (newPassword: string, confirmPassword: string): boolean => {
    return newPassword === confirmPassword && newPassword.length > 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Real-time validation
    if (field === 'email') {
      setValidation(prev => ({ ...prev, email: value ? validateEmail(value) : null }));
    }
    if (field === 'facebookLink') {
      setValidation(prev => ({ ...prev, facebook: validateFacebookLink(value) }));
    }
  };

  const handlePasswordChangeInput = (field: keyof PasswordChangeData, value: string) => {
    const newData = { ...passwordChangeData, [field]: value };
    setPasswordChangeData(newData);

    // Real-time password match validation
    if (field === 'newPassword' || field === 'confirmPassword') {
      const isMatch = validatePasswordMatch(
        field === 'newPassword' ? value : newData.newPassword,
        field === 'confirmPassword' ? value : newData.confirmPassword
      );
      setValidation(prev => ({ ...prev, passwordMatch: isMatch }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formMode === 'signup') {
      // Final validation
      const emailValid = validateEmail(formData.email);
      const facebookValid = validateFacebookLink(formData.facebookLink);
      
      if (!emailValid || !facebookValid) {
        setValidation({ email: emailValid, facebook: facebookValid });
        return;
      }
    } else if (formMode === 'changePassword') {
      // Password change validation
      const passwordsMatch = validatePasswordMatch(passwordChangeData.newPassword, passwordChangeData.confirmPassword);
      
      if (!passwordsMatch) {
        setValidation(prev => ({ ...prev, passwordMatch: passwordsMatch }));
        return;
      }
    }

    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const isSignUpFormValid = 
    formData.firstName.trim() && 
    formData.lastName.trim() && 
    formData.phone.trim() && 
    formData.birthday.trim() &&
    formData.studyLevel.trim() &&
    formData.fieldOfInterest.trim() &&
    validation.email === true && 
    validation.facebook !== false;

  const isSignInFormValid = 
    signInData.email.trim() && 
    signInData.password.trim();

  const isResetFormValid = resetEmail.trim() && validateEmail(resetEmail);
  
  const isPasswordChangeFormValid = 
    passwordChangeData.currentPassword.trim() &&
    passwordChangeData.newPassword.trim() &&
    passwordChangeData.confirmPassword.trim() &&
    validation.passwordMatch === true;

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 text-center max-w-md w-full relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-8 h-8 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-4">Welcome to MTC!</h2>
          <p className="text-gray-300 mb-6">
            {formMode === 'signup' ? 'Your registration has been submitted successfully. We\'ll get back to you soon!' : 
             formMode === 'signin' ? 'You have successfully signed in!' :
             formMode === 'changePassword' ? 'Your password has been changed successfully!' :
             'Password reset link has been sent to your email!'}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Continue
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-3/4 left-1/3 w-72 h-72 bg-red-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center space-x-3"
          >
            {/* Microsoft Logo */}
            <div className="flex items-center space-x-2">
              <div className="grid grid-cols-2 gap-1 w-8 h-8">
                <div className="bg-red-500 rounded-sm"></div>
                <div className="bg-green-500 rounded-sm"></div>
                <div className="bg-blue-500 rounded-sm"></div>
                <div className="bg-yellow-500 rounded-sm"></div>
              </div>
              <h1 className="text-2xl font-bold text-white">Microsoft Tech Club</h1>
            </div>
          </motion.div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Info */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white space-y-6"
            >
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Join the Future of
                <span className="text-blue-400 block">Technology</span>
              </h2>
              <p className="text-xl text-gray-300">
                Connect with passionate developers, learn cutting-edge technologies, and build amazing projects together.
              </p>
            </motion.div>

            {/* Right Side - Forms */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 shadow-2xl">
                <AnimatePresence mode="wait">
                  {formMode === 'signup' && (
                    <motion.div
                      key="signup"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-white mb-2">Join Our Club</h3>
                        <p className="text-gray-400">Fill out the form to become a member</p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name Fields */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              First Name
                            </label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <input
                                type="text"
                                value={formData.firstName}
                                onChange={(e) => handleInputChange('firstName', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Hamza"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Last Name
                            </label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <input
                                type="text"
                                value={formData.lastName}
                                onChange={(e) => handleInputChange('lastName', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Trabelsi"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="123456789"
                              required
                            />
                          </div>
                        </div>

                        {/* Birthday */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Birthday
                          </label>
                          <input
                            type="date"
                            value={formData.birthday}
                            onChange={(e) => handleInputChange('birthday', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                          />
                        </div>

                        {/* Study Level */}
                           <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Study Level
                          </label>
                          <div className="relative">
                          
                            <input
                              type="text"
                              value={formData.studyLevel}
                              onChange={(e) => handleInputChange('studyLevel', e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="First Year IT isetso"
                              required
                            />
                          </div>
                        </div>
                        

                        {/* Field of Interest */}
                         <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Field of Interest
                          </label>
                          <div className="relative">
                          
                            <input
                              type="text"
                              value={formData.fieldOfInterest}
                              onChange={(e) => handleInputChange('fieldOfInterest', e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="Web Development"
                              required
                            />
                          </div>
                        </div>
                        

                        {/* Email */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                              className={`w-full pl-10 pr-12 py-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                                validation.email === true 
                                  ? 'border-green-500 focus:ring-green-500' 
                                  : validation.email === false 
                                  ? 'border-red-500 focus:ring-red-500'
                                  : 'border-gray-600 focus:ring-blue-500'
                              }`}
                              placeholder="contact.thamza@gmail.com"
                              required
                            />
                            <AnimatePresence>
                              {validation.email !== null && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                >
                                  {validation.email ? (
                                    <Check className="w-5 h-5 text-green-500" />
                                  ) : (
                                    <X className="w-5 h-5 text-red-500" />
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          {validation.email === false && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-red-400 text-sm mt-2"
                            >
                              Please enter a valid email address
                            </motion.p>
                          )}
                        </div>

                      

                        {/* Submit Button */}
                        <motion.button
                          whileHover={{ scale: isSignUpFormValid ? 1.02 : 1 }}
                          whileTap={{ scale: isSignUpFormValid ? 0.98 : 1 }}
                          type="submit"
                          disabled={!isSignUpFormValid || isSubmitting}
                          className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                            isSignUpFormValid && !isSubmitting
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"
                              />
                            ) : (
                              <motion.div
                                key="send"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center space-x-2"
                              >
                                <Send className="w-5 h-5" />
                                <span>Join Microsoft Tech Club</span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>

                        {/* Sign In Link */}
                        <div className="text-center pt-4 border-t border-gray-700">
                          <p className="text-gray-400">
                            Have an account?{' '}
                            <button
                              type="button"
                              onClick={() => setFormMode('signin')}
                              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                            >
                              Sign in
                            </button>
                          </p>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {formMode === 'signin' && (
                    <motion.div
                      key="signin"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-white mb-2">Welcome Back</h3>
                        <p className="text-gray-400">Sign in to your account</p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="email"
                              value={signInData.email}
                              onChange={(e) => setSignInData(prev => ({ ...prev, email: e.target.value }))}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="contact.thamza@gmail.com"
                              required
                            />
                          </div>
                        </div>

                        {/* Password */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="password"
                              value={signInData.password}
                              onChange={(e) => setSignInData(prev => ({ ...prev, password: e.target.value }))}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="••••••••"
                              required
                            />
                          </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          whileHover={{ scale: isSignInFormValid ? 1.02 : 1 }}
                          whileTap={{ scale: isSignInFormValid ? 0.98 : 1 }}
                          type="submit"
                          disabled={!isSignInFormValid || isSubmitting}
                          className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                            isSignInFormValid && !isSubmitting
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"
                              />
                            ) : (
                              <motion.div
                                key="signin"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center space-x-2"
                              >
                                <span>Sign In</span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>

                        {/* Links */}
                        <div className="space-y-4 pt-4 border-t border-gray-700">
                          <div className="text-center"><span  className="text-gray-400">Forgot password? Change </span>
                            <button
                              type="button"
                              onClick={() => setFormMode('reset')}
                              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                            >
                               Here
                            </button>
                          </div>
                         
                          <div className="text-center">
                            <p className="text-gray-400">
                              Don't have an account?{' '}
                              <button
                                type="button"
                                onClick={() => setFormMode('signup')}
                                className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                              >
                                Sign up
                              </button>
                            </p>
                          </div>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {formMode === 'reset' && (
                    <motion.div
                      key="reset"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="mb-6">
                        <button
                          onClick={() => setFormMode('signin')}
                          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-4"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back to Sign In</span>
                        </button>
                        <div className="text-center">
                          <h3 className="text-2xl font-bold text-white mb-2">Reset Password</h3>
                          <p className="text-gray-400">Enter your email to receive a reset link</p>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="email"
                              value={resetEmail}
                              onChange={(e) => setResetEmail(e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="contact.thamza@gmail.com"
                              required
                            />
                          </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          whileHover={{ scale: isResetFormValid ? 1.02 : 1 }}
                          whileTap={{ scale: isResetFormValid ? 0.98 : 1 }}
                          type="submit"
                          disabled={!isResetFormValid || isSubmitting}
                          className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                            isResetFormValid && !isSubmitting
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"
                              />
                            ) : (
                              <motion.div
                                key="reset"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center space-x-2"
                              >
                                <Send className="w-5 h-5" />
                                <span>Send Reset Link</span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      </form>
                    </motion.div>
                  )}

                  {formMode === 'changePassword' && (
                    <motion.div
                      key="changePassword"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="mb-6">
                        <button
                          onClick={() => setFormMode('signin')}
                          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-4"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back to Sign In</span>
                        </button>
                        <div className="text-center">
                          <h3 className="text-2xl font-bold text-white mb-2">Change Password</h3>
                          <p className="text-gray-400">Enter your new password</p>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                      

                        {/* New Password */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            New Password
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="password"
                              value={passwordChangeData.newPassword}
                              onChange={(e) => handlePasswordChangeInput('newPassword', e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="••••••••"
                              required
                            />
                          </div>
                        </div>

                        {/* Confirm New Password */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Confirm New Password
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="password"
                              value={passwordChangeData.confirmPassword}
                              onChange={(e) => handlePasswordChangeInput('confirmPassword', e.target.value)}
                              className={`w-full pl-10 pr-12 py-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                                validation.passwordMatch === true 
                                  ? 'border-green-500 focus:ring-green-500' 
                                  : validation.passwordMatch === false 
                                  ? 'border-red-500 focus:ring-red-500'
                                  : 'border-gray-600 focus:ring-blue-500'
                              }`}
                              placeholder="••••••••"
                              required
                            />
                            <AnimatePresence>
                              {passwordChangeData.confirmPassword && validation.passwordMatch !== null && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                >
                                  {validation.passwordMatch ? (
                                    <Check className="w-5 h-5 text-green-500" />
                                  ) : (
                                    <X className="w-5 h-5 text-red-500" />
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          {validation.passwordMatch === false && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-red-400 text-sm mt-2"
                            >
                              Passwords do not match
                            </motion.p>
                          )}
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          whileHover={{ scale: isPasswordChangeFormValid ? 1.02 : 1 }}
                          whileTap={{ scale: isPasswordChangeFormValid ? 0.98 : 1 }}
                          type="submit"
                          disabled={!isPasswordChangeFormValid || isSubmitting}
                          className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                            isPasswordChangeFormValid && !isSubmitting
                              ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/25'
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"
                              />
                            ) : (
                              <motion.div
                                key="change"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center space-x-2"
                              >
                                <Lock className="w-5 h-5" />
                                <span>Change Password</span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;