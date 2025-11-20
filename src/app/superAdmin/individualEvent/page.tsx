"use client"
import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Mail,
  Phone,
  CheckCircle,
  XCircle,
  Eye,
  ArrowLeft
} from 'lucide-react';
import EventlyNavbar from '../navbar/page';

interface TabProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
      active
        ? 'text-blue-600 border-blue-600'
        : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
    }`}
  >
    {label}
  </button>
);

const WeddingEventDetails = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const eventData = {
    eventId: '123456789',
    title: "Sarah & Alex's Wedding",
    clientName: 'Sarah Miller & Alex Johnson',
    contactInfo: {
      email: 'sarah.miller@email.com',
      phone: '(555) 123-4567'
    },
    weddingDate: 'June 15, 2024',
    venue: 'The Grand Ballroom',
    estimatedGuests: 150,
    budget: '$25,000',
    guestStats: {
      total: 150,
      rsvpYes: 100,
      rsvpNo: 20,
      pending: 30
    }
  };

  const InfoRow = ({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) => (
    <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-200 last:border-b-0">
      <div className="flex items-center mb-2 sm:mb-0 sm:w-1/3">
        {Icon && <Icon className="w-4 h-4 mr-2 text-gray-500" />}
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <div className="sm:w-2/3">
        <span className="text-sm text-gray-900">{value}</span>
      </div>
    </div>
  );

  const StatCard = ({ title, value, icon: Icon, color }: { title: string; value: number | string; icon: React.ElementType; color: string }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div>
  <EventlyNavbar />
    
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{eventData.title}</h1>
                <p className="text-sm text-gray-500">Event ID: {eventData.eventId}</p>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex space-x-6 overflow-x-auto">
            <Tab
              label="Overview"
              active={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
            />
            <Tab
              label="Guest List"
              active={activeTab === 'guestlist'}
              onClick={() => setActiveTab('guestlist')}
            />
            {/* <Tab
              label="Timeline"
              active={activeTab === 'timeline'}
              onClick={() => setActiveTab('timeline')}
            /> */}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Client Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Client Information</h2>
              </div>
              <div className="px-6 py-4">
                <div className="space-y-1">
                  <InfoRow
                    label="Client Name"
                    value={eventData.clientName}
                    icon={Users}
                  />
                  <InfoRow
                    label="Contact Information"
                    value={`${eventData.contactInfo.email}, ${eventData.contactInfo.phone}`}
                    icon={Mail}
                  />
                  <InfoRow
                    label="Wedding Date"
                    value={eventData.weddingDate}
                    icon={Calendar}
                  />
                </div>
              </div>
            </div>

            {/* Event Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Event Details</h2>
              </div>
              <div className="px-6 py-4">
                <div className="space-y-1">
                  <InfoRow
                    label="Venue"
                    value={eventData.venue}
                    icon={MapPin}
                  />
                  <InfoRow
                    label="Estimated Guests"
                    value={eventData.estimatedGuests.toString()}
                    icon={Users}
                  />
                  <InfoRow
                    label="Budget"
                    value={eventData.budget}
                    icon={DollarSign}
                  />
                </div>
              </div>
            </div>

            {/* Guest List Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Guest List Summary</h2>
              </div>
              <div className="px-6 py-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <StatCard
                    title="Total Guests"
                    value={eventData.guestStats.total}
                    icon={Users}
                    color="bg-blue-500"
                  />
                  <StatCard
                    title="RSVP Yes"
                    value={eventData.guestStats.rsvpYes}
                    icon={CheckCircle}
                    color="bg-green-500"
                  />
                  <StatCard
                    title="RSVP No"
                    value={eventData.guestStats.rsvpNo}
                    icon={XCircle}
                    color="bg-red-500"
                  />
                </div>

                {/* View Guest List Button */}
                {/* <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  <Eye className="w-4 h-4 mr-2" />
                  View Guest List
                </button> */}
              </div>
            </div>
          </div>
        )}

        {/* Guest List Tab Content */}
        {activeTab === 'guestlist' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Guest List</h2>
            </div>
            <div className="px-6 py-4">
              <p className="text-gray-500">Guest list content would be displayed here...</p>
            </div>
          </div>
        )}

        {/* Timeline Tab Content */}
        {activeTab === 'timeline' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Timeline</h2>
            </div>
            <div className="px-6 py-4">
              <p className="text-gray-500">Timeline content would be displayed here...</p>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default WeddingEventDetails;