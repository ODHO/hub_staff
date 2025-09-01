import React, { useState } from 'react';
import { 
  TrendingUp, 
  Clock, 
  Award, 
  Users,
  Calendar,
  Filter,
  Download,
  BarChart3
} from 'lucide-react';

interface ProductivityProps {
  onNavigate: (view: string) => void;
}

const Productivity: React.FC<ProductivityProps> = ({ onNavigate }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedVA, setSelectedVA] = useState('all');

  const productivityData = [
    {
      id: 1,
      name: 'Maria Rodriguez',
      role: 'Medical Scribe',
      weeklyProductivity: 96,
      totalHours: 38.5,
      activeTime: 37.2,
      idleTime: 1.3,
      screenshots: 145,
      keystrokes: 28500,
      mouseClicks: 12400,
      avatar: 'MR',
      trend: '+5%'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Billing Specialist',
      weeklyProductivity: 94,
      totalHours: 40.0,
      activeTime: 37.6,
      idleTime: 2.4,
      screenshots: 152,
      keystrokes: 31200,
      mouseClicks: 14800,
      avatar: 'SC',
      trend: '+2%'
    },
    {
      id: 3,
      name: 'Michael Johnson',
      role: 'Appointment Coordinator',
      weeklyProductivity: 89,
      totalHours: 37.8,
      activeTime: 33.6,
      idleTime: 4.2,
      screenshots: 142,
      keystrokes: 24800,
      mouseClicks: 11200,
      avatar: 'MJ',
      trend: '-1%'
    },
    {
      id: 4,
      name: 'Emily Davis',
      role: 'Insurance Verification',
      weeklyProductivity: 91,
      totalHours: 39.5,
      activeTime: 35.9,
      idleTime: 3.6,
      screenshots: 148,
      keystrokes: 27600,
      mouseClicks: 13100,
      avatar: 'ED',
      trend: '+3%'
    },
    {
      id: 5,
      name: 'John Smith',
      role: 'Virtual Assistant',
      weeklyProductivity: 78,
      totalHours: 35.2,
      activeTime: 27.5,
      idleTime: 7.7,
      screenshots: 128,
      keystrokes: 19400,
      mouseClicks: 8900,
      avatar: 'JS',
      trend: '-8%'
    }
  ];

  const weeklyData = [
    { day: 'Mon', hours: 42, productivity: 89 },
    { day: 'Tue', hours: 45, productivity: 92 },
    { day: 'Wed', hours: 41, productivity: 88 },
    { day: 'Thu', hours: 44, productivity: 91 },
    { day: 'Fri', hours: 43, productivity: 90 },
    { day: 'Sat', hours: 35, productivity: 85 },
    { day: 'Sun', hours: 30, productivity: 82 }
  ];

  const overallStats = {
    totalHours: 280.5,
    averageProductivity: 89.6,
    activeHours: 251.8,
    idleHours: 28.7
  };

  const topPerformer = productivityData.reduce((prev, current) => 
    (prev.weeklyProductivity > current.weeklyProductivity) ? prev : current
  );

  const filteredData = selectedVA === 'all' 
    ? productivityData 
    : productivityData.filter(va => va.id.toString() === selectedVA);

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 90) return 'text-green-600';
    if (productivity >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProductivityBg = (productivity: number) => {
    if (productivity >= 90) return 'bg-green-100';
    if (productivity >= 80) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Productivity Reports</h1>
          <p className="text-gray-600">Monitor virtual assistant performance and activity</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">Total Hours</p>
          <p className="text-2xl font-bold text-gray-900">{overallStats.totalHours}h</p>
          <p className="text-sm text-green-600 mt-1">This week</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">Avg Productivity</p>
          <p className="text-2xl font-bold text-gray-900">{overallStats.averageProductivity}%</p>
          <p className="text-sm text-green-600 mt-1">+2% from last week</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">Active Hours</p>
          <p className="text-2xl font-bold text-gray-900">{overallStats.activeHours}h</p>
          <p className="text-sm text-gray-500 mt-1">{overallStats.idleHours}h idle</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">Top Performer</p>
          <p className="text-lg font-bold text-gray-900">{topPerformer.name}</p>
          <p className="text-sm text-orange-600 mt-1">{topPerformer.weeklyProductivity}% productivity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Activity Chart */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Weekly Activity</h2>
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-500">Hours & Productivity</span>
              </div>
            </div>
            
            {/* Simple Bar Chart */}
            <div className="space-y-4">
              {weeklyData.map((data, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 text-sm font-medium text-gray-600">{data.day}</div>
                  <div className="flex-1 flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                      <div 
                        className="bg-blue-600 h-6 rounded-full flex items-center justify-end pr-2"
                        style={{ width: `${(data.hours / 50) * 100}%` }}
                      >
                        <span className="text-xs text-white font-medium">{data.hours}h</span>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getProductivityBg(data.productivity)} ${getProductivityColor(data.productivity)}`}>
                      {data.productivity}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* VA of the Week */}
        <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-6 border border-blue-100">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">VA of the Week</h3>
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">{topPerformer.avatar}</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">{topPerformer.name}</h4>
            <p className="text-sm text-gray-600 mb-4">{topPerformer.role}</p>
            <div className="bg-white rounded-lg p-4 mb-4">
              <div className="text-3xl font-bold text-blue-600 mb-1">{topPerformer.weeklyProductivity}%</div>
              <div className="text-sm text-gray-600">Productivity Score</div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-semibold text-gray-900">{topPerformer.totalHours}h</div>
                <div className="text-gray-600">Total Hours</div>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{topPerformer.activeTime}h</div>
                <div className="text-gray-600">Active Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Individual VA Performance */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Individual Performance</h2>
          <select
            value={selectedVA}
            onChange={(e) => setSelectedVA(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Virtual Assistants</option>
            {productivityData.map(va => (
              <option key={va.id} value={va.id.toString()}>{va.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredData.map((va) => (
            <div key={va.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">{va.avatar}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{va.name}</h3>
                    <p className="text-sm text-gray-500">{va.role}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getProductivityBg(va.weeklyProductivity)} ${getProductivityColor(va.weeklyProductivity)}`}>
                  {va.weeklyProductivity}% {va.trend}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{va.totalHours}h</div>
                  <div className="text-xs text-gray-600">Total Hours</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{va.activeTime}h</div>
                  <div className="text-xs text-gray-600">Active Time</div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Screenshots taken:</span>
                  <span className="font-medium text-gray-900">{va.screenshots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Keystrokes:</span>
                  <span className="font-medium text-gray-900">{va.keystrokes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mouse clicks:</span>
                  <span className="font-medium text-gray-900">{va.mouseClicks.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Idle time:</span>
                  <span className="font-medium text-gray-900">{va.idleTime}h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Productivity;