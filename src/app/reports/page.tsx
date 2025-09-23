"use client"
import React, { useState } from 'react';
import { withAuth } from '../../components/withAuth';


interface ReportState {
  reportType: string;
  transportationDetail: string;
  exportOptions: {
    pdf: boolean;
    excel: boolean;
    printFriendly: boolean;
    emailDelivery: boolean;
  };
}

const ReportsPage: React.FC = () => {
  const [reportState, setReportState] = useState<ReportState>({
    reportType: 'guestList',
    transportationDetail: 'concise',
    exportOptions: {
      pdf: true,
      excel: false,
      printFriendly: false,
      emailDelivery: false
    }
  });

  const handleReportTypeChange = (value: string) => {
    setReportState(prev => ({
      ...prev,
      reportType: value
    }));
  };

  const handleTransportationDetailChange = (value: string) => {
    setReportState(prev => ({
      ...prev,
      transportationDetail: value
    }));
  };

  const handleExportOptionChange = (option: keyof ReportState['exportOptions']) => (
    checked: boolean
  ) => {
    setReportState(prev => ({
      ...prev,
      exportOptions: {
        ...prev.exportOptions,
        [option]: checked
      }
    }));
  };

  const handleGenerateReport = () => {
    console.log('Generating report with options:', reportState);
    // Handle report generation logic here
  };

  const goBack = () => {
    console.log('Going back...');
    // Handle navigation back
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center mb-6 sm:mb-8">
          <button 
            onClick={goBack}
            className="p-1 sm:p-2 mr-2 sm:mr-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
          >
            <svg 
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl sm:text-3xl font-medium text-gray-900">
            Reports
          </h1>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
            {/* Report Type Section */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Report Type
              </h2>
              
              <div className="space-y-3">
                {/* Guest List */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="reportType"
                    value="guestList"
                    checked={reportState.reportType === 'guestList'}
                    onChange={(e) => handleReportTypeChange(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Guest List
                  </span>
                </label>

                {/* Room Allocation Summary */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="reportType"
                    value="roomAllocation"
                    checked={reportState.reportType === 'roomAllocation'}
                    onChange={(e) => handleReportTypeChange(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Room Allocation Summary
                  </span>
                </label>

                {/* Transportation Schedules */}
                <div>
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="reportType"
                      value="transportationSchedules"
                      checked={reportState.reportType === 'transportationSchedules'}
                      onChange={(e) => handleReportTypeChange(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                      Transportation Schedules
                    </span>
                  </label>
                  
                  {/* Nested Transportation Options */}
                  {reportState.reportType === 'transportationSchedules' && (
                    <div className="ml-7 sm:ml-10 mt-2 space-y-2 border-l-2 border-gray-200 pl-4 sm:pl-6">
                      <label className="flex items-center cursor-pointer group">
                        <input
                          type="radio"
                          name="transportationDetail"
                          value="concise"
                          checked={reportState.transportationDetail === 'concise'}
                          onChange={(e) => handleTransportationDetailChange(e.target.value)}
                          className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 sm:ml-3 text-sm text-gray-600 group-hover:text-gray-800">
                          Concise
                        </span>
                      </label>
                      
                      <label className="flex items-center cursor-pointer group">
                        <input
                          type="radio"
                          name="transportationDetail"
                          value="detailed"
                          checked={reportState.transportationDetail === 'detailed'}
                          onChange={(e) => handleTransportationDetailChange(e.target.value)}
                          className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 sm:ml-3 text-sm text-gray-600 group-hover:text-gray-800">
                          Detailed
                        </span>
                      </label>
                    </div>
                  )}
                </div>

                {/* Pickup Route Sheets */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="reportType"
                    value="pickupRouteSheets"
                    checked={reportState.reportType === 'pickupRouteSheets'}
                    onChange={(e) => handleReportTypeChange(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Pickup Route Sheets
                  </span>
                </label>
              </div>
            </div>

            {/* Divider for mobile */}
            <div className="lg:hidden border-t border-gray-200"></div>

            {/* Export Options Section */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Export Options
              </h2>
              
              <div className="space-y-3">
                {/* PDF */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.pdf}
                    onChange={(e) => handleExportOptionChange('pdf')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    PDF
                  </span>
                </label>

                {/* Excel */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.excel}
                    onChange={(e) => handleExportOptionChange('excel')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Excel
                  </span>
                </label>

                {/* Print-friendly */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.printFriendly}
                    onChange={(e) => handleExportOptionChange('printFriendly')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Print-friendly
                  </span>
                </label>

                {/* Email Delivery */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.emailDelivery}
                    onChange={(e) => handleExportOptionChange('emailDelivery')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Email Delivery
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Generate Report Button */}
          <div className="flex justify-end mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <button
              onClick={handleGenerateReport}
              className="w-full sm:w-auto bg-pink-400 hover:bg-pink-500 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withAuth(ReportsPage);