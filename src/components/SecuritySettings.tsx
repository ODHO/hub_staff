import React, { useState } from 'react';
import { 
  Shield, 
  Key, 
  Lock, 
  Eye, 
  EyeOff, 
  Smartphone, 
  Mail, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Settings,
  Database,
  Monitor,
  UserCheck,
  FileText
} from 'lucide-react';

interface SecuritySettingsProps {
  onNavigate: (view: string) => void;
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('authentication');
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState(15);
  const [passwordPolicy, setPasswordPolicy] = useState({
    minLength: 12,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSymbols: true,
    rotationDays: 90
  });

  const [encryptionSettings, setEncryptionSettings] = useState({
    atRest: 'AES-256',
    inTransit: 'TLS 1.3',
    keyRotation: 'Automatic',
    backupEncryption: true
  });

  const securityMetrics = [
    {
      title: 'Security Score',
      value: '94%',
      icon: Shield,
      color: 'bg-green-500',
      status: 'excellent'
    },
    {
      title: 'Failed Logins (24h)',
      value: '3',
      icon: AlertTriangle,
      color: 'bg-yellow-500',
      status: 'normal'
    },
    {
      title: 'Active Sessions',
      value: '47',
      icon: Monitor,
      color: 'bg-blue-500',
      status: 'normal'
    },
    {
      title: 'MFA Adoption',
      value: '98%',
      icon: Smartphone,
      color: 'bg-purple-500',
      status: 'excellent'
    }
  ];

