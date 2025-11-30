import React from 'react';

const ReportsPageSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        
        {/* Header - Static Text with Skeleton Icon */}
        <div className="flex items-center mb-6 sm:mb-8">
          <div className="p-1 sm:p-2 mr-2 sm:mr-3 rounded-full bg-gray-200 animate-pulse w-8 h-8"></div>
          <h1 className="text-2xl sm:text-3xl font-medium text-gray-900">
            Reports
          </h1>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
            {/* Left Column: Report Type Skeleton */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Report Type
              </h2>
              
              <div className="space-y-4">
                {/* Simulated Radio Option 1 */}
                <div className="flex items-center animate-pulse">
                  <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                  <div className="ml-3 h-4 bg-gray-200 rounded w-1/3"></div>
                </div>

                {/* Simulated Radio Option 2 (Expanded state simulation) */}
                <div className="flex flex-col gap-3 animate-pulse">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <div className="ml-3 h-4 bg-gray-300 rounded w-1/2"></div>
                  </div>
                  {/* Indented Sub-options */}
                  <div className="ml-6 pl-3 border-l-2 border-gray-100 space-y-3">
                     <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                     <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Simulated Radio Option 3 */}
                <div className="flex items-center animate-pulse">
                  <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                  <div className="ml-3 h-4 bg-gray-200 rounded w-2/5"></div>
                </div>
              </div>
            </div>

            {/* Divider for mobile */}
            <div className="lg:hidden border-t border-gray-200"></div>

            {/* Right Column: Export Options Skeleton */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Export Options
              </h2>
              
              <div className="space-y-4">
                {/* Checkbox Skeleton 1 */}
                <div className="flex items-center animate-pulse">
                  <div className="w-4 h-4 bg-gray-200 rounded"></div>
                  <div className="ml-3 h-4 bg-gray-200 rounded w-16"></div>
                </div>

                {/* Checkbox Skeleton 2 */}
                <div className="flex items-center animate-pulse">
                  <div className="w-4 h-4 bg-gray-200 rounded"></div>
                  <div className="ml-3 h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Button Skeleton */}
          <div className="flex justify-end mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <div className="w-full sm:w-40 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ReportsPageSkeleton;