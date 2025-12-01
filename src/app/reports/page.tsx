"use client"
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
// ✅ Import CustomSnackbar
import CustomSnackbar from '../../components/CustomSnackbar';
import ReportsPageSkeleton from '../../components/ui/skeletons/ReportsPageSkeleton';


interface ReportState {
  reportType: string;
  transportationDetail: string;
  guestSideSelection: 'bride' | 'groom' | 'combined';
  exportOptions: {
    pdf: boolean;
    excel: boolean;
    printFriendly: boolean;
    emailDelivery: boolean;
  };

  guestListColumns: {
    rsvpStatus: boolean;
    gender: boolean;
    guestSide: boolean;
    transports: boolean;
  };
}

export default function ReportsPage() {
  const [reportState, setReportState] = useState<ReportState>({
    reportType: 'guestList',
    transportationDetail: 'concise',
    guestSideSelection: 'combined',
    exportOptions: {
      pdf: true,
      excel: false,
      printFriendly: false,
      emailDelivery: false
    },
    guestListColumns: {
      rsvpStatus: true,
      gender: true,
      guestSide: true,
      transports: true,
    },
  });
  const [isDownloading, setIsDownloading] = useState(false);
  // ... inside your component
const [isLoading, setIsLoading] = useState(false);
  
  // ✅ Replaced 'message' string state with 'snackbar' object state
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const { data: session } = useSession();
  const router = useRouter();

  const handleReportTypeChange = (value: string) => {
    setReportState(prev => ({
      ...prev,
      reportType: value
    }));
  };

  const handleGuestSideChange = (value: 'bride' | 'groom' | 'combined') => {
    setReportState(prev => ({
      ...prev,
      guestSideSelection: value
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

  const handleGuestListColumnChange = (column: keyof ReportState['guestListColumns']) => (
    checked: boolean
  ) => {
    setReportState(prev => ({
      ...prev,
      guestListColumns: {
        ...prev.guestListColumns,
        [column]: checked
      }
    }));
  };

  const getFileName = (reportType: string, exportOptions: ReportState['exportOptions']) => {
    let baseName = reportType.replace(/([A-Z])/g, '-$1').toLowerCase();
    // Append side selection to filename
    baseName = `${baseName}-${reportState.guestSideSelection}`;
    
    if (exportOptions.pdf) return `${baseName}_report.pdf`;
    if (exportOptions.excel) return `${baseName}_report.xlsx`;
    return `${baseName}_report.txt`;
  };

  const handleGenerateReport = async () => {
    setIsDownloading(true);

    if (!selectedEvent?.id) {
      setSnackbar({
        open: true,
        message: "Error: No event selected to generate report.",
        severity: "error"
      });
      setIsDownloading(false);
      return;
    }

    if (!session?.accessToken) {
      setSnackbar({
        open: true,
        message: "Error: User not authenticated. Please log in.",
        severity: "error"
      });
      setIsDownloading(false);
      return;
    }

    try {
      const { reportType, exportOptions, guestListColumns, guestSideSelection } = reportState;

      // 1. DEFINE ENDPOINT MAPPING
      const apiEndpoints: Record<string, string> = {
        guestList: '/api/reports/guest-list',
        transportationSchedules: '/api/reports/transport',
        roomAllocation: '/api/reports/room-allocation',
      };

      const currentEndpoint = apiEndpoints[reportType];

      if (!currentEndpoint) {
        throw new Error("Invalid report type selected");
      }

      // 2. CONSTRUCT PARAMETERS
      const baseParams: any = {
        eventId: selectedEvent.id,
        accessToken: session.accessToken,
        transportationDetail: reportState.transportationDetail,
        guestSideSelection: guestSideSelection, 
      };

      // Add Guest List specific parameters
      if (reportType === 'guestList') {
        baseParams.showRsvpStatus = String(guestListColumns.rsvpStatus);
        baseParams.showGender = String(guestListColumns.gender);
        baseParams.showGuestSide = String(guestListColumns.guestSide);
        baseParams.showTransports = String(guestListColumns.transports);
      }

      // 3. DOWNLOAD FUNCTION
      const downloadReport = async (exportPdf: boolean, exportExcel: boolean) => {
        const currentParams = new URLSearchParams({
          ...baseParams,
          exportPdf: String(exportPdf),
          exportExcel: String(exportExcel),
        }).toString();

        const res = await fetch(`${currentEndpoint}?${currentParams}`);

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to generate ${exportPdf ? 'PDF' : 'Excel'} report (${res.status}): ${errorText}`);
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.style.display = 'none';
        a.href = url;
        a.download = getFileName(reportType, { ...exportOptions, pdf: exportPdf, excel: exportExcel });

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(url);
      };

      const downloadPromises = [];

      if (exportOptions.pdf) {
        downloadPromises.push(downloadReport(true, false));
      }
      if (exportOptions.excel) {
        downloadPromises.push(downloadReport(false, true));
      }

      if (downloadPromises.length === 0) {
        setSnackbar({
          open: true,
          message: "Please select at least one export format (PDF or Excel).",
          severity: "warning"
        });
        return;
      }

      await Promise.all(downloadPromises);
      
      // ✅ Success Message via Snackbar
      setSnackbar({
        open: true,
        message: "Download successful!",
        severity: "success"
      });

    } catch (error: any) {
      // ✅ Error Handling: Log specific error, show friendly message
      console.error("Download failed:", error);
      
      setSnackbar({
        open: true,
        message: "Sorry, something went wrong during the download. Please try again.",
        severity: "error"
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const goBack = () => {
    router.back();
  };

  const renderSideSelection = () => (
    <div className="space-y-2 mt-2 mb-2">
      <p className="text-sm font-medium text-gray-700">Report For:</p>
      <div className="space-y-2">
        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="bride"
            checked={reportState.guestSideSelection === 'bride'}
            onChange={() => handleGuestSideChange('bride')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Bride Side
          </span>
        </label>

        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="groom"
            checked={reportState.guestSideSelection === 'groom'}
            onChange={() => handleGuestSideChange('groom')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Groom Side
          </span>
        </label>

        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="combined"
            checked={reportState.guestSideSelection === 'combined'}
            onChange={() => handleGuestSideChange('combined')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Combined
          </span>
        </label>
      </div>
    </div>
  );

  if (isLoading) {
  return <ReportsPageSkeleton />;
}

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
                
                {/* --- GUEST LIST --- */}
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

                {/* Guest List Specific Options */}
                {reportState.reportType === 'guestList' && (
                  <div className="ml-6 border-l-2 border-gray-200 pl-3 space-y-4">
                    
                    {/* Side Selection */}
                    {renderSideSelection()}

                    {/* Include Columns Section */}
                    <div className="space-y-2 pt-2">
                        <p className="text-sm font-medium text-gray-700">Include Columns:</p>
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.rsvpStatus}
                            onChange={(e) => handleGuestListColumnChange('rsvpStatus')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            RSVP Status
                        </span>
                        </label>
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.gender}
                            onChange={(e) => handleGuestListColumnChange('gender')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            Gender
                        </span>
                        </label>
                        
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.transports}
                            onChange={(e) => handleGuestListColumnChange('transports')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            Transports
                        </span>
                        </label>
                    </div>
                  </div>
                )}

                {/* --- ROOM ALLOCATION --- */}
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

                {/* Room Allocation Specific Options */}
                {reportState.reportType === 'roomAllocation' && (
                    <div className="ml-6 border-l-2 border-gray-200 pl-3">
                      {renderSideSelection()}
                    </div>
                )}

                {/* --- TRANSPORTATION --- */}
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
                  
                  {/* Transportation Specific Options */}
                  {reportState.reportType === 'transportationSchedules' && (
                    <div className="ml-6 border-l-2 border-gray-200 pl-3">
                       {renderSideSelection()}
                    </div>
                  )}
                </div>

                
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

              </div>
            </div>
          </div>

          {/* Generate Report Button */}
          <div className="flex justify-end mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <button
              onClick={handleGenerateReport}
              disabled={isDownloading || !selectedEvent?.id || !session?.accessToken}
              className="w-full sm:w-auto bg-pink-400 hover:bg-pink-500 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 disabled:bg-pink-300 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Report...
                </span>
              ) : (
                "Generate Report"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Added CustomSnackbar */}
      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity === "warning" ? "warning" : snackbar.severity === "error" ? "error" : "success"}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}