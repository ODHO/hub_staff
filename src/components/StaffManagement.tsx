import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  MessageSquare, 
  UserX, 
  Clock,
  TrendingUp,
  Mail,
  Phone,
  DollarSign,
  Gift,
  Camera,
  Edit3,
  Plus,
  X,
  Check
} from 'lucide-react';

interface StaffManagementProps {
  onNavigate: (view: string) => void;
}

const StaffManagement: React.FC<StaffManagementProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterProductivity, setFilterProductivity] = useState('all');
  const [selectedStaff, setSelectedStaff] = useState<number | null>(null);
  const [showPayRateModal, setShowPayRateModal] = useState(false);
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [showScreenshots, setShowScreenshots] = useState(false);
  const [editingStaff, setEditingStaff] = useState<number | null>(null);

  const [virtualStaff, setVirtualStaff] = useState([
    {
      id: 1,
      name: 'Maria Rodriguez',
      role: 'Medical Scribe',
      email: 'maria.r@staffingfordoctors.com',
      phone: '+1 (555) 123-4567',
      status: 'active',
      clockedIn: true,
      productivity: 96,
      hoursWeek: 38.5,
      hireDate: '2024-01-15',
      avatar: 'MR',
      payRate: 15.00,
      totalEarnings: 2400.00,
      bonuses: [
        { date: '2024-10-01', amount: 100, reason: 'Excellent performance' },
        { date: '2024-09-15', amount: 50, reason: 'Client feedback bonus' }
      ],
      screenshots: [
        { id: 1, timestamp: '2024-11-10 14:30', url: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'High' },
        { id: 2, timestamp: '2024-11-10 14:15', url: 'https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'Medium' },
        { id: 3, timestamp: '2024-11-10 14:00', url: 'https://images.pexels.com/photos/4386465/pexels-photo-4386465.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'High' },
        { id: 4, timestamp: '2024-11-10 13:45', url: 'https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'Low' }
      ]
    },
    {
      id: 2,
      name: 'John Smith',
      role: 'Virtual Assistant',
      email: 'john.s@staffingfordoctors.com',
      phone: '+1 (555) 234-5678',
      status: 'active',
      clockedIn: false,
      productivity: 78,
      hoursWeek: 35.2,
      hireDate: '2024-02-20',
      avatar: 'JS',
      payRate: 12.00,
      totalEarnings: 1680.00,
      bonuses: [],
      screenshots: [
        { id: 1, timestamp: '2024-11-10 12:30', url: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'Medium' },
        { id: 2, timestamp: '2024-11-10 12:15', url: 'https://images.pexels.com/photos/4386339/pexels-photo-4386339.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'Low' }
      ]
    },
    {
      id: 3,
      name: 'Sarah Chen',
      role: 'Billing Specialist',
      email: 'sarah.c@staffingfordoctors.com',
      phone: '+1 (555) 345-6789',
      status: 'active',
      clockedIn: true,
      productivity: 94,
      hoursWeek: 40.0,
      hireDate: '2024-03-10',
      avatar: 'SC',
      payRate: 16.00,
      totalEarnings: 2560.00,
      bonuses: [
        { date: '2024-10-15', amount: 75, reason: 'Process improvement suggestion' }
      ],
      screenshots: [
        { id: 1, timestamp: '2024-11-10 15:00', url: 'https://images.pexels.com/photos/4386433/pexels-photo-4386433.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'High' },
        { id: 2, timestamp: '2024-11-10 14:45', url: 'https://images.pexels.com/photos/4386454/pexels-photo-4386454.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'High' }
      ]
    },
    {
      id: 4,
      name: 'Michael Johnson',
      role: 'Appointment Coordinator',
      email: 'michael.j@staffingfordoctors.com',
      phone: '+1 (555) 456-7890',
      status: 'active',
      clockedIn: true,
      productivity: 89,
      hoursWeek: 37.8,
      hireDate: '2024-01-30',
      avatar: 'MJ',
      payRate: 13.50,
      totalEarnings: 2025.00,
      bonuses: [
        { date: '2024-09-30', amount: 60, reason: 'Customer service excellence' }
      ],
      screenshots: [
        { id: 1, timestamp: '2024-11-10 13:30', url: 'https://images.pexels.com/photos/4386367/pexels-photo-4386367.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'Medium' }
      ]
    },
    {
      id: 5,
      name: 'Emily Davis',
      role: 'Insurance Verification',
      email: 'emily.d@staffingfordoctors.com',
      phone: '+1 (555) 567-8901',
      status: 'active',
      clockedIn: false,
      productivity: 91,
      hoursWeek: 39.5,
      hireDate: '2024-02-05',
      avatar: 'ED',
      payRate: 14.50,
      totalEarnings: 2175.00,
      bonuses: [
        { date: '2024-10-20', amount: 80, reason: 'Zero claim rejections this month' }
      ],
      screenshots: [
        { id: 1, timestamp: '2024-11-10 11:15', url: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400', activity: 'High' }
      ]
    }
  ]);

  const [payRateForm, setPayRateForm] = useState({
    staffId: 0,
    newRate: '',
    effectiveDate: '',
    reason: ''
  });

  const [bonusForm, setBonusForm] = useState({
    staffId: 0,
    amount: '',
    reason: ''
  });

  const filteredStaff = virtualStaff.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || staff.role.toLowerCase().includes(filterRole.toLowerCase());
    const matchesProductivity = filterProductivity === 'all' || 
                               (filterProductivity === 'high' && staff.productivity >= 90) ||
                               (filterProductivity === 'medium' && staff.productivity >= 80 && staff.productivity < 90) ||
                               (filterProductivity === 'low' && staff.productivity < 80);
    
    return matchesSearch && matchesRole && matchesProductivity;
  });

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 90) return 'text-green-600 bg-green-100';
    if (productivity >= 80) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getActivityColor = (activity: string) => {
    switch (activity) {
      case 'High': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handlePayRateUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setVirtualStaff(prev => prev.map(staff => 
      staff.id === payRateForm.staffId 
        ? { ...staff, payRate: parseFloat(payRateForm.newRate) }
        : staff
    ));
    setShowPayRateModal(false);
    setPayRateForm({ staffId: 0, newRate: '', effectiveDate: '', reason: '' });
    alert('Pay rate updated successfully!');
  };

  const handleBonusGive = (e: React.FormEvent) => {
    e.preventDefault();
    setVirtualStaff(prev => prev.map(staff => 
      staff.id === bonusForm.staffId 
        ? { 
            ...staff, 
            bonuses: [
              { 
                date: new Date().toISOString().split('T')[0], 
                amount: parseFloat(bonusForm.amount), 
                reason: bonusForm.reason 
              },
              ...staff.bonuses
            ]
          }
        : staff
    ));
    setShowBonusModal(false);
    setBonusForm({ staffId: 0, amount: '', reason: '' });
    alert('Bonus awarded successfully!');
  };

  const openPayRateModal = (staffId: number) => {
    const staff = virtualStaff.find(s => s.id === staffId);
    setPayRateForm({
      staffId,
      newRate: staff?.payRate.toString() || '',
      effectiveDate: new Date().toISOString().split('T')[0],
      reason: ''
    });
    setShowPayRateModal(true);
  };

  const openBonusModal = (staffId: number) => {
    setBonusForm({
      staffId,
      amount: '',
      reason: ''
    });
    setShowBonusModal(true);
  };

  const openScreenshots = (staffId: number) => {
    setSelectedStaff(staffId);
    setShowScreenshots(true);
  };

  const selectedStaffData = virtualStaff.find(s => s.id === selectedStaff);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Virtual Staff Management</h1>
        <p className="text-gray-600">Monitor and manage your virtual assistant team</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search staff by name or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex space-x-4">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="scribe">Medical Scribe</option>
              <option value="assistant">Virtual Assistant</option>
              <option value="billing">Billing Specialist</option>
              <option value="coordinator">Appointment Coordinator</option>
              <option value="insurance">Insurance Verification</option>
            </select>

            <select
              value={filterProductivity}
              onChange={(e) => setFilterProductivity(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Productivity</option>
              <option value="high">High (90%+)</option>
              <option value="medium">Medium (80-89%)</option>
              <option value="low">Low (&lt;80%)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStaff.map((staff) => (
          <div key={staff.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">{staff.avatar}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{staff.name}</h3>
                  <p className="text-sm text-gray-500">{staff.role}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                staff.clockedIn ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
              }`}>
                {staff.clockedIn ? 'Clocked In' : 'Clocked Out'}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-2" />
                {staff.email}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 mr-2" />
                {staff.phone}
              </div>
            </div>

            {/* Pay Rate & Earnings */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Pay Rate</span>
                <button
                  onClick={() => openPayRateModal(staff.id)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-lg font-semibold text-gray-900">${staff.payRate}/hour</div>
              <div className="text-sm text-gray-600">Total Earned: ${staff.totalEarnings.toLocaleString()}</div>
              {staff.bonuses.length > 0 && (
                <div className="text-sm text-green-600 mt-1">
                  Last Bonus: ${staff.bonuses[0].amount} ({staff.bonuses[0].reason})
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getProductivityColor(staff.productivity)}`}>
                  {staff.productivity}%
                </div>
                <p className="text-xs text-gray-500 mt-1">Productivity</p>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">{staff.hoursWeek}h</div>
                <p className="text-xs text-gray-500">This Week</p>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => openScreenshots(staff.id)}
                className="flex items-center justify-center px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
              >
                <Camera className="w-4 h-4 mr-2" />
                Screenshots
              </button>
              <button
                onClick={() => openBonusModal(staff.id)}
                className="flex items-center justify-center px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
              >
                <Gift className="w-4 h-4 mr-2" />
                Bonus
              </button>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                <Eye className="w-4 h-4 mr-2" />
                View
              </button>
              <button className="flex-1 flex items-center justify-center px-3 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </button>
              <button className="flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                <UserX className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredStaff.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No staff found</h3>
          <p className="text-gray-500 mb-6">Try adjusting your search criteria or filters</p>
          <button
            onClick={() => onNavigate('hire')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Hire New Staff
          </button>
        </div>
      )}

      {/* Pay Rate Modal */}
      {showPayRateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Update Pay Rate</h3>
              <button
                onClick={() => setShowPayRateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handlePayRateUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Hourly Rate
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    step="0.25"
                    value={payRateForm.newRate}
                    onChange={(e) => setPayRateForm(prev => ({ ...prev, newRate: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="15.00"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Effective Date
                </label>
                <input
                  type="date"
                  value={payRateForm.effectiveDate}
                  onChange={(e) => setPayRateForm(prev => ({ ...prev, effectiveDate: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Change
                </label>
                <textarea
                  value={payRateForm.reason}
                  onChange={(e) => setPayRateForm(prev => ({ ...prev, reason: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Performance improvement, market adjustment, etc."
                  required
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowPayRateModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Rate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bonus Modal */}
      {showBonusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Award Bonus</h3>
              <button
                onClick={() => setShowBonusModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleBonusGive} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bonus Amount
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    step="0.01"
                    value={bonusForm.amount}
                    onChange={(e) => setBonusForm(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="100.00"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Bonus
                </label>
                <textarea
                  value={bonusForm.reason}
                  onChange={(e) => setBonusForm(prev => ({ ...prev, reason: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Excellent performance, client feedback, milestone achievement, etc."
                  required
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowBonusModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Award Bonus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Screenshots Modal */}
      {showScreenshots && selectedStaffData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Screenshots - {selectedStaffData.name}
                </h3>
                <p className="text-sm text-gray-600">Recent activity screenshots</p>
              </div>
              <button
                onClick={() => setShowScreenshots(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedStaffData.screenshots.map((screenshot) => (
                <div key={screenshot.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      {screenshot.timestamp}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActivityColor(screenshot.activity)}`}>
                      {screenshot.activity} Activity
                    </span>
                  </div>
                  <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={screenshot.url}
                      alt={`Screenshot from ${screenshot.timestamp}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>

            {selectedStaffData.screenshots.length === 0 && (
              <div className="text-center py-12">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Screenshots Available</h4>
                <p className="text-gray-600">Screenshots will appear here when the agent is active</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;