  const auditEvents = [
    {
      timestamp: '2024-11-10 14:30:00',
      event: 'Password Policy Updated',
      user: 'Admin User',
      severity: 'medium',
      details: 'Minimum length increased to 12 characters'
    },
    {
      timestamp: '2024-11-10 13:45:00',
      event: 'MFA Enabled',
      user: 'Dr. Sarah Johnson',
      severity: 'low',
      details: 'Two-factor authentication activated'
    },
    {
      timestamp: '2024-11-10 12:20:00',
      event: 'Failed Login Attempt',
      user: 'Unknown',
      severity: 'high',
      details: 'Multiple failed attempts from IP 203.0.113.45'
    },
    {
      timestamp: '2024-11-10 11:15:00',
      event: 'Encryption Key Rotated',
      user: 'System',
      severity: 'low',
      details: 'Automatic key rotation completed'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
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
          <h1 className="text-3xl font-bold text-gray-900">Security Settings</h1>
        </div>
        <p className="text-gray-600">Configure security policies and monitor system security</p>
      </div>

      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {securityMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</p>
                <p className={`text-sm ${
                  metric.status === 'excellent' ? 'text-green-600' : 
                  metric.status === 'normal' ? 'text-blue-600' : 'text-red-600'
                }`}>
                  {metric.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'authentication', label: 'Authentication', icon: Key },
              { id: 'encryption', label: 'Encryption', icon: Lock },
              { id: 'access', label: 'Access Control', icon: UserCheck },
              { id: 'monitoring', label: 'Security Monitoring', icon: Eye },
              { id: 'audit', label: 'Audit Logs', icon: FileText }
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

        {/* Authentication Tab */}
        {activeTab === 'authentication' && (
          <div className="p-6">
            <div className="space-y-8">
              {/* Multi-Factor Authentication */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Factor Authentication</h3>
                    <p className="text-gray-600">Require additional verification for enhanced security</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mfaEnabled}
                      onChange={(e) => setMfaEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <Smartphone className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">Authenticator App</span>
                    </div>
                    <p className="text-sm text-gray-600">Google Authenticator, Authy, or similar</p>
                    <label className="flex items-center mt-3">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-700">Enabled</span>
                    </label>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <Mail className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">Email Verification</span>
                    </div>
                    <p className="text-sm text-gray-600">Send verification codes via email</p>
                    <label className="flex items-center mt-3">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-700">Enabled</span>
                    </label>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <Smartphone className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">SMS Verification</span>
                    </div>
                    <p className="text-sm text-gray-600">Send codes via text message</p>
                    <label className="flex items-center mt-3">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-700">Disabled</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Session Management */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Session Management</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Timeout (minutes)
                    </label>
                    <select
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value={5}>5 minutes</option>
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={60}>1 hour</option>
                      <option value={120}>2 hours</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">Automatically log out inactive users</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Session Duration
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value={4}>4 hours</option>
                      <option value={8}>8 hours</option>
                      <option value={12}>12 hours</option>
                      <option value={24}>24 hours</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">Force re-authentication after this time</p>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">Limit to one concurrent session per user</span>
                  </label>
                </div>
              </div>

              {/* Password Policy */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Password Policy</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Length
                    </label>
                    <input
                      type="number"
                      value={passwordPolicy.minLength}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, minLength: parseInt(e.target.value) }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="8"
                      max="32"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password Rotation (days)
                    </label>
                    <select
                      value={passwordPolicy.rotationDays}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, rotationDays: parseInt(e.target.value) }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value={30}>30 days</option>
                      <option value={60}>60 days</option>
                      <option value={90}>90 days</option>
                      <option value={180}>180 days</option>
                      <option value={365}>1 year</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={passwordPolicy.requireUppercase}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, requireUppercase: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="ml-2 text-sm text-gray-700">Require uppercase letters</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={passwordPolicy.requireLowercase}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, requireLowercase: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="ml-2 text-sm text-gray-700">Require lowercase letters</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={passwordPolicy.requireNumbers}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, requireNumbers: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="ml-2 text-sm text-gray-700">Require numbers</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={passwordPolicy.requireSymbols}
                      onChange={(e) => setPasswordPolicy(prev => ({ ...prev, requireSymbols: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="ml-2 text-sm text-gray-700">Require special characters</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Encryption Tab */}
        {activeTab === 'encryption' && (
          <div className="p-6">
            <div className="space-y-8">
              {/* Data Encryption */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Encryption</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center mb-3">
                      <Database className="w-5 h-5 text-green-600 mr-2" />
                      <span className="font-medium text-gray-900">Encryption at Rest</span>
                      <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Algorithm: {encryptionSettings.atRest}</p>
                    <p className="text-sm text-green-700">All data encrypted in database</p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center mb-3">
                      <Lock className="w-5 h-5 text-green-600 mr-2" />
                      <span className="font-medium text-gray-900">Encryption in Transit</span>
                      <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Protocol: {encryptionSettings.inTransit}</p>
                    <p className="text-sm text-green-700">All communications encrypted</p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-medium text-gray-900 mb-4">Key Management</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="font-medium text-gray-900 mb-2">Key Rotation</p>
                      <p className="text-sm text-gray-600">{encryptionSettings.keyRotation}</p>
                      <p className="text-xs text-green-600 mt-1">Every 90 days</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="font-medium text-gray-900 mb-2">Key Storage</p>
                      <p className="text-sm text-gray-600">Hardware Security Module</p>
                      <p className="text-xs text-green-600 mt-1">FIPS 140-2 Level 3</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="font-medium text-gray-900 mb-2">Backup Encryption</p>
                      <p className="text-sm text-gray-600">
                        {encryptionSettings.backupEncryption ? 'Enabled' : 'Disabled'}
                      </p>
                      <p className="text-xs text-green-600 mt-1">AES-256 encrypted</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certificate Management */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">SSL/TLS Certificates</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Primary Domain Certificate</p>
                      <p className="text-sm text-gray-600">*.staffingfordoctors.com</p>
                      <p className="text-xs text-gray-500">Expires: March 15, 2025</p>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm text-green-700">Valid</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">API Certificate</p>
                      <p className="text-sm text-gray-600">api.staffingfordoctors.com</p>
                      <p className="text-xs text-gray-500">Expires: June 20, 2025</p>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm text-green-700">Valid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Access Control Tab */}
        {activeTab === 'access' && (
          <div className="p-6">
            <div className="space-y-8">
              {/* Role-Based Access Control */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Role-Based Access Control</h3>
                
                <div className="space-y-4">
                  {[
                    { role: 'Super Admin', users: 2, permissions: 'Full system access', color: 'bg-red-100 text-red-800' },
                    { role: 'Admin', users: 5, permissions: 'User management, billing, reports', color: 'bg-orange-100 text-orange-800' },
                    { role: 'Manager', users: 12, permissions: 'Staff management, productivity', color: 'bg-blue-100 text-blue-800' },
                    { role: 'Client', users: 150, permissions: 'Dashboard, staff view, billing', color: 'bg-green-100 text-green-800' },
                    { role: 'Virtual Assistant', users: 500, permissions: 'Timesheet, profile, tasks', color: 'bg-purple-100 text-purple-800' }
                  ].map((role, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <UserCheck className="w-5 h-5 text-gray-600 mr-3" />
                        <div>
                          <p className="font-medium text-gray-900">{role.role}</p>
                          <p className="text-sm text-gray-600">{role.permissions}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${role.color}`}>
                          {role.users} users
                        </span>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* IP Restrictions */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">IP Access Restrictions</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center mb-4">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-700">Enable IP restrictions for admin accounts</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Allowed IP Addresses
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="192.168.1.0/24&#10;10.0.0.0/8&#10;203.0.113.45"
                    />
                    <p className="text-sm text-gray-500 mt-1">Enter IP addresses or CIDR blocks, one per line</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Monitoring Tab */}
        {activeTab === 'monitoring' && (
          <div className="p-6">
            <div className="space-y-8">
              {/* Real-time Alerts */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Security Alerts</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Alert Thresholds</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Failed Login Attempts
                        </label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value={3}>3 attempts</option>
                          <option value={5}>5 attempts</option>
                          <option value={10}>10 attempts</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Unusual Access Patterns
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          <span className="ml-2 text-sm text-gray-700">Enable anomaly detection</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Notification Settings</h4>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span className="ml-2 text-sm text-gray-700">Email notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span className="ml-2 text-sm text-gray-700">SMS notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span className="ml-2 text-sm text-gray-700">Dashboard alerts</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Scanning */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Vulnerability Scanning</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="font-medium text-gray-900">Last Scan</span>
                    </div>
                    <p className="text-sm text-gray-600">November 9, 2024</p>
                    <p className="text-sm text-green-700">No vulnerabilities found</p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <Clock className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">Next Scan</span>
                    </div>
                    <p className="text-sm text-gray-600">November 16, 2024</p>
                    <p className="text-sm text-blue-700">Scheduled weekly</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center mb-3">
                      <Settings className="w-5 h-5 text-gray-600 mr-2" />
                      <span className="font-medium text-gray-900">Scan Type</span>
                    </div>
                    <p className="text-sm text-gray-600">Comprehensive</p>
                    <p className="text-sm text-gray-700">All systems included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'audit' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Security Audit Events</h3>
              <div className="flex space-x-3">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">All Severities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Export
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {auditEvents.map((event, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3 ${
                        event.severity === 'high' ? 'bg-red-500' :
                        event.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <h4 className="font-medium text-gray-900">{event.event}</h4>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">User:</span> {event.user}
                    </div>
                    <div>
                      <span className="font-medium">Time:</span> {event.timestamp}
                    </div>
                    <div>
                      <span className="font-medium">Details:</span> {event.details}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-end">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Save Security Settings
        </button>
      </div>
    </div>
  );
};

export default SecuritySettings;