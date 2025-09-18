"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
// import { getHeroImageUrl } from '../lib/config'

import { Check, Calendar, Users, MessageSquare, Mail, Home, Search, Heart, User } from 'lucide-react';

const Page = () => {
  const router = useRouter();

  const handleSignIn = () => {
    router.push('/dashboard');
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">WedWorks</span>

            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleSignIn}
                className="bg-custom-pink hover:bg-pink-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                style={{ backgroundColor: '#ec4899' }}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div
        aria-hidden
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
        backgroundImage: "url('/cover_page_bg.webp')",

      }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 z-10"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
        Plan Your Perfect Wedding
        </h1>
        <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
          Your all-in-one platform for seamless wedding planning. From guest lists to venue management,
          we have got your special day covered.
        </p>
        <button
          className="bg-custom-pink hover:bg-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200"
          style={{ backgroundColor: '#ec4899' }}
        >
          Get Started
        </button>
      </div>
    </section>


      {/* Event Management Features */}
      <section className="py-20 bg-custom-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
            Event Management Features
          </h1>
          <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Our platform offers a comprehensive suite of tools to help you manage your dream wedding with ease.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Room Allocation */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Room Allocation</h2>
              <p className="text-gray-600">
                Efficiently manage room assignments for guests.
              </p>
            </div>

            {/* Guest Management */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Guest Management</h2>
              <p className="text-gray-600">
                Manage your guest list, RSVPs, and seating arrangements effortlessly.
              </p>
            </div>

            {/* RSVP Tracking */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">RSVP Tracking</h2>
              <p className="text-gray-600">
                Track RSVPs and manage attendance with ease.
              </p>
            </div>

            {/* SMS Communication */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">SMS Communication</h2>
              <p className="text-gray-600">
                Communicate with guests via SMS for updates and reminders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-16">Pricing</h1>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-custom-grey rounded-2xl p-8 border hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Basic</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">Free</span>
                <span className="text-gray-600"> /event</span>
              </div>
              <button 
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 px-4 rounded-lg font-medium mb-6 transition-colors"
                style={{ backgroundColor: '#e5e7eb' }}
              >
                Choose Plan
              </button>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Event Creation Only</span>
                </li>
              </ul>
            </div>

            {/* Premium Plan */}
            <div className="bg-custom-grey rounded-2xl p-8 border hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$99</span>
                <span className="text-gray-600"> /event</span>
              </div>
              <button 
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 px-4 rounded-lg font-medium mb-6 transition-colors"
                style={{ backgroundColor: '#e5e7eb' }}
              >
                Choose Plan
              </button>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Event Creation</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">5,000 SMS</span>
                </li>
              </ul>
            </div>

            {/* Luxury Plan */}
            <div className="bg-custom-grey rounded-2xl p-8 border hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Luxury</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$299</span>
                <span className="text-gray-600"> /event</span>
              </div>
              <button 
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 px-4 rounded-lg font-medium mb-6 transition-colors"
                style={{ backgroundColor: '#e5e7eb' }}
              >
                Choose Plan
              </button>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Event Creation</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">20,000 SMS</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-custom-grey">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">About Us</h1>
          <p className="text-lg text-gray-700 text-center leading-relaxed">
            We are a team of passionate wedding planners and technology experts dedicated to making 
            your special day unforgettable. Our platform is designed to simplify the planning process, 
            allowing you to focus on what truly matters - celebrating your love with family and friends.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">Contact</h1>
          <form className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-custom-pink hover:bg-pink-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: '#ec4899' }}
            >
              Submit
            </button>
          </form>
        </div>
      </section>


    </div>
  );
};
export default Page;

