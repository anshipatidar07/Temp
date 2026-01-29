// "use client"
// import React, { useState } from 'react';
// import ExcelJS from "exceljs";

// import {
//   ChevronLeft,
//   ChevronRight,
//   Upload,
//   CheckCircle,
//   AlertCircle,
//   FileText,
//   Download,
//   Users,
//   Mail,
//   Phone,
//   Calendar,
//   X,
//   Search,
//   Filter
// } from "lucide-react";

// // Step Components
// type UploadStepProps = {
//   onFileUpload: (file: File) => void;
//   onDownloadTemplate: () => void;
//   fileName: string;
// };

// const UploadStep: React.FC<UploadStepProps> = ({ onFileUpload, onDownloadTemplate, fileName }) => (
//   <div className="p-8">
//     <div className="text-center mb-8">
//       <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Your Guest List</h2>
//       <p className="text-gray-600">
//         Upload a CSV file containing the guest details. You can also download the template.
//       </p>
//     </div>

//     <div className="flex justify-center gap-4">
//       <button
//         onClick={onDownloadTemplate}
//         className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//       >
//         Download Template
//       </button>

//       <input
//   type="file"
//   accept=".xlsx"
//   onChange={(e) => {
//     if (e.target.files?.[0]) onFileUpload(e.target.files[0]);
//   }}
// />

//     </div>

//     {fileName && (
//       <div className="mt-4 text-center text-gray-700">
//         Selected file: <strong>{fileName}</strong>
//       </div>
//     )}
//   </div>
// );

// export default UploadStep;

//  "use client";
// import React, { useState } from "react";
// import { Upload, FileText } from "lucide-react";

// type UploadStepProps = {
//   onFileUpload: (file: File) => void;
//   onDownloadTemplate: () => void;
//   fileName: string;
// };

// const UploadStep: React.FC<UploadStepProps> = ({ onFileUpload, onDownloadTemplate, fileName }) => {
//   const [isDragging, setIsDragging] = useState(false);

//   const handleDragOver = (e: React.DragEvent) => {
//     e.preventDefault(); // ✅ Prevents browser from opening the file
//     e.stopPropagation();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e: React.DragEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//   };

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault(); // ✅ Stops file from being opened in browser
//     e.stopPropagation();
//     setIsDragging(false);

//     const file = e.dataTransfer.files?.[0];
//     if (file) {
//       onFileUpload(file);
//     }
//   };

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       onFileUpload(e.target.files[0]);
//     }
//   };

//   return (
   
//     <div className="p-8">
//       <div className="text-center mb-8">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Your Guest List</h2>
//         <p className="text-gray-600">
//           Upload an Excel file containing guest details, or download our template.
//         </p>
//       </div>

//       {/* Drag & Drop Area */}
//       <div
//         className={`border-2 border-dashed rounded-2xl p-10 text-center transition-colors duration-300 cursor-pointer ${
//           isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50 hover:border-blue-400"
//         }`}
//         onDragOver={handleDragOver}
//         onDragLeave={handleDragLeave}
//         onDrop={handleDrop}
//         onClick={() => document.getElementById("fileInput")?.click()}
//       >
//         <Upload className="mx-auto mb-4 h-10 w-10 text-blue-500" />
//         <p className="text-lg font-medium text-gray-700">
//           {fileName ? (
//             <>📄 {fileName}</>
//           ) : (
//             <>Drag & Drop your file here, or <span className="text-blue-500 underline">browse</span></>
//           )}
//         </p>
//         <input
//           id="fileInput"
//           type="file"
//           accept=".xlsx"
//           className="hidden"
//           onChange={handleFileSelect}
//         />
//       </div>

//       {/* Download Template Button */}
//       <div className="mt-6 text-center">
//         <button
//           onClick={onDownloadTemplate}
//           className="inline-flex items-center px-5 py-2.5 bg-blue-500 text-white font-medium rounded-lg shadow hover:bg-blue-600 transition"
//         >
//           <FileText className="mr-2 h-5 w-5" /> Download Template
//         </button>
//       </div>
//     </div>
     
//   );
// };

// export default UploadStep;
"use client";
import React, { useState, useRef } from "react";
import { Upload, FileText } from "lucide-react";

type UploadStepProps = {
  onFileUpload: (file: File) => void;
  onDownloadTemplate: () => void;
  fileName: string;
  disabled?: boolean; // ✅ Added this prop
};

const UploadStep: React.FC<UploadStepProps> = ({ 
  onFileUpload, 
  onDownloadTemplate, 
  fileName,
  disabled = false // ✅ Default to false
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null); // ✅ Use Ref instead of ID

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return; // ✅ Block drag if disabled
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return; // ✅ Block drop if disabled

    const file = e.dataTransfer.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return; // ✅ Block selection if disabled
    if (e.target.files?.[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  const handleClick = () => {
    if (!disabled && fileInputRef.current) {
        fileInputRef.current.click();
    }
  };

  return (
    <div className="p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Your Guest List</h2>
        <p className="text-gray-600">
          Upload an Excel file containing guest details, or download our template.
        </p>
      </div>

      {/* Drag & Drop Area */}
      <div
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 ${
          disabled 
            ? "border-gray-200 bg-gray-100 cursor-not-allowed opacity-60" // ✅ Disabled Styles
            : isDragging 
                ? "border-blue-500 bg-blue-50 cursor-pointer" 
                : "border-gray-300 bg-gray-50 hover:border-blue-400 cursor-pointer"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <Upload className={`mx-auto mb-4 h-10 w-10 ${disabled ? "text-gray-400" : "text-blue-500"}`} />
        
        <p className={`text-lg font-medium ${disabled ? "text-gray-400" : "text-gray-700"}`}>
          {fileName ? (
            <>📄 {fileName}</>
          ) : (
            <>
              {disabled ? (
                "Upload is disabled in Read-Only mode"
              ) : (
                <>Drag & Drop your file here, or <span className="text-blue-500 underline">browse</span></>
              )}
            </>
          )}
        </p>
        
        <input
          ref={fileInputRef} // ✅ Attached Ref
          type="file"
          accept=".xlsx"
          className="hidden"
          disabled={disabled} // ✅ Disable native input
          onChange={handleFileSelect}
        />
      </div>

      {/* Download Template Button */}
      <div className="mt-6 text-center">
        <button
          onClick={onDownloadTemplate}
          // Note: Usually we allow downloading templates even in read-only, 
          // but you can add 'disabled={disabled}' here if you want to block that too.
          className="inline-flex items-center px-5 py-2.5 bg-blue-500 text-white font-medium rounded-lg shadow hover:bg-blue-600 transition"
        >
          <FileText className="mr-2 h-5 w-5" /> Download Template
        </button>
      </div>
    </div>
  );
};

export default UploadStep;