import React, { useState } from 'react';
import { 
  Download, 
  CreditCard, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  Edit3
} from 'lucide-react';

interface BillingProps {
  onNavigate: (view: string) => void;
}

const Billing: React.FC<BillingProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('invoices');

  const invoices = [
    {
      id: 'INV-2024-0156',
      date: '2024-11-01',
      amount: 4250.00,
      status: 'paid',
      dueDate: '2024-11-15',
      description: 'Virtual Assistant Services - October 2024',
      items: [
        { description: 'Medical Scribe (Maria Rodriguez)', hours: 160, rate: 15, amount: 2400 },
        { description: 'Virtual Assistant (John Smith)', hours: 140, rate: 12, amount: 1680 },
        { description: 'Platform Fee', hours: null, rate: null, amount: 170 }
      ]
    },
    {
      id: 'INV-2024-0155',
      date: '2024-10-01',
      amount: 3890.00,
      status: 'paid',
      dueDate: '2024-10-15',
      description: 'Virtual Assistant Services - September 2024',
      items: [
        { description: 'Medical Scribe (Maria Rodriguez)', hours: 155, rate: 15, amount: 2325 },
        { description: 'Virtual Assistant (John Smith)', hours: 120, rate: 12, amount: 1440 },
        { description: 'Platform Fee', hours: null, rate: null, amount: 125 }
      ]
    },
    {
      id: 'INV-2024-0154',
      date: '2024-09-01',
      amount: 4125.00,
      status: 'overdue',
      dueDate: '2024-09-15',
      description: 'Virtual Assistant Services - August 2024',
      items: [
        { description: 'Medical Scribe (Maria Rodriguez)', hours: 160, rate: 15, amount: 2400 },
        { description: 'Virtual Assistant (John Smith)', hours: 135, rate: 12, amount: 1620 },
        { description: 'Platform Fee', hours: null, rate: null, amount: 105 }
      ]
    },
    {
      id: 'INV-2024-0153',
      date: '2024-08-01',
      amount: 3675.00,
      status: 'pending',
      dueDate: '2024-11-20',
      description: 'Virtual Assistant Services - July 2024',
      items: [
        { description: 'Medical Scribe (Maria Rodriguez)', hours: 145, rate: 15, amount: 2175 },
        { description: 'Virtual Assistant (John Smith)', hours: 125, rate: 12, amount: 1500 }
      ]
    }
  ];

  const paymentMethods = [
    {
      id: 1,
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiry: '12/25',
      isDefault: true
    },
    {
      id: 2,
      type: 'bank',
      last4: '1234',
      bank: 'Chase Bank',
      isDefault: false
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownloadInvoice = (invoiceId: string) => {
    alert(`Downloading invoice ${invoiceId}...`);
  };

  const handleUpdatePaymentMethod = () => {
    alert('Payment method update modal would open here');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Invoices</h1>
        <p className="text-gray-600">Manage your billing information and view payment history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Current Balance</p>
              <p className="text-2xl font-bold text-gray-900">$4,250.00</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Due November 15, 2024</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">This Month</p>
              <p className="text-2xl font-bold text-gray-900">$4,250.00</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-2">+8% from last month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Paid</p>
              <p className="text-2xl font-bold text-gray-900">$15,940.00</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">This year</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('invoices')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'invoices'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Invoices
            </button>
            <button
              onClick={() => setActiveTab('payment-methods')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'payment-methods'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Payment Methods
            </button>
          </nav>
        </div>

        {/* Invoices Tab */}
        {activeTab === 'invoices' && (
          <div className="p-6">
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(invoice.status)}
                      <div>
                        <h3 className="font-semibold text-gray-900">{invoice.id}</h3>
                        <p className="text-sm text-gray-600">{invoice.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          ${invoice.amount.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">Due: {invoice.dueDate}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(invoice.status)}`}>
                        {invoice.status}
                      </span>
                      <button
                        onClick={() => handleDownloadInvoice(invoice.id)}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </button>
                    </div>
                  </div>

                  {/* Invoice Details */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Invoice Date</p>
                        <p className="font-medium">{invoice.date}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Due Date</p>
                        <p className="font-medium">{invoice.dueDate}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Amount</p>
                        <p className="font-medium">${invoice.amount.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Line Items */}
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900 mb-2">Line Items</h4>
                      <div className="bg-gray-50 rounded-lg p-4">
                        {invoice.items.map((item, index) => (
                          <div key={index} className="flex justify-between items-center py-2">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{item.description}</p>
                              {item.hours && (
                                <p className="text-xs text-gray-500">
                                  {item.hours} hours × ${item.rate}/hour
                                </p>
                              )}
                            </div>
                            <p className="text-sm font-medium text-gray-900">
                              ${item.amount.toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Methods Tab */}
        {activeTab === 'payment-methods' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
              <button
                onClick={() => alert('Add payment method modal would open here')}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Payment Method
              </button>
            </div>

            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="flex items-center justify-between p-6 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <CreditCard className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      {method.type === 'card' ? (
                        <>
                          <p className="font-medium text-gray-900">
                            {method.brand} ending in {method.last4}
                          </p>
                          <p className="text-sm text-gray-600">Expires {method.expiry}</p>
                        </>
                      ) : (
                        <>
                          <p className="font-medium text-gray-900">
                            {method.bank} ending in {method.last4}
                          </p>
                          <p className="text-sm text-gray-600">Bank Account</p>
                        </>
                      )}
                    </div>
                    {method.isDefault && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        Default
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleUpdatePaymentMethod}
                    className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                </div>
              ))}
            </div>

            {/* Billing Address */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Billing Address</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>MedCare Family Practice</p>
                <p>123 Healthcare Drive</p>
                <p>Suite 200</p>
                <p>Medical City, MC 12345</p>
                <p>United States</p>
              </div>
              <button className="mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
                Update Address
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Billing;