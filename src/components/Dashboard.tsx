import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  UserPlus, 
  Calendar,
  ArrowRight,
  DollarSign,
  AlertCircle,
  Star,
  BarChart3,
  MessageSquare
} from 'lucide-react';

interface DashboardProps {
  user: { name: string; email: string; company: string } | null;
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  const stats = [
    {
      title: 'Active Virtual Assistants',
      value: '12',
      icon: Users,
      color: 'bg-blue-500',
      change: '+2 this month'
    },
    {
      title: 'Weekly Productivity',
      value: '94%',
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+8% from last week'
    },
    {
      title: 'Cost Savings',
      value: '$18,500',
      icon: DollarSign,
      color: 'bg-purple-500',
      change: 'vs traditional hiring'
    },
    {
      title: 'Client Satisfaction',
      value: '4.8/5',
      icon: Star,
      color: 'bg-orange-500',
      change: 'Average rating'
    }
  ];

  const recentActivity = [
    {
      message: 'New VA Maria Rodriguez started today',
      time: '2 hours ago',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      message: 'Weekly productivity report available',
      time: '4 hours ago',
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      message: 'Invoice #INV-2024-0156 generated',
      time: '1 day ago',
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      message: 'Low productivity alert for John Smith',
      time: '2 days ago',
      icon: AlertCircle,
      color: 'text-red-600'
    }
  ];

  const quickActions = [
    {
      title: 'Hire New VA',
      description: 'Find and hire qualified virtual assistants',
      action: () => onNavigate('hire'),
      icon: UserPlus,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'View Candidates',
      description: 'Review pre-screened candidates',
      action: () => onNavigate('candidates'),
      icon: Users,
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'View Productivity',
      description: 'Check team performance metrics',
      action: () => onNavigate('productivity'),
      icon: BarChart3,
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {greeting}, {user?.name?.split(' ')[1] || 'there'}!
        </h1>
        <p className="text-gray-600">Here's what's happening with your virtual staff today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="xl:col-span-1">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className={`w-full ${action.color} text-white p-6 rounded-xl text-left transition-colors`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Icon className="w-6 h-6" />
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold mb-2">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="xl:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="divide-y divide-gray-100">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`${activity.color} bg-opacity-10 p-2 rounded-lg`}>
                        <Icon className={`w-5 h-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {activity.message}
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Candidates Section */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Featured Candidates</h2>
            <p className="text-gray-600">Pre-screened candidates ready to start immediately</p>
          </div>
          <button
            onClick={() => onNavigate('candidates')}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Candidates
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Ana Sofia Martinez',
              role: 'Medical Scribe',
              rating: 4.9,
              rate: 15,
              image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400',
              skills: ['Epic EMR', 'Medical Terminology', 'ICD-10']
            },
            {
              name: 'Michael Chen',
              role: 'Billing Specialist',
              rating: 4.8,
              rate: 16,
              image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400',
              skills: ['Medical Billing', 'Insurance Claims', 'Revenue Cycle']
            },
            {
              name: 'Isabella Rodriguez',
              role: 'Virtual Assistant',
              rating: 4.7,
              rate: 12,
              image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400',
              skills: ['Administrative Support', 'Patient Communication']
            }
          ].map((candidate, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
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

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(candidate.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">({candidate.rating})</span>
                </div>
                <span className="text-sm font-medium text-gray-900">${candidate.rate}/hr</span>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {candidate.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onNavigate('candidates')}
                className="w-full px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Client Success Manager */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl p-6 border border-blue-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-xl">JM</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Jessica Martinez</h3>
              <p className="text-gray-600 mb-1">Your Client Success Manager</p>
              <p className="text-sm text-gray-500">jessica.martinez@staffingfordoctors.com</p>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Call
            </button>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <MessageSquare className="w-4 h-4 mr-2" />
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;