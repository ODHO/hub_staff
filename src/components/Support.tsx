import React, { useState } from 'react';
import { 
  Plus, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Filter,
  Search,
  Send,
  Paperclip,
  User
} from 'lucide-react';

interface SupportProps {
  onNavigate: (view: string) => void;
}

const Support: React.FC<SupportProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('tickets');
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [newTicketForm, setNewTicketForm] = useState({
    category: '',
    priority: '',
    subject: '',
    message: ''
  });

  const tickets = [
    {
      id: 'T-2024-001',
      subject: 'VA Performance Issue - John Smith',
      category: 'VA Issue',
      priority: 'High',
      status: 'open',
      createdAt: '2024-11-10T10:30:00Z',
      updatedAt: '2024-11-10T14:45:00Z',
      assignedTo: 'Sarah Wilson',
      messages: [
        {
          id: 1,
          sender: 'Dr. Sarah Johnson',
          message: 'John Smith has been showing low productivity (78%) and extended idle times. Can we review his performance?',
          timestamp: '2024-11-10T10:30:00Z',
          isStaff: false
        },
        {
          id: 2,
          sender: 'Sarah Wilson',
          message: 'Thank you for reaching out. I\'ve reviewed John\'s performance metrics and will schedule a coaching session with him. I\'ll also adjust his task assignments to better match his strengths.',
          timestamp: '2024-11-10T14:45:00Z',
          isStaff: true
        }
      ]
    },
    {
      id: 'T-2024-002',
      subject: 'Billing Question - October Invoice',
      category: 'Billing',
      priority: 'Medium',
      status: 'resolved',
      createdAt: '2024-11-08T09:15:00Z',
      updatedAt: '2024-11-09T16:20:00Z',
      assignedTo: 'Mike Chen',
      messages: [
        {
          id: 1,
          sender: 'Dr. Sarah Johnson',
          message: 'I have a question about the platform fee on my October invoice. Can you explain what this covers?',
          timestamp: '2024-11-08T09:15:00Z',
          isStaff: false
        },
        {
          id: 2,
          sender: 'Mike Chen',
          message: 'The platform fee covers our technology infrastructure, training programs, quality assurance, and 24/7 support. I\'ve sent you a detailed breakdown via email.',
          timestamp: '2024-11-09T16:20:00Z',
          isStaff: true
        }
      ]
    },
    {
      id: 'T-2024-003',
      subject: 'New VA Request - Urgent',
      category: 'Technical',
      priority: 'High',
      status: 'in-progress',
      createdAt: '2024-11-09T15:30:00Z',
      updatedAt: '2024-11-10T08:15:00Z',
      assignedTo: 'Jessica Martinez',
      messages: [
        {
          id: 1,
          sender: 'Dr. Sarah Johnson',
          message: 'We need to hire an additional billing specialist urgently due to increased patient volume. Can this be expedited?',
          timestamp: '2024-11-09T15:30:00Z',
          isStaff: false
        },
        {
          id: 2,
          sender: 'Jessica Martinez',
          message: 'I understand the urgency. I\'ve fast-tracked your request and we should have qualified candidates for you to review by tomorrow morning.',
          timestamp: '2024-11-10T08:15:00Z',
          isStaff: true
        }
      ]
    },
    {
      id: 'T-2024-004',
      subject: 'EMR Integration Support',
      category: 'Technical',
      priority: 'Low',
      status: 'open',
      createdAt: '2024-11-07T11:20:00Z',
      updatedAt: '2024-11-07T11:20:00Z',
      assignedTo: 'Alex Rodriguez',
      messages: [
        {
          id: 1,
          sender: 'Dr. Sarah Johnson',
          message: 'Need help setting up Epic integration for our new medical scribe. What information do you need from us?',
          timestamp: '2024-11-07T11:20:00Z',
          isStaff: false
        }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <MessageSquare className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-orange-100 text-orange-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Support ticket created successfully! You will receive a response within 4 hours.');
    setShowNewTicket(false);
    setNewTicketForm({ category: '', priority: '', subject: '', message: '' });
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Support Center</h1>
        <p className="text-gray-600">Get help from our support team and manage your tickets</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Open Tickets</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Resolved</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Response</p>
              <p className="text-2xl font-bold text-gray-900">2.5h</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <MessageSquare className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tickets List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Support Tickets</h2>
                <button
                  onClick={() => setShowNewTicket(true)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Ticket
                </button>
              </div>

              {/* Search and Filter */}
              <div className="flex space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tickets..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">All Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  onClick={() => setSelectedTicket(selectedTicket === parseInt(ticket.id.split('-')[2]) ? null : parseInt(ticket.id.split('-')[2]))}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(ticket.status)}
                      <div>
                        <h3 className="font-semibold text-gray-900">{ticket.subject}</h3>
                        <p className="text-sm text-gray-600">#{ticket.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(ticket.status)}`}>
                        {ticket.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Category: {ticket.category}</span>
                    <span>Updated: {formatTimestamp(ticket.updatedAt)}</span>
                  </div>

                  {selectedTicket === parseInt(ticket.id.split('-')[2]) && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-900 mb-4">Conversation</h4>
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {ticket.messages.map((message) => (
                          <div key={message.id} className={`flex ${message.isStaff ? 'justify-start' : 'justify-end'}`}>
                            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                              message.isStaff 
                                ? 'bg-gray-100 text-gray-900' 
                                : 'bg-blue-600 text-white'
                            }`}>
                              <div className="flex items-center mb-2">
                                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center mr-2">
                                  <User className="w-3 h-3" />
                                </div>
                                <span className="text-xs font-medium">{message.sender}</span>
                              </div>
                              <p className="text-sm">{message.message}</p>
                              <p className="text-xs mt-2 opacity-70">
                                {formatTimestamp(message.timestamp)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {ticket.status !== 'resolved' && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="flex space-x-3">
                            <input
                              type="text"
                              placeholder="Type your message..."
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                              <Send className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* New Ticket Form or Support Info */}
        <div className="lg:col-span-1">
          {showNewTicket ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Create New Ticket</h3>
                <button
                  onClick={() => setShowNewTicket(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={newTicketForm.category}
                    onChange={(e) => setNewTicketForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Billing">Billing</option>
                    <option value="Technical">Technical</option>
                    <option value="VA Issue">VA Issue</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={newTicketForm.priority}
                    onChange={(e) => setNewTicketForm(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={newTicketForm.subject}
                    onChange={(e) => setNewTicketForm(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief description of the issue"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={newTicketForm.message}
                    onChange={(e) => setNewTicketForm(prev => ({ ...prev, message: e.target.value }))}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe your issue in detail"
                    required
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowNewTicket(false)}
                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Ticket
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Support Contact */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Support Contact</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Emergency Support</p>
                    <p className="text-sm text-gray-600">24/7 Phone: +1 (800) 123-4567</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email Support</p>
                    <p className="text-sm text-gray-600">support@staffingfordoctors.com</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Response Time</p>
                    <p className="text-sm text-gray-600">Average: 2.5 hours</p>
                  </div>
                </div>
              </div>

              {/* Knowledge Base */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Help</h3>
                <div className="space-y-3">
                  <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                    How to manage virtual assistants
                  </a>
                  <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                    Understanding productivity metrics
                  </a>
                  <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                    Billing and payment FAQ
                  </a>
                  <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                    EMR integration guide
                  </a>
                  <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                    Security and compliance
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;