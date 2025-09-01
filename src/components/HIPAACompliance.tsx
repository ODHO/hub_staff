import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  Eye, 
  FileText, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  Key,
  Monitor,
  UserCheck,
  Settings,
  Download,
  Upload
} from 'lucide-react';

interface HIPAAComplianceProps {
  onNavigate: (view: string) => void;
}

const HIPAACompliance: React.FC<HIPAAComplianceProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [complianceStatus, setComplianceStatus] = useState({
    overall: 87,
    administrative: 92,
    physical: 85,
    technical: 84
  });

  const complianceAreas = [
    {
      id: 'administrative',
      title: 'Administrative Safeguards',
      icon: Users,
      status: 92,
      items: [
        { name: 'Security Officer Assigned', status: 'complete', required: true },
        { name: 'Workforce Training Program', status: 'complete', required: true },
        { name: 'Access Management Procedures', status: 'complete', required: true },
        { name: 'Business Associate Agreements', status: 'in-progress', required: true },
        { name: 'Incident Response Plan', status: 'complete', required: true },
        { name: 'Risk Assessment Documentation', status: 'pending', required: true }
      ]
    },
    {
      id: 'physical',
      title: 'Physical Safeguards',
      icon: Lock,
      status: 85,
      items: [
        { name: 'Facility Access Controls', status: 'complete', required: true },
        { name: 'Workstation Security', status: 'complete', required: true },
        { name: 'Device and Media Controls', status: 'in-progress', required: true },
        { name: 'Data Center Security', status: 'complete', required: true },
        { name: 'Equipment Disposal Procedures', status: 'pending', required: false }
      ]
    },
    {
      id: 'technical',
      title: 'Technical Safeguards',
      icon: Shield,
      status: 84,
      items: [
        { name: 'Access Control Systems', status: 'complete', required: true },
        { name: 'Audit Controls', status: 'complete', required: true },
        { name: 'Data Integrity Controls', status: 'in-progress', required: true },
        { name: 'Person/Entity Authentication', status: 'complete', required: true },
        { name: 'Transmission Security', status: 'complete', required: true },
        { name: 'Encryption Implementation', status: 'in-progress', required: true }
      ]
    }
  ];

  const auditLogs = [
    {
      id: 1,
      timestamp: '2024-11-10 14:30:25',
      user: 'Dr. Sarah Johnson',
      action: 'PHI Access',
      resource: 'Patient Record #12345',
      ipAddress: '192.168.1.100',
      status: 'success'
    },
    {
      id: 2,
      timestamp: '2024-11-10 14:28:15',
      user: 'Maria Rodriguez',
      action: 'Login Attempt',
      resource: 'System Access',
      ipAddress: '10.0.0.50',
      status: 'success'
    },
    {
      id: 3,
      timestamp: '2024-11-10 14:25:10',
      user: 'Unknown User',
      action: 'Failed Login',
      resource: 'System Access',
      ipAddress: '203.0.113.45',
      status: 'failed'
    },
    {
      id: 4,
      timestamp: '2024-11-10 14:20:05',
      user: 'John Smith',
      action: 'Data Export',
      resource: 'Monthly Report',
      ipAddress: '192.168.1.105',
      status: 'success'
    }
  ];

  const riskAssessments = [
    {
      id: 1,
      category: 'Data Breach',
      likelihood: 'Medium',
      impact: 'High',
      riskLevel: 'High',
      mitigation: 'Enhanced encryption, access controls',
      status: 'active'
    },
    {
      id: 2,
      category: 'Unauthorized Access',
      likelihood: 'Low',
      impact: 'High',
      riskLevel: 'Medium',
      mitigation: 'MFA implementation, regular audits',
      status: 'mitigated'
    },
    {
      id: 3,
      category: 'System Downtime',
      likelihood: 'Low',
      impact: 'Medium',
      riskLevel: 'Low',
      mitigation: 'Redundancy, backup systems',
      status: 'monitored'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Shield className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">HIPAA Compliance Dashboard</h1>
        </div>
        <p className="text-gray-600">Monitor and manage HIPAA compliance for healthcare client data protection</p>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-2xl font-bold text-blue-600">{complianceStatus.overall}%</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Overall Compliance</h3>
          <p className="text-sm text-gray-600">HIPAA compliance score</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-2xl font-bold text-green-600">{complianceStatus.administrative}%</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Administrative</h3>
          <p className="text-sm text-gray-600">Policies & procedures</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-2xl font-bold text-purple-600">{complianceStatus.physical}%</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Physical</h3>
          <p className="text-sm text-gray-600">Facility & device security</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Monitor className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-2xl font-bold text-orange-600">{complianceStatus.technical}%</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Technical</h3>
          <p className="text-sm text-gray-600">System & data security</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', label: 'Compliance Overview', icon: Shield },
              { id: 'audit', label: 'Audit Logs', icon: Eye },
              { id: 'risk', label: 'Risk Assessment', icon: AlertTriangle },
              { id: 'policies', label: 'Policies & Procedures', icon: FileText },
              { id: 'training', label: 'Training Records', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Compliance Overview Tab */}
        {activeTab === 'overview' && (
          <div className="p-6">
            <div className="space-y-8">
              {complianceAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div key={area.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center">
                        <Icon className="w-6 h-6 text-blue-600 mr-3" />
                        <h3 className="text-lg font-semibold text-gray-900">{area.title}</h3>
                      </div>
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-blue-600 mr-2">{area.status}%</span>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${area.status}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {area.items.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            {getStatusIcon(item.status)}
                            <span className="ml-3 text-sm font-medium text-gray-900">{item.name}</span>
                            {item.required && (
                              <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                                Required
                              </span>
                            )}
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(item.status)}`}>
                            {item.status.replace('-', ' ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'audit' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Security Audit Logs</h3>
              <div className="flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Export Logs
                </button>
                <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Timestamp
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Resource
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      IP Address
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.timestamp}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.action}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.resource}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.ipAddress}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          log.status === 'success' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Risk Assessment Tab */}
        {activeTab === 'risk' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Risk Assessment Matrix</h3>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Upload className="w-4 h-4 mr-2" />
                New Assessment
              </button>
            </div>

            <div className="space-y-4">
              {riskAssessments.map((risk) => (
                <div key={risk.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">{risk.category}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(risk.riskLevel)}`}>
                      {risk.riskLevel} Risk
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Likelihood</p>
                      <p className="text-sm text-gray-900">{risk.likelihood}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Impact</p>
                      <p className="text-sm text-gray-900">{risk.impact}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Status</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(risk.status)}`}>
                        {risk.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Last Updated</p>
                      <p className="text-sm text-gray-900">Nov 10, 2024</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">Mitigation Strategy</p>
                    <p className="text-sm text-gray-900">{risk.mitigation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Policies & Procedures Tab */}
        {activeTab === 'policies' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">HIPAA Policies & Procedures</h3>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Upload className="w-4 h-4 mr-2" />
                Upload Policy
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'HIPAA Security Policy', version: '2.1', updated: '2024-10-15', status: 'current' },
                { name: 'Privacy Policy', version: '1.8', updated: '2024-09-20', status: 'current' },
                { name: 'Incident Response Plan', version: '3.0', updated: '2024-11-01', status: 'current' },
                { name: 'Data Backup Procedures', version: '2.3', updated: '2024-08-15', status: 'review' },
                { name: 'Access Control Policy', version: '1.5', updated: '2024-07-10', status: 'review' },
                { name: 'Workforce Training Program', version: '2.0', updated: '2024-10-01', status: 'current' }
              ].map((policy, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-blue-600 mr-3" />
                      <h4 className="font-semibold text-gray-900">{policy.name}</h4>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      policy.status === 'current' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {policy.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Version:</strong> {policy.version}</p>
                    <p><strong>Last Updated:</strong> {policy.updated}</p>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button className="flex items-center px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </button>
                    <button className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Training Records Tab */}
        {activeTab === 'training' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">HIPAA Training Records</h3>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <UserCheck className="w-4 h-4 mr-2" />
                Schedule Training
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-green-50 rounded-lg p-6">
                <div className="flex items-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-green-600">95%</p>
                    <p className="text-sm text-green-700">Training Completion</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-blue-600">23</p>
                    <p className="text-sm text-blue-700">Trained Staff</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-6">
                <div className="flex items-center">
                  <Clock className="w-8 h-8 text-yellow-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-yellow-600">2</p>
                    <p className="text-sm text-yellow-700">Pending Training</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Training Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Expiration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Certificate
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {[
                    { name: 'Dr. Sarah Johnson', role: 'Practice Owner', date: '2024-10-15', expiration: '2025-10-15', status: 'current' },
                    { name: 'Maria Rodriguez', role: 'Medical Scribe', date: '2024-09-20', expiration: '2025-09-20', status: 'current' },
                    { name: 'John Smith', role: 'Virtual Assistant', date: '2024-08-10', expiration: '2025-08-10', status: 'current' },
                    { name: 'Sarah Chen', role: 'Billing Specialist', date: '2024-07-15', expiration: '2025-07-15', status: 'expiring' },
                    { name: 'Michael Johnson', role: 'Coordinator', date: '2024-06-01', expiration: '2025-06-01', status: 'expired' }
                  ].map((record, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {record.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.role}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {record.expiration}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          record.status === 'current' 
                            ? 'bg-green-100 text-green-800'
                            : record.status === 'expiring'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <button className="text-blue-600 hover:text-blue-800">
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HIPAACompliance;