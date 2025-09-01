import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  UserPlus, 
  UserMinus,
  Shield,
  Eye,
  Settings,
  Search,
  Filter
} from 'lucide-react';

interface UserGroupsProps {
  onNavigate: (view: string) => void;
}

const UserGroups: React.FC<UserGroupsProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<any>(null);

  const [userGroups, setUserGroups] = useState([
    {
      id: 1,
      name: 'Medical Scribes',
      description: 'Virtual assistants specialized in medical documentation and EMR management',
      memberCount: 8,
      permissions: ['view_patients', 'edit_records', 'generate_reports'],
      members: [
        { id: 1, name: 'Maria Rodriguez', email: 'maria.r@staffingfordoctors.com', role: 'Senior Medical Scribe' },
        { id: 2, name: 'David Kim', email: 'david.k@staffingfordoctors.com', role: 'Medical Scribe' },
        { id: 3, name: 'Lisa Chen', email: 'lisa.c@staffingfordoctors.com', role: 'Medical Scribe' }
      ],
      createdAt: '2024-01-15',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 2,
      name: 'Billing Specialists',
      description: 'Team responsible for medical billing, insurance claims, and payment processing',
      memberCount: 5,
      permissions: ['view_billing', 'process_payments', 'manage_claims'],
      members: [
        { id: 4, name: 'Sarah Chen', email: 'sarah.c@staffingfordoctors.com', role: 'Senior Billing Specialist' },
        { id: 5, name: 'Michael Torres', email: 'michael.t@staffingfordoctors.com', role: 'Billing Specialist' }
      ],
      createdAt: '2024-02-01',
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 3,
      name: 'Administrative Support',
      description: 'General administrative tasks, appointment scheduling, and patient communication',
      memberCount: 12,
      permissions: ['schedule_appointments', 'patient_communication', 'basic_admin'],
      members: [
        { id: 6, name: 'Emily Davis', email: 'emily.d@staffingfordoctors.com', role: 'Administrative Assistant' },
        { id: 7, name: 'John Smith', email: 'john.s@staffingfordoctors.com', role: 'Virtual Assistant' },
        { id: 8, name: 'Michael Johnson', email: 'michael.j@staffingfordoctors.com', role: 'Appointment Coordinator' }
      ],
      createdAt: '2024-01-20',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      id: 4,
      name: 'Insurance Verification',
      description: 'Specialists in insurance verification, prior authorizations, and benefits checking',
      memberCount: 4,
      permissions: ['verify_insurance', 'prior_auth', 'benefits_check'],
      members: [
        { id: 9, name: 'Amanda Wilson', email: 'amanda.w@staffingfordoctors.com', role: 'Insurance Specialist' }
      ],
      createdAt: '2024-03-01',
      color: 'bg-orange-100 text-orange-800'
    }
  ]);

  const [newGroup, setNewGroup] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  const availablePermissions = [
    { id: 'view_patients', label: 'View Patient Records', category: 'Medical' },
    { id: 'edit_records', label: 'Edit Medical Records', category: 'Medical' },
    { id: 'generate_reports', label: 'Generate Reports', category: 'Medical' },
    { id: 'view_billing', label: 'View Billing Information', category: 'Billing' },
    { id: 'process_payments', label: 'Process Payments', category: 'Billing' },
    { id: 'manage_claims', label: 'Manage Insurance Claims', category: 'Billing' },
    { id: 'schedule_appointments', label: 'Schedule Appointments', category: 'Administrative' },
    { id: 'patient_communication', label: 'Patient Communication', category: 'Administrative' },
    { id: 'basic_admin', label: 'Basic Administrative Tasks', category: 'Administrative' },
    { id: 'verify_insurance', label: 'Verify Insurance', category: 'Insurance' },
    { id: 'prior_auth', label: 'Prior Authorizations', category: 'Insurance' },
    { id: 'benefits_check', label: 'Benefits Verification', category: 'Insurance' }
  ];

  const filteredGroups = userGroups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const group = {
      id: userGroups.length + 1,
      ...newGroup,
      memberCount: 0,
      members: [],
      createdAt: new Date().toISOString().split('T')[0],
      color: 'bg-gray-100 text-gray-800'
    };
    setUserGroups(prev => [...prev, group]);
    setNewGroup({ name: '', description: '', permissions: [] });
    setShowCreateModal(false);
    alert('User group created successfully!');
  };

  const handleEditGroup = (e: React.FormEvent) => {
    e.preventDefault();
    setUserGroups(prev => prev.map(group => 
      group.id === editingGroup.id ? { ...group, ...editingGroup } : group
    ));
    setShowEditModal(false);
    setEditingGroup(null);
    alert('User group updated successfully!');
  };

  const handleDeleteGroup = (groupId: number) => {
    if (confirm('Are you sure you want to delete this user group? This action cannot be undone.')) {
      setUserGroups(prev => prev.filter(group => group.id !== groupId));
      alert('User group deleted successfully!');
    }
  };

  const openEditModal = (group: any) => {
    setEditingGroup({ ...group });
    setShowEditModal(true);
  };

  const togglePermission = (permissionId: string, isNewGroup = false) => {
    if (isNewGroup) {
      setNewGroup(prev => ({
        ...prev,
        permissions: prev.permissions.includes(permissionId)
          ? prev.permissions.filter(p => p !== permissionId)
          : [...prev.permissions, permissionId]
      }));
    } else if (editingGroup) {
      setEditingGroup(prev => ({
        ...prev,
        permissions: prev.permissions.includes(permissionId)
          ? prev.permissions.filter(p => p !== permissionId)
          : [...prev.permissions, permissionId]
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">User Groups</h1>
            <p className="text-gray-600">Organize your virtual staff into groups with specific permissions</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Groups</p>
              <p className="text-2xl font-bold text-gray-900">{userGroups.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">
                {userGroups.reduce((sum, group) => sum + group.memberCount, 0)}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <UserPlus className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Group Size</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(userGroups.reduce((sum, group) => sum + group.memberCount, 0) / userGroups.length)}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Permissions</p>
              <p className="text-2xl font-bold text-gray-900">{availablePermissions.length}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search user groups..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            {/* Group Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-500">{group.memberCount} members</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSelectedGroup(selectedGroup === group.id ? null : group.id)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openEditModal(group)}
                  className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteGroup(group.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4">{group.description}</p>

            {/* Permissions */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Permissions</h4>
              <div className="flex flex-wrap gap-2">
                {group.permissions.slice(0, 3).map((permission) => {
                  const perm = availablePermissions.find(p => p.id === permission);
                  return (
                    <span key={permission} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {perm?.label}
                    </span>
                  );
                })}
                {group.permissions.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    +{group.permissions.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Members Preview */}
            {selectedGroup === group.id && (
              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Members</h4>
                <div className="space-y-2">
                  {group.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </div>
                      <span className="text-xs text-gray-600">{member.role}</span>
                    </div>
                  ))}
                  {group.members.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">No members assigned yet</p>
                  )}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-gray-500 mt-4">
              <span>Created: {group.createdAt}</span>
              <span className={`px-2 py-1 rounded-full ${group.color}`}>
                Active
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Create New User Group</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateGroup} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Name
                </label>
                <input
                  type="text"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter group name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newGroup.description}
                  onChange={(e) => setNewGroup(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the purpose of this group"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Permissions
                </label>
                <div className="space-y-4">
                  {['Medical', 'Billing', 'Administrative', 'Insurance'].map(category => (
                    <div key={category}>
                      <h4 className="font-medium text-gray-900 mb-2">{category}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {availablePermissions
                          .filter(perm => perm.category === category)
                          .map(permission => (
                            <label key={permission.id} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={newGroup.permissions.includes(permission.id)}
                                onChange={() => togglePermission(permission.id, true)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-2 text-sm text-gray-700">{permission.label}</span>
                            </label>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Group Modal */}
      {showEditModal && editingGroup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Edit User Group</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleEditGroup} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Name
                </label>
                <input
                  type="text"
                  value={editingGroup.name}
                  onChange={(e) => setEditingGroup(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={editingGroup.description}
                  onChange={(e) => setEditingGroup(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Permissions
                </label>
                <div className="space-y-4">
                  {['Medical', 'Billing', 'Administrative', 'Insurance'].map(category => (
                    <div key={category}>
                      <h4 className="font-medium text-gray-900 mb-2">{category}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {availablePermissions
                          .filter(perm => perm.category === category)
                          .map(permission => (
                            <label key={permission.id} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={editingGroup.permissions.includes(permission.id)}
                                onChange={() => togglePermission(permission.id)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-2 text-sm text-gray-700">{permission.label}</span>
                            </label>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserGroups;