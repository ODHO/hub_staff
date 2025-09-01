import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  User, 
  FileText, 
  Settings, 
  CreditCard,
  Stethoscope,
  HeadphonesIcon,
  Calculator,
  Calendar,
  Phone,
  UserCheck
} from 'lucide-react';

interface HireStaffProps {
  onNavigate: (view: string) => void;
}

const HireStaff: React.FC<HireStaffProps> = ({ onNavigate }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    roles: [] as string[],
    numberOfVAs: 1,
    language: 'english',
    emrSystem: '',
    voipProvider: '',
    experienceLevel: 'intermediate',
    additionalRequirements: ''
  });

  const totalSteps = 4;

  const roleOptions = [
    { id: 'medical-scribe', label: 'Medical Scribe', icon: FileText, description: 'Document patient encounters and medical records' },
    { id: 'virtual-assistant', label: 'Virtual Assistant', icon: User, description: 'General administrative support and task management' },
    { id: 'billing-specialist', label: 'Billing Specialist', icon: Calculator, description: 'Medical billing and insurance claims processing' },
    { id: 'appointment-coordinator', label: 'Appointment Coordinator', icon: Calendar, description: 'Schedule and manage patient appointments' },
    { id: 'insurance-verification', label: 'Insurance Verification', icon: UserCheck, description: 'Verify patient insurance coverage and benefits' },
    { id: 'telehealth-coordinator', label: 'Telehealth Coordinator', icon: Stethoscope, description: 'Manage virtual consultations and technical support' }
  ];

  const emrSystems = [
    'Epic', 'Cerner', 'AllScripts', 'eClinicalWorks', 'NextGen', 'athenahealth', 'Practice Fusion', 'Greenway Health', 'Other'
  ];

  const voipProviders = [
    'RingCentral', '8x8', 'Vonage Business', 'Nextiva', 'Ooma Office', 'Grasshopper', 'PhoneBurner', 'Other'
  ];

  const handleRoleToggle = (roleId: string) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(roleId)
        ? prev.roles.filter(r => r !== roleId)
        : [...prev.roles, roleId]
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    alert('Your hiring request has been submitted! Our team will review your requirements and match you with qualified virtual assistants within 24 hours.');
    onNavigate('dashboard');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.roles.length > 0;
      case 2:
        return formData.numberOfVAs > 0;
      case 3:
        return formData.emrSystem && formData.voipProvider;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const steps = [
    { number: 1, title: 'Select Roles', icon: User },
    { number: 2, title: 'Requirements', icon: Settings },
    { number: 3, title: 'Systems', icon: Stethoscope },
    { number: 4, title: 'Review', icon: Check }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Hire Virtual Staff</h1>
        <p className="text-gray-600">Find qualified virtual assistants for your medical practice</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;
            
            return (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  isCompleted 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : isActive 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'border-gray-300 text-gray-400'
                }`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-4 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        {/* Step 1: Role Selection */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Select the roles you need</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {roleOptions.map((role) => {
                const Icon = role.icon;
                const isSelected = formData.roles.includes(role.id);
                
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleToggle(role.id)}
                    className={`p-6 rounded-lg border-2 text-left transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <Icon className={`w-6 h-6 mr-3 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                      <h3 className={`font-semibold ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                        {role.label}
                      </h3>
                      {isSelected && <Check className="w-5 h-5 text-blue-600 ml-auto" />}
                    </div>
                    <p className={`text-sm ${isSelected ? 'text-blue-700' : 'text-gray-600'}`}>
                      {role.description}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-gray-500">Select one or more roles based on your practice needs</p>
          </div>
        )}

        {/* Step 2: Requirements */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Specify your requirements</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Virtual Assistants
                </label>
                <select
                  value={formData.numberOfVAs}
                  onChange={(e) => setFormData(prev => ({ ...prev, numberOfVAs: parseInt(e.target.value) }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Language
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setFormData(prev => ({ ...prev, language: 'english' }))}
                    className={`p-4 rounded-lg border-2 text-center ${
                      formData.language === 'english' 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    English Only
                  </button>
                  <button
                    onClick={() => setFormData(prev => ({ ...prev, language: 'bilingual' }))}
                    className={`p-4 rounded-lg border-2 text-center ${
                      formData.language === 'bilingual' 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    Bilingual (English/Spanish)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience Level
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {['entry', 'intermediate', 'expert'].map(level => (
                    <button
                      key={level}
                      onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level }))}
                      className={`p-4 rounded-lg border-2 text-center capitalize ${
                        formData.experienceLevel === level 
                          ? 'border-blue-500 bg-blue-50 text-blue-700' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Systems */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">System Integration</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  EMR System
                </label>
                <select
                  value={formData.emrSystem}
                  onChange={(e) => setFormData(prev => ({ ...prev, emrSystem: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select your EMR system</option>
                  {emrSystems.map(system => (
                    <option key={system} value={system}>{system}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  VOIP Provider
                </label>
                <select
                  value={formData.voipProvider}
                  onChange={(e) => setFormData(prev => ({ ...prev, voipProvider: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select your VOIP provider</option>
                  {voipProviders.map(provider => (
                    <option key={provider} value={provider}>{provider}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Requirements (Optional)
                </label>
                <textarea
                  value={formData.additionalRequirements}
                  onChange={(e) => setFormData(prev => ({ ...prev, additionalRequirements: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any specific requirements, certifications, or preferences..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Review Your Request</h2>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Selected Roles</h3>
                <div className="flex flex-wrap gap-2">
                  {formData.roles.map(roleId => {
                    const role = roleOptions.find(r => r.id === roleId);
                    return (
                      <span key={roleId} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {role?.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Requirements</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li><strong>Number of VAs:</strong> {formData.numberOfVAs}</li>
                    <li><strong>Language:</strong> {formData.language === 'english' ? 'English Only' : 'Bilingual'}</li>
                    <li><strong>Experience:</strong> {formData.experienceLevel}</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Systems</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li><strong>EMR System:</strong> {formData.emrSystem}</li>
                    <li><strong>VOIP Provider:</strong> {formData.voipProvider}</li>
                  </ul>
                </div>
              </div>

              {formData.additionalRequirements && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Additional Requirements</h3>
                  <p className="text-sm text-gray-600">{formData.additionalRequirements}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center px-6 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </button>

          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Submit Request
              <Check className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HireStaff;