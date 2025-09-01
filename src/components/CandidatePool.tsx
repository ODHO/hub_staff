import React, { useState } from 'react';
import { 
  Users, 
  Play, 
  Download, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle, 
  X,
  Eye,
  MessageSquare,
  Award,
  BookOpen,
  Languages,
  Briefcase
} from 'lucide-react';

interface CandidatePoolProps {
  onNavigate: (view: string) => void;
}

const CandidatePool: React.FC<CandidatePoolProps> = ({ onNavigate }) => {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [candidateToHire, setCandidateToHire] = useState<any>(null);

  const candidates = [
    {
      id: 1,
      name: 'Ana Sofia Martinez',
      role: 'Medical Scribe',
      location: 'Manila, Philippines',
      experience: '5 years',
      rating: 4.9,
      hourlyRate: 15,
      availability: 'Immediate',
      languages: ['English (Fluent)', 'Spanish (Native)'],
      avatar: 'AM',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      resumeUrl: '#',
      skills: ['Epic EMR', 'Medical Terminology', 'ICD-10', 'HIPAA Compliance'],
      education: 'Bachelor of Science in Nursing',
      certifications: ['Certified Medical Scribe', 'HIPAA Certification'],
      about: 'Experienced medical scribe with 5+ years in family practice and internal medicine. Proficient in Epic, Cerner, and AllScripts. Excellent typing speed (85+ WPM) and strong attention to detail.',
      previousClients: [
        { name: 'Family Health Center', duration: '2 years', feedback: 'Exceptional accuracy and professionalism' },
        { name: 'Metro Medical Group', duration: '1.5 years', feedback: 'Outstanding EMR documentation skills' }
      ],
      workSamples: [
        { type: 'SOAP Note', description: 'Sample patient encounter documentation' },
        { type: 'Procedure Note', description: 'Minor procedure documentation example' }
      ]
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Billing Specialist',
      location: 'Cebu, Philippines',
      experience: '4 years',
      rating: 4.8,
      hourlyRate: 16,
      availability: 'Within 1 week',
      languages: ['English (Fluent)', 'Mandarin (Native)'],
      avatar: 'MC',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      resumeUrl: '#',
      skills: ['Medical Billing', 'Insurance Claims', 'Revenue Cycle', 'Denial Management'],
      education: 'Bachelor of Science in Accounting',
      certifications: ['Certified Professional Biller', 'CPC Certification'],
      about: 'Detail-oriented billing specialist with expertise in revenue cycle management and insurance claim processing. Proven track record of reducing claim denials by 30%.',
      previousClients: [
        { name: 'Coastal Medical Practice', duration: '2.5 years', feedback: 'Significantly improved our collection rates' },
        { name: 'Wellness Clinic Network', duration: '1 year', feedback: 'Expert in complex billing scenarios' }
      ],
      workSamples: [
        { type: 'Claims Analysis', description: 'Denial trend analysis and resolution strategies' },
        { type: 'Revenue Report', description: 'Monthly revenue cycle performance metrics' }
      ]
    },
    {
      id: 3,
      name: 'Isabella Rodriguez',
      role: 'Virtual Assistant',
      location: 'Bogotá, Colombia',
      experience: '3 years',
      rating: 4.7,
      hourlyRate: 12,
      availability: 'Immediate',
      languages: ['English (Fluent)', 'Spanish (Native)', 'Portuguese (Conversational)'],
      avatar: 'IR',
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      resumeUrl: '#',
      skills: ['Administrative Support', 'Patient Communication', 'Appointment Scheduling', 'Data Entry'],
      education: 'Bachelor of Arts in Communications',
      certifications: ['Virtual Assistant Certification', 'Customer Service Excellence'],
      about: 'Bilingual virtual assistant specializing in patient communication and administrative support. Excellent organizational skills and cultural sensitivity for diverse patient populations.',
      previousClients: [
        { name: 'Hispanic Health Services', duration: '2 years', feedback: 'Outstanding patient communication skills' },
        { name: 'Community Care Center', duration: '1 year', feedback: 'Reliable and professional service' }
      ],
      workSamples: [
        { type: 'Patient Scripts', description: 'Bilingual patient communication templates' },
        { type: 'Scheduling System', description: 'Optimized appointment scheduling workflow' }
      ]
    }
  ];

  const handleHireCandidate = (candidate: any) => {
    setCandidateToHire(candidate);
    setShowHireModal(true);
  };

  const confirmHire = () => {
    alert(`Hiring request submitted for ${candidateToHire?.name}! Our team will contact you within 24 hours to finalize the onboarding process.`);
    setShowHireModal(false);
    setCandidateToHire(null);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Candidate Pool</h1>
        <p className="text-gray-600">Review and hire from our pre-screened candidates matched to your requirements</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Available Candidates</p>
              <p className="text-2xl font-bold text-gray-900">{candidates.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Immediate Start</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Rate</p>
              <p className="text-2xl font-bold text-gray-900">$14/hr</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Briefcase className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img 
                    src={candidate.image} 
                    alt={candidate.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                  <p className="text-sm text-gray-500">{candidate.role}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCandidate(selectedCandidate === candidate.id ? null : candidate.id)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* Rating & Location */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-1">
                {renderStars(candidate.rating)}
                <span className="text-sm text-gray-600 ml-2">{candidate.rating}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                {candidate.location}
              </div>
            </div>

            {/* Key Info */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Experience</p>
                <p className="text-sm font-medium text-gray-900">{candidate.experience}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Rate</p>
                <p className="text-sm font-medium text-gray-900">${candidate.hourlyRate}/hr</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Availability</p>
                <p className="text-sm font-medium text-gray-900">{candidate.availability}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Languages</p>
                <p className="text-sm font-medium text-gray-900">{candidate.languages.length}</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2">Top Skills</p>
              <div className="flex flex-wrap gap-1">
                {candidate.skills.slice(0, 3).map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {skill}
                  </span>
                ))}
                {candidate.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    +{candidate.skills.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedCandidate(candidate.id)}
                className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Profile
              </button>
              <button
                onClick={() => handleHireCandidate(candidate)}
                className="flex-1 flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Hire
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Candidate Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {(() => {
              const candidate = candidates.find(c => c.id === selectedCandidate);
              if (!candidate) return null;

              return (
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden">
                        <img 
                          src={candidate.image} 
                          alt={candidate.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">{candidate.name}</h2>
                        <p className="text-gray-600">{candidate.role}</p>
                        <div className="flex items-center mt-2">
                          {renderStars(candidate.rating)}
                          <span className="text-sm text-gray-600 ml-2">({candidate.rating})</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedCandidate(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left Column - Video & Actions */}
                      <div className="lg:col-span-1 space-y-6">
                        {/* Video Introduction */}
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-3">Video Introduction</h3>
                          <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                            <button className="flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors">
                              <Play className="w-6 h-6 text-white ml-1" />
                            </button>
                          </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="space-y-3">
                          <button
                            onClick={() => handleHireCandidate(candidate)}
                            className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            <CheckCircle className="w-5 h-5 mr-2" />
                            Hire This Candidate
                          </button>
                          <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                            <MessageSquare className="w-5 h-5 mr-2" />
                            Schedule Interview
                          </button>
                          <button className="w-full flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                            <Download className="w-5 h-5 mr-2" />
                            Download Resume
                          </button>
                        </div>

                        {/* Key Stats */}
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Quick Stats</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Hourly Rate</span>
                              <span className="text-sm font-medium text-gray-900">${candidate.hourlyRate}/hr</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Experience</span>
                              <span className="text-sm font-medium text-gray-900">{candidate.experience}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Availability</span>
                              <span className="text-sm font-medium text-gray-900">{candidate.availability}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Location</span>
                              <span className="text-sm font-medium text-gray-900">{candidate.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Details */}
                      <div className="lg:col-span-2 space-y-6">
                        {/* About */}
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-3">About</h3>
                          <p className="text-gray-700 leading-relaxed">{candidate.about}</p>
                        </div>

                        {/* Skills & Certifications */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                              <Award className="w-5 h-5 mr-2 text-blue-600" />
                              Skills
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {candidate.skills.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                              <Languages className="w-5 h-5 mr-2 text-green-600" />
                              Languages
                            </h4>
                            <div className="space-y-2">
                              {candidate.languages.map((language, index) => (
                                <div key={index} className="text-sm text-gray-700">
                                  {language}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Education & Certifications */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                            <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
                            Education & Certifications
                          </h4>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="font-medium text-gray-900">{candidate.education}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {candidate.certifications.map((cert, index) => (
                                <div key={index} className="p-3 bg-green-50 rounded-lg">
                                  <p className="text-sm font-medium text-green-800">{cert}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Previous Experience */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                            <Briefcase className="w-5 h-5 mr-2 text-orange-600" />
                            Previous Client Experience
                          </h4>
                          <div className="space-y-4">
                            {candidate.previousClients.map((client, index) => (
                              <div key={index} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <h5 className="font-medium text-gray-900">{client.name}</h5>
                                  <span className="text-sm text-gray-500">{client.duration}</span>
                                </div>
                                <p className="text-sm text-gray-700 italic">"{client.feedback}"</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Work Samples */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Work Samples</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {candidate.workSamples.map((sample, index) => (
                              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                <h5 className="font-medium text-gray-900 mb-2">{sample.type}</h5>
                                <p className="text-sm text-gray-600 mb-3">{sample.description}</p>
                                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                  View Sample →
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Hire Confirmation Modal */}
      {showHireModal && candidateToHire && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Hire {candidateToHire.name}?</h3>
              <p className="text-gray-600">
                You're about to send a hiring request for {candidateToHire.name} as a {candidateToHire.role}.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Hourly Rate:</span>
                <span className="font-medium text-gray-900">${candidateToHire.hourlyRate}/hour</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Start Date:</span>
                <span className="font-medium text-gray-900">{candidateToHire.availability}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Rating:</span>
                <div className="flex items-center">
                  {renderStars(candidateToHire.rating)}
                  <span className="text-sm text-gray-600 ml-1">({candidateToHire.rating})</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowHireModal(false)}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmHire}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Confirm Hire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidatePool;