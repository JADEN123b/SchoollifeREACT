import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { FaArrowRight, FaArrowLeft, FaCheck, FaUpload, FaSchool, FaUserTie, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt, FaCity } from 'react-icons/fa';

const SchoolRegistration = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    schoolName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    city: '',
    principalName: '',
    schoolType: 'primary',
    logo: null,
    logoPreview: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: '' });
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const schoolTypes = [
    { value: 'primary', label: 'Primary School' },
    { value: 'secondary', label: 'Secondary School' },
    { value: 'high', label: 'High School' },
    { value: 'college', label: 'College/University' },
    { value: 'other', label: 'Other' },
  ];

  const steps = [
    { number: 1, title: 'School Details' },
    { number: 2, title: 'Admin Info' },
    { number: 3, title: 'Credentials' },
  ];

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      const file = files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({
            ...prev,
            logo: file,
            logoPreview: reader.result
          }));
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9\-+()\s]+$/;

    if (step === 1) {
      if (!formData.schoolName.trim()) newErrors.schoolName = 'Required';
      if (!formData.schoolType) newErrors.schoolType = 'Required';
      if (!formData.address.trim()) newErrors.address = 'Required';
      if (!formData.city.trim()) newErrors.city = 'Required';
    }

    if (step === 2) {
      if (!formData.principalName.trim()) newErrors.principalName = 'Required';
      if (!formData.phone.trim()) newErrors.phone = 'Required';
      else if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    }

    if (step === 3) {
      if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email';
      if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(step)) return;
    
    if (step < 3) {
      nextStep();
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      await login({
        username: formData.email,
        role: 'school_admin',
        schoolName: formData.schoolName,
        principalName: formData.principalName
      });
      
      setSubmitStatus({
        success: true,
        message: `Successfully registered ${formData.schoolName}!`,
        details: 'You will be redirected to your dashboard shortly.'
      });
      
      setTimeout(() => navigate('/teacher/dashboard'), 2000);
      
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Registration failed',
        details: error.message || 'Please check your information and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                {formData.logoPreview ? (
                  <img 
                    src={formData.logoPreview} 
                    alt="School logo preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaSchool className="text-gray-400 text-4xl" />
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleChange}
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 w-full bg-gray-200 rounded-full text-gray-600 py-1"
                >
                  <FaUpload className="inline mr-1" /> Upload Logo
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                School Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSchool className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.schoolName ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter school name"
                />
              </div>
              {errors.schoolName && <p className="mt-1 text-sm text-red-500">{errors.schoolName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                School Type <span className="text-red-500">*</span>
              </label>
              <select
                name="schoolType"
                value={formData.schoolType}
                onChange={handleChange}
                className={`w-full p-2 border ${errors.schoolType ? 'border-red-500' : 'border-gray-300'} rounded-md`}
              >
                {schoolTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              {errors.schoolType && <p className="mt-1 text-sm text-red-500">{errors.schoolType}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaMapMarkerAlt className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter school address"
                />
              </div>
              {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaCity className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter city"
                />
              </div>
              {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Principal's Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUserTie className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="principalName"
                  value={formData.principalName}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.principalName ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="Enter principal's name"
                />
              </div>
              {errors.principalName && <p className="mt-1 text-sm text-red-500">{errors.principalName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaPhone className="text-gray-400" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="+1234567890"
                />
              </div>
              {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="your@email.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Create Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="••••••••"
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Must be at least 8 characters
              </p>
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`pl-10 w-full p-2 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-md`}
                  placeholder="••••••••"
                />
              </div>
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (submitStatus.success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-lg text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheck className="text-green-500 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {submitStatus.message}
          </h2>
          <p className="text-gray-600 mb-6">
            {submitStatus.details}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-green-500 h-2.5 rounded-full animate-pulse" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Register Your School</h1>
            <p className="text-gray-600 mt-2">
              Step {step} of {steps.length}: {steps[step - 1]?.title}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {steps.map((stepItem) => (
                <div key={stepItem.number} className="flex flex-col items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                      ${step >= stepItem.number 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 text-gray-600'
                      }`}
                  >
                    {step > stepItem.number ? <FaCheck className="text-xs" /> : stepItem.number}
                  </div>
                  <span className="text-xs mt-1 text-gray-500">
                    {stepItem.title}
                  </span>
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {renderStep()}

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={prevStep}
                disabled={step === 1}
                className={`px-4 py-2 border rounded-md flex items-center ${step === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
              >
                <FaArrowLeft className="mr-2" /> Back
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center"
              >
                {step === steps.length ? (
                  <>
                    {isSubmitting ? 'Processing...' : 'Complete Registration'}
                    {!isSubmitting && <FaArrowRight className="ml-2" />}
                  </>
                ) : (
                  <>
                    Next <FaArrowRight className="ml-2" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolRegistration;
