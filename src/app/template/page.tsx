// // // // "use client"

// // // // import React, { useState } from 'react';
// // // // import { Plus, Eye, Save, Menu, X } from 'lucide-react';
// // // // // import Navbar from '../../components/navbar';
// // // // import { Box, useMediaQuery, useTheme } from '@mui/material';

// // // // interface Template {
// // // //   id: string;
// // // //   name: string;
// // // //   content: string;
// // // // }

// // // // const defaultTemplates: Template[] = [
// // // //   {
// // // //     id: '1',
// // // //     name: 'Pickup Details',
// // // //     content: 'Hi [guest name], thank you for booking with us. Your pickup is scheduled for [date] at [time] from [location]. Please be ready 15 minutes in advance. We look forward to seeing you!'
// // // //   },
// // // //   {
// // // //     id: '2',
// // // //     name: 'Room Confirmation',
// // // //     content: 'Your room is confirmed. We look forward to welcoming you to our beautiful venue. Check-in time is [time] on [date].'
// // // //   },
// // // //   {
// // // //     id: '3',
// // // //     name: 'Itinerary Sharing',
// // // //     content: 'Here is your itinerary for the upcoming trip. Please review the schedule and let us know if you have any questions.'
// // // //   },
// // // //   {
// // // //     id: '4',
// // // //     name: 'Thank You Notes',
// // // //     content: 'We hope you enjoyed your stay. Thank you for being part of our special day. Your presence made it even more memorable.'
// // // //   },
// // // //   {
// // // //     id: '5',
// // // //     name: 'Custom Messages',
// // // //     content: 'This is a custom message template that you can personalize for your specific needs.'
// // // //   }
// // // // ];

// // // // export default function TemplatePage() {
// // // //   const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
// // // //   const [selectedTemplate, setSelectedTemplate] = useState<Template>(defaultTemplates[0]);
// // // //   const [templateName, setTemplateName] = useState(selectedTemplate.name);
// // // //   const [templateContent, setTemplateContent] = useState(selectedTemplate.content);
// // // //   const [sidebarOpen, setSidebarOpen] = useState(false);

// // // //   const theme = useTheme();
// // // //   const isMobile = useMediaQuery(theme.breakpoints.down('md'));

// // // //   const handleTemplateSelect = (template: Template) => {
// // // //     setSelectedTemplate(template);
// // // //     setTemplateName(template.name);
// // // //     setTemplateContent(template.content);
// // // //     // Close sidebar on mobile after selection
// // // //     if (isMobile) {
// // // //       setSidebarOpen(false);
// // // //     }
// // // //   };

// // // //   const handleSaveTemplate = () => {
// // // //     const updatedTemplates = templates.map(template => 
// // // //       template.id === selectedTemplate.id 
// // // //         ? { ...template, name: templateName, content: templateContent }
// // // //         : template
// // // //     );
// // // //     setTemplates(updatedTemplates);
    
// // // //     // Update selected template
// // // //     const updatedSelected = updatedTemplates.find(t => t.id === selectedTemplate.id);
// // // //     if (updatedSelected) {
// // // //       setSelectedTemplate(updatedSelected);
// // // //     }
// // // //   };

// // // //   const handleAddTemplate = () => {
// // // //     const newTemplate: Template = {
// // // //       id: Date.now().toString(),
// // // //       name: 'New Template',
// // // //       content: 'Enter your template content here...'
// // // //     };
// // // //     setTemplates([...templates, newTemplate]);
// // // //     setSelectedTemplate(newTemplate);
// // // //     setTemplateName(newTemplate.name);
// // // //     setTemplateContent(newTemplate.content);
// // // //   };

// // // //   const handlePreview = () => {
// // // //     // In a real application, this would show a preview modal or side panel
// // // //     alert('Preview functionality would be implemented here');
// // // //   };

// // // //   return (
// // // //     <Box sx={{ display: 'flex' }}>

      
// // // //       {/* Main Content Area */}
// // // //       <Box
// // // //         component="main"
// // // //         sx={{
// // // //           flexGrow: 1,
// // // //           display: 'flex',
// // // //           minHeight: '100vh',
// // // //           backgroundColor: '#f9fafb',
// // // //           position: 'relative'
// // // //         }}
// // // //       >
// // // //         {/* Mobile Overlay */}
// // // //         {isMobile && sidebarOpen && (
// // // //           <div 
// // // //             className="fixed inset-0 bg-black bg-opacity-50 z-40"
// // // //             onClick={() => setSidebarOpen(false)}
// // // //           />
// // // //         )}

// // // //         {/* Left Sidebar - Templates List */}
// // // //         <div className={`
// // // //           ${isMobile 
// // // //             ? `fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ${
// // // //                 sidebarOpen ? 'translate-x-0' : '-translate-x-full'
// // // //               }`
// // // //             : 'w-80 bg-white border-r border-gray-200 shadow-sm'
// // // //           }
// // // //         `}>
// // // //           <div className="p-4 md:p-6">
// // // //             {/* Header with Add Button */}
// // // //             <div className="flex items-center justify-between mb-6">
// // // //               <h1 className="text-lg md:text-xl font-semibold text-gray-900">Templates</h1>
// // // //               <div className="flex items-center space-x-2">
// // // //                 <button
// // // //                   onClick={handleAddTemplate}
// // // //                   className="w-8 h-8 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center transition-colors"
// // // //                   style={{ backgroundColor: '#ec4899' }}
// // // //                 >
// // // //                   <Plus className="w-4 h-4" />
// // // //                 </button>
// // // //                 {isMobile && (
// // // //                   <button
// // // //                     onClick={() => setSidebarOpen(false)}
// // // //                     className="w-8 h-8 text-gray-500 hover:text-gray-700 flex items-center justify-center"
// // // //                   >
// // // //                     <X className="w-5 h-5" />
// // // //                   </button>
// // // //                 )}
// // // //               </div>
// // // //             </div>

// // // //             {/* Templates List */}
// // // //             <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
// // // //               {templates.map((template) => (
// // // //                 <div
// // // //                   key={template.id}
// // // //                   onClick={() => handleTemplateSelect(template)}
// // // //                   className={`p-3 md:p-4 rounded-lg cursor-pointer transition-colors ${
// // // //                     selectedTemplate.id === template.id
// // // //                       ? 'bg-pink-50 border border-pink-200'
// // // //                       : 'hover:bg-gray-50 border border-transparent'
// // // //                   }`}
// // // //                   style={{
// // // //                     backgroundColor: selectedTemplate.id === template.id ? '#fdf2f8' : undefined,
// // // //                     borderColor: selectedTemplate.id === template.id ? '#fce7f3' : undefined
// // // //                   }}
// // // //                 >
// // // //                   <h3 className="font-medium text-gray-900 mb-1 text-sm md:text-base">{template.name}</h3>
// // // //                   <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
// // // //                     {template.content.length > 60 
// // // //                       ? `${template.content.substring(0, 60)}...` 
// // // //                       : template.content
// // // //                     }
// // // //                   </p>
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Right Content - Template Editor */}
// // // //         <div className="flex-1 p-4 md:p-8">
// // // //           <div className="max-w-4xl">
// // // //             {/* Mobile Header */}
// // // //             {isMobile && (
// // // //               <div className="mb-6">
// // // //                 {/* Templates Button */}
// // // //                 <div className="mb-4">
// // // //                   <button
// // // //                     onClick={() => setSidebarOpen(true)}
// // // //                     className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
// // // //                   >
// // // //                     <Menu className="w-5 h-5" />
// // // //                     <span className="text-sm font-medium">Templates</span>
// // // //                   </button>
// // // //                 </div>
                
// // // //                 {/* Template Name */}
// // // //                 <div className="px-3">
// // // //                   <h1 className="text-xl font-semibold text-gray-900">{selectedTemplate.name}</h1>
// // // //                 </div>
// // // //               </div>
// // // //             )}

// // // //             {!isMobile && (
// // // //               <h1 className="text-2xl font-semibold text-gray-900 mb-8">Template Editor</h1>
// // // //             )}
            
// // // //             <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 shadow-sm">
// // // //               {/* Template Name Field */}
// // // //               <div className="mb-4 md:mb-6">
// // // //                 <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-2">
// // // //                   Template Name
// // // //                 </label>
// // // //                 <input
// // // //                   id="template-name"
// // // //                   type="text"
// // // //                   value={templateName}
// // // //                   onChange={(e) => setTemplateName(e.target.value)}
// // // //                   className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors text-sm md:text-base"
// // // //                   placeholder="Enter template name"
// // // //                 />
// // // //               </div>

// // // //               {/* Template Content Field */}
// // // //               <div className="mb-4 md:mb-6">
// // // //                 <label htmlFor="template-content" className="block text-sm font-medium text-gray-700 mb-2">
// // // //                   Template Content
// // // //                 </label>
// // // //                 <textarea
// // // //                   id="template-content"
// // // //                   value={templateContent}
// // // //                   onChange={(e) => setTemplateContent(e.target.value)}
// // // //                   rows={isMobile ? 6 : 8}
// // // //                   className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors resize-none text-sm md:text-base"
// // // //                   placeholder="Enter your template content here..."
// // // //                 />
// // // //               </div>

// // // //               {/* Action Buttons */}
// // // //               <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
// // // //                 <button
// // // //                   onClick={handlePreview}
// // // //                   className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm md:text-base"
// // // //                 >
// // // //                   <Eye className="w-4 h-4" />
// // // //                   <span>Preview</span>
// // // //                 </button>
// // // //                 <button
// // // //                   onClick={handleSaveTemplate}
// // // //                   className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm md:text-base"
// // // //                   style={{ backgroundColor: '#ec4899' }}
// // // //                   onMouseEnter={(e) => {
// // // //                     e.currentTarget.style.backgroundColor = '#db2777';
// // // //                   }}
// // // //                   onMouseLeave={(e) => {
// // // //                     e.currentTarget.style.backgroundColor = '#ec4899';
// // // //                   }}
// // // //                 >
// // // //                   <Save className="w-4 h-4" />
// // // //                   <span>Save Template</span>
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </Box>
// // // //     </Box>
// // // //   );
// // // // }

// // // "use client"

// // // import React, { useState } from 'react';
// // // import { Plus, Eye, Save, Menu, X, Settings } from 'lucide-react';
// // // import { withAuth } from '../../components/withAuth';
// // // import { useSession } from 'next-auth/react';
// // // import { useSelector } from 'react-redux';
// // // import { RootState } from '../../lib/store';

// // // // Define the Template interface
// // // interface Template {
// // //   id: string;
// // //   name: string;
// // //   content: string;
// // // }

// // // // Default templates data
// // // const defaultTemplates: Template[] = [
// // //   {
// // //     id: '1',
// // //     name: 'Pickup Details',
// // //     content: 'Hi [guest name], thank you for booking with us. Your pickup is scheduled for [date] at [time] from [location]. Please be ready 15 minutes in advance. We look forward to seeing you!'
// // //   },
// // //   {
// // //     id: '2',
// // //     name: 'Room Confirmation',
// // //     content: 'Your room is confirmed. We look forward to welcoming you to our beautiful venue. Check-in time is [time] on [date].'
// // //   },
// // //   {
// // //     id: '3',
// // //     name: 'Itinerary Sharing',
// // //     content: 'Here is your itinerary for the upcoming trip. Please review the schedule and let us know if you have any questions.'
// // //   },
// // //   {
// // //     id: '4',
// // //     name: 'Thank You Notes',
// // //     content: 'We hope you enjoyed your stay. Thank you for being part of our special day. Your presence made it even more memorable.'
// // //   },
// // //   {
// // //     id: '5',
// // //     name: 'Custom Messages',
// // //     content: 'This is a custom message template that you can personalize for your specific needs.'
// // //   }
// // // ];

// // // const TemplatePage: React.FC = () => {
// // //   const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
// // //   const [selectedTemplate, setSelectedTemplate] = useState<Template>(defaultTemplates[0]);
// // //   const [templateName, setTemplateName] = useState(selectedTemplate.name);
// // //   const [templateContent, setTemplateContent] = useState(selectedTemplate.content);
// // //   const [sidebarOpen, setSidebarOpen] = useState(false);

// // //   // Hooks for session and redux state, consistent with your Dashboard component
// // //   const { data: session } = useSession();
// // //   const { selectedEvent } = useSelector((state: RootState) => state.event);

// // //   // --- Handlers ---

// // //   const handleTemplateSelect = (template: Template) => {
// // //     setSelectedTemplate(template);
// // //     setTemplateName(template.name);
// // //     setTemplateContent(template.content);
// // //     // Close sidebar on mobile after selection
// // //     if (window.innerWidth < 768) { // Corresponds to md breakpoint
// // //       setSidebarOpen(false);
// // //     }
// // //   };

// // //   const handleSaveTemplate = () => {
// // //     const updatedTemplates = templates.map(template =>
// // //       template.id === selectedTemplate.id
// // //         ? { ...template, name: templateName, content: templateContent }
// // //         : template
// // //     );
// // //     setTemplates(updatedTemplates);

// // //     const updatedSelected = updatedTemplates.find(t => t.id === selectedTemplate.id);
// // //     if (updatedSelected) {
// // //       setSelectedTemplate(updatedSelected);
// // //     }
// // //     // In a real app, you'd show a success toast here
// // //     alert('Template saved!');
// // //   };

// // //   const handleAddTemplate = () => {
// // //     const newTemplate: Template = {
// // //       id: Date.now().toString(),
// // //       name: 'New Template',
// // //       content: 'Enter your template content here...'
// // //     };
// // //     setTemplates([...templates, newTemplate]);
// // //     handleTemplateSelect(newTemplate); // Select the new template for editing
// // //   };

// // //   const handlePreview = () => {
// // //     alert('Preview:\n\n' + templateContent);
// // //   };

// // //   // --- Reusable UI Components ---

// // //   const TemplateList = ({ isMobile = false }) => (
// // //     <div className="p-4 md:p-6">
// // //       <div className="flex items-center justify-between mb-6">
// // //         <h1 className="text-lg md:text-xl font-semibold text-gray-900">Templates</h1>
// // //         <div className="flex items-center space-x-2">
// // //           <button
// // //             onClick={handleAddTemplate}
// // //             className="w-8 h-8 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center transition-colors"
// // //             style={{ backgroundColor: '#ec4899' }}
// // //           >
// // //             <Plus className="w-4 h-4" />
// // //           </button>
// // //           {isMobile && (
// // //             <button
// // //               onClick={() => setSidebarOpen(false)}
// // //               className="w-8 h-8 text-gray-500 hover:text-gray-700 flex items-center justify-center"
// // //             >
// // //               <X className="w-5 h-5" />
// // //             </button>
// // //           )}
// // //         </div>
// // //       </div>
// // //       <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
// // //         {templates.map((template) => (
// // //           <div
// // //             key={template.id}
// // //             onClick={() => handleTemplateSelect(template)}
// // //             className={`p-3 md:p-4 rounded-lg cursor-pointer transition-colors ${
// // //               selectedTemplate.id === template.id
// // //                 ? 'bg-pink-50 border border-pink-200'
// // //                 : 'hover:bg-gray-50 border border-transparent'
// // //             }`}
// // //             style={{
// // //               backgroundColor: selectedTemplate.id === template.id ? '#fdf2f8' : undefined,
// // //               borderColor: selectedTemplate.id === template.id ? '#fce7f3' : undefined
// // //             }}
// // //           >
// // //             <h3 className="font-medium text-gray-900 mb-1 text-sm md:text-base">{template.name}</h3>
// // //             <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
// // //               {template.content}
// // //             </p>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );

// // //   const TemplateEditor = () => (
// // //      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 shadow-sm">
// // //         <div className="mb-4 md:mb-6">
// // //           <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-2">
// // //             Template Name
// // //           </label>
// // //           <input
// // //             id="template-name"
// // //             type="text"
// // //             value={templateName}
// // //             onChange={(e) => setTemplateName(e.target.value)}
// // //             className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow text-sm md:text-base"
// // //             placeholder="Enter template name"
// // //           />
// // //         </div>

// // //         <div className="mb-4 md:mb-6">
// // //           <label htmlFor="template-content" className="block text-sm font-medium text-gray-700 mb-2">
// // //             Template Content
// // //           </label>
// // //           <textarea
// // //             id="template-content"
// // //             value={templateContent}
// // //             onChange={(e) => setTemplateContent(e.target.value)}
// // //             rows={8}
// // //             className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow resize-y text-sm md:text-base"
// // //             placeholder="Enter your template content here..."
// // //           />
// // //         </div>

// // //         <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
// // //             <button
// // //               onClick={handlePreview}
// // //               className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm md:text-base"
// // //             >
// // //               <Eye className="w-4 h-4" />
// // //               <span>Preview</span>
// // //             </button>
// // //             <button
// // //               onClick={handleSaveTemplate}
// // //               className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm md:text-base bg-pink-500 hover:bg-pink-600"
// // //             >
// // //               <Save className="w-4 h-4" />
// // //               <span>Save Template</span>
// // //             </button>
// // //           </div>
// // //       </div>
// // //   );

// // //   return (
// // //     <div>
// // //       {/* ================== DESKTOP VIEW ================== */}
// // //       <div className="hidden md:block bg-gray-50 min-h-screen" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
// // //         <div className="flex h-screen">
// // //           {/* --- Left Column: Template List --- */}
// // //           <aside className="w-80 bg-white border-r border-gray-200 shadow-sm flex-shrink-0">
// // //             <TemplateList />
// // //           </aside>

// // //           {/* --- Right Column: Template Editor --- */}
// // //           <main className="flex-1 p-8 overflow-y-auto">
// // //             <h1 className="text-2xl font-semibold text-gray-900 mb-8">Template Editor</h1>
// // //             <div className="max-w-4xl">
// // //               <TemplateEditor />
// // //             </div>
// // //           </main>
// // //         </div>
// // //       </div>

// // //       {/* ================== MOBILE VIEW ================== */}
// // //       <div className="block md:hidden bg-gray-50 min-h-screen relative">
// // //         {/* --- Overlay for when sidebar is open --- */}
// // //         {sidebarOpen && (
// // //           <div
// // //             className="fixed inset-0 bg-black bg-opacity-50 z-40"
// // //             onClick={() => setSidebarOpen(false)}
// // //           />
// // //         )}

// // //         {/* --- Mobile Sidebar (Slide-in) --- */}
// // //         <div
// // //           className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ${
// // //             sidebarOpen ? 'translate-x-0' : '-translate-x-full'
// // //           }`}
// // //         >
// // //           <TemplateList isMobile={true} />
// // //         </div>

// // //         {/* --- Main Mobile Content --- */}
// // //         <main className="p-4">
// // //           <div className="mb-6">
// // //             <button
// // //               onClick={() => setSidebarOpen(true)}
// // //               className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors mb-4"
// // //             >
// // //               <Menu className="w-5 h-5" />
// // //               <span className="text-sm font-medium">Templates</span>
// // //             </button>
// // //             <div className="px-3">
// // //               <h1 className="text-xl font-semibold text-gray-900">{selectedTemplate.name}</h1>
// // //             </div>
// // //           </div>
// // //           <TemplateEditor />
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default withAuth(TemplatePage);

// // "use client"

// // import React, { useState, useEffect } from 'react'; // Import useEffect
// // import { Plus, Eye, Save, Menu, X } from 'lucide-react';
// // import { withAuth } from '../../components/withAuth';
// // import { useSession } from 'next-auth/react';
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../lib/store';
// // import toast, { Toaster } from 'react-hot-toast'; // For user feedback

// // // Define the Template interface
// // interface Template {
// //   id: string;
// //   name: string;
// //   content: string;
// // }

// // const TemplatePage: React.FC = () => {
// //   const [templates, setTemplates] = useState<Template[]>([]);
// //   const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
// //   const [templateName, setTemplateName] = useState('');
// //   const [templateContent, setTemplateContent] = useState('');
// //   const [sidebarOpen, setSidebarOpen] = useState(false);
// //   const [isLoading, setIsLoading] = useState(true); // Loading state

// //   const { data: session } = useSession();

// //   // --- Fetch Templates from Backend ---
// //   useEffect(() => {
// //     const fetchTemplates = async () => {
// //       if (!session) return; // Don't fetch if not logged in

// //       try {
// //         setIsLoading(true);
// //         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates`, {
// //           headers: {
// //             'Authorization': `Bearer ${session.accessToken}`,
// //           },
// //         });

// //         if (!response.ok) {
// //           throw new Error('Failed to fetch templates');
// //         }

// //         const data = await response.json();
// //         setTemplates(data.templates);

// //         // Select the first template by default if available
// //         if (data.templates.length > 0) {
// //           handleTemplateSelect(data.templates[0]);
// //         } else {
// //           setSelectedTemplate(null); // No templates available
// //         }
// //       } catch (error) {
// //         console.error(error);
// //         toast.error('Could not load templates.');
// //       } finally {
// //         setIsLoading(false);
// //       }
// //     };

// //     fetchTemplates();
// //   }, [session]); // Re-run when session becomes available

// //   // --- API Handlers ---

// //   const handleTemplateSelect = (template: Template) => {
// //     setSelectedTemplate(template);
// //     setTemplateName(template.name);
// //     setTemplateContent(template.content);
// //     if (window.innerWidth < 768) {
// //       setSidebarOpen(false);
// //     }
// //   };

// //   const handleSaveTemplate = async () => {
// //     if (!selectedTemplate) return;

// //     const toastId = toast.loading('Saving template...');
// //     try {
// //       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/update/${selectedTemplate.id}`, {
// //         method: 'PUT',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           'Authorization': `Bearer ${session.accessToken}`,
// //         },
// //         body: JSON.stringify({
// //           name: templateName,
// //           content: templateContent,
// //         }),
// //       });

// //       if (!response.ok) {
// //         throw new Error('Failed to save template');
// //       }
      
// //       const { template: updatedTemplate } = await response.json();

// //       // Update the list with the new data from the server
// //       setTemplates(templates.map(t => t.id === updatedTemplate.id ? updatedTemplate : t));
// //       toast.success('Template saved!', { id: toastId });

// //     } catch (error) {
// //       console.error(error);
// //       toast.error('Could not save template.', { id: toastId });
// //     }
// //   };

// //   const handleAddTemplate = async () => {
// //     const toastId = toast.loading('Adding new template...');
// //     try {
// //       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/create`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           'Authorization': `Bearer ${session.accessToken}`,
// //         },
// //         body: JSON.stringify({
// //           name: 'New Template',
// //           content: 'Enter your template content here...',
// //         }),
// //       });
// //        if (!response.ok) {
// //         throw new Error('Failed to create template');
// //       }

// //       const { template: newTemplate } = await response.json();

// //       // Add the new template to the top of the list and select it
// //       setTemplates([newTemplate, ...templates]);
// //       handleTemplateSelect(newTemplate);
// //       toast.success('New template added!', { id: toastId });

// //     } catch(error) {
// //        console.error(error);
// //        toast.error('Could not add template.', { id: toastId });
// //     }
// //   };

// //   const handlePreview = () => {
// //     alert('Preview:\n\n' + templateContent);
// //   };
  
// //   // --- Reusable UI Components (No changes here, but included for completeness) ---

// //   const TemplateList = ({ isMobile = false }) => (
// //     <div className="p-4 md:p-6">
// //       <div className="flex items-center justify-between mb-6">
// //         <h1 className="text-lg md:text-xl font-semibold text-gray-900">Templates</h1>
// //         <div className="flex items-center space-x-2">
// //           <button
// //             onClick={handleAddTemplate}
// //             className="w-8 h-8 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center transition-colors"
// //           >
// //             <Plus className="w-4 h-4" />
// //           </button>
// //           {isMobile && (
// //             <button
// //               onClick={() => setSidebarOpen(false)}
// //               className="w-8 h-8 text-gray-500 hover:text-gray-700 flex items-center justify-center"
// //             >
// //               <X className="w-5 h-5" />
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //       <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
// //         {isLoading ? (
// //           <p className="text-gray-500 p-4">Loading...</p>
// //         ) : templates.length > 0 ? (
// //           templates.map((template) => (
// //             <div
// //               key={template.id}
// //               onClick={() => handleTemplateSelect(template)}
// //               className={`p-3 md:p-4 rounded-lg cursor-pointer transition-colors ${
// //                 selectedTemplate?.id === template.id
// //                   ? 'bg-pink-50 border border-pink-200'
// //                   : 'hover:bg-gray-50 border border-transparent'
// //               }`}
// //             >
// //               <h3 className="font-medium text-gray-900 mb-1 text-sm md:text-base">{template.name}</h3>
// //               <p className="text-xs md:text-sm text-gray-600 line-clamp-2">{template.content}</p>
// //             </div>
// //           ))
// //         ) : (
// //           <p className="text-gray-500 p-4">No templates found. Add one to get started!</p>
// //         )}
// //       </div>
// //     </div>
// //   );

// //   const TemplateEditor = () => (
// //      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 shadow-sm">
// //         <div className="mb-4 md:mb-6">
// //           <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-2">Template Name</label>
// //           <input
// //             id="template-name"
// //             type="text"
// //             value={templateName}
// //             onChange={(e) => setTemplateName(e.target.value)}
// //             className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow text-sm md:text-base"
// //             placeholder="Enter template name"
// //             disabled={!selectedTemplate}
// //           />
// //         </div>
// //         <div className="mb-4 md:mb-6">
// //           <label htmlFor="template-content" className="block text-sm font-medium text-gray-700 mb-2">Template Content</label>
// //           <textarea
// //             id="template-content"
// //             value={templateContent}
// //             onChange={(e) => setTemplateContent(e.target.value)}
// //             rows={8}
// //             className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow resize-y text-sm md:text-base"
// //             placeholder={selectedTemplate ? "Enter your template content here..." : "Select or create a template to begin."}
// //             disabled={!selectedTemplate}
// //           />
// //         </div>
// //         <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
// //             <button
// //               onClick={handlePreview}
// //               className="w-full sm:w-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
// //               disabled={!selectedTemplate}
// //             >
// //               <Eye className="w-4 h-4" />
// //               <span>Preview</span>
// //             </button>
// //             <button
// //               onClick={handleSaveTemplate}
// //               className="w-full sm:w-auto px-6 py-2 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300"
// //               disabled={!selectedTemplate}
// //             >
// //               <Save className="w-4 h-4" />
// //               <span>Save Template</span>
// //             </button>
// //         </div>
// //       </div>
// //   );

// //   return (
// //     <div>
// //       <Toaster position="top-center" /> {/* Add Toaster for notifications */}
// //       {/* ================== DESKTOP VIEW ================== */}
// //       <div className="hidden md:block bg-gray-50 min-h-screen" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
// //         <div className="flex h-screen">
// //           <aside className="w-80 bg-white border-r border-gray-200 shadow-sm flex-shrink-0">
// //             <TemplateList />
// //           </aside>
// //           <main className="flex-1 p-8 overflow-y-auto">
// //             <h1 className="text-2xl font-semibold text-gray-900 mb-8">Template Editor</h1>
// //             <div className="max-w-4xl">
// //               <TemplateEditor />
// //             </div>
// //           </main>
// //         </div>
// //       </div>

// //       {/* ================== MOBILE VIEW ================== */}
// //       <div className="block md:hidden bg-gray-50 min-h-screen relative">
// //         {sidebarOpen && (
// //           <div
// //             className="fixed inset-0 bg-black bg-opacity-50 z-40"
// //             onClick={() => setSidebarOpen(false)}
// //           />
// //         )}
// //         <div
// //           className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ${
// //             sidebarOpen ? 'translate-x-0' : '-translate-x-full'
// //           }`}
// //         >
// //           <TemplateList isMobile={true} />
// //         </div>
// //         <main className="p-4">
// //           <div className="mb-6">
// //             <button
// //               onClick={() => setSidebarOpen(true)}
// //               className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors mb-4"
// //             >
// //               <Menu className="w-5 h-5" />
// //               <span className="text-sm font-medium">Templates</span>
// //             </button>
// //             <div className="px-3">
// //               <h1 className="text-xl font-semibold text-gray-900">{selectedTemplate?.name || 'No Template Selected'}</h1>
// //             </div>
// //           </div>
// //           <TemplateEditor />
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default withAuth(TemplatePage);

// "use client"

// import React, { useState, useEffect } from 'react';
// import { Plus, Eye, Save, Menu, X } from 'lucide-react';
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react';
// import toast, { Toaster } from 'react-hot-toast';
// import { useSelector } from 'react-redux'; // 1. Import useSelector
// import { RootState } from '../../lib/store';   // 2. Import your RootState

// // Define the Template interface
// interface Template {
//   id: string;
//   name: string;
//   content: string;
// }

// const TemplatePage: React.FC = () => {
//   const [templates, setTemplates] = useState<Template[]>([]);
//   const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
//   const [templateName, setTemplateName] = useState('');
//   const [templateContent, setTemplateContent] = useState('');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   const { data: session } = useSession();
//   // 3. Get the selectedEvent from the Redux store
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const eventId = selectedEvent?.id; // Use the ID from the selected event

//   // --- Fetch Templates from Backend ---
//   useEffect(() => {
//     const fetchTemplates = async () => {
//       // Wait for session and eventId to be available
//       if (!session?.accessToken || !eventId) {
//         // If there's no eventId, it's not an error, just means no event is selected.
//         setTemplates([]);
//         setIsLoading(false);
//         return;
//       };

//       try {
//         setIsLoading(true);
//         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/${eventId}`, {
//           headers: {
//             'Authorization': `Bearer ${session.accessToken}`,
//           },
//         });

//         if (!response.ok) throw new Error('Failed to fetch templates');

//         const data = await response.json();
//         setTemplates(data.templates);

//         if (data.templates.length > 0) {
//           handleTemplateSelect(data.templates[0]);
//         } else {
//           setSelectedTemplate(null);
//           setTemplateName('');
//           setTemplateContent('');
//         }
//       } catch (error) {
//         console.error(error);
//         toast.error('Could not load templates.');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchTemplates();
//   }, [session, eventId]); // 4. useEffect now depends on eventId from Redux

//   // --- Handlers ---
//   const handleTemplateSelect = (template: Template) => {
//     setSelectedTemplate(template);
//     setTemplateName(template.name);
//     setTemplateContent(template.content);
//     if (window.innerWidth < 768) setSidebarOpen(false);
//   };

//   const handleSaveTemplate = async () => {
//     if (!selectedTemplate || !session?.accessToken) return;

//     const toastId = toast.loading('Saving template...');
//     try {
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/templates/update/${selectedTemplate.id}`,
//         {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${session.accessToken}`,
//           },
//           body: JSON.stringify({
//             name: templateName,
//             content: templateContent,
//           }),
//         }
//       );

//       if (!response.ok) throw new Error('Failed to save template');

//       const { template: updatedTemplate } = await response.json();
//       setTemplates(
//         templates.map(t => (t.id === updatedTemplate.id ? updatedTemplate : t))
//       );
//       toast.success('Template saved!', { id: toastId });
//     } catch (error) {
//       console.error(error);
//       toast.error('Could not save template.', { id: toastId });
//     }
//   };

//   const handleAddTemplate = async () => {
//     // Check for eventId from Redux
//     if (!session?.accessToken || !eventId) {
//         toast.error("Please select an event first.");
//         return;
//     }

//     const toastId = toast.loading('Adding new template...');
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/create`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify({
//           name: 'New Template',
//           content: 'Enter your template content here...',
//           eventId: eventId, // Pass the eventId from Redux
//         }),
//       });

//       if (!response.ok) throw new Error('Failed to create template');

//       const { template: newTemplate } = await response.json();
//       setTemplates([newTemplate, ...templates]);
//       handleTemplateSelect(newTemplate);
//       toast.success('New template added!', { id: toastId });
//     } catch (error) {
//       console.error(error);
//       toast.error('Could not add template.', { id: toastId });
//     }
//   };

//   const handlePreview = () => {
//     alert('Preview:\n\n' + templateContent);
//   };

//   // --- UI Components ---
//   const TemplateList = ({ isMobile = false }) => (
//     <div className="p-4 md:p-6">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-lg md:text-xl font-semibold text-gray-900">Templates</h1>
//         <div className="flex items-center space-x-2">
//           <button
//             onClick={handleAddTemplate}
//             className="w-8 h-8 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center transition-colors"
//           >
//             <Plus className="w-4 h-4" />
//           </button>
//           {isMobile && (
//             <button
//               onClick={() => setSidebarOpen(false)}
//               className="w-8 h-8 text-gray-500 hover:text-gray-700 flex items-center justify-center"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>
//       <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
//         {isLoading ? (
//           <p className="text-gray-500 p-4">Loading...</p>
//         ) : templates.length > 0 ? (
//           templates.map((template) => (
//             <div
//               key={template.id}
//               onClick={() => handleTemplateSelect(template)}
//               className={`p-3 md:p-4 rounded-lg cursor-pointer transition-colors ${
//                 selectedTemplate?.id === template.id
//                   ? 'bg-pink-50 border border-pink-200'
//                   : 'hover:bg-gray-50 border border-transparent'
//               }`}
//             >
//               <h3 className="font-medium text-gray-900 mb-1 text-sm md:text-base">{template.name}</h3>
//               <p className="text-xs md:text-sm text-gray-600 line-clamp-2">{template.content}</p>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500 p-4">No templates found. Add one to get started!</p>
//         )}
//       </div>
//     </div>
//   );

//   const TemplateEditor = () => (
//     <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 shadow-sm">
//       <div className="mb-4 md:mb-6">
//         <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-2">Template Name</label>
//         <input
//           id="template-name"
//           type="text"
//           value={templateName}
//           onChange={(e) => setTemplateName(e.target.value)}
//           className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow text-sm md:text-base"
//           placeholder="Enter template name"
//           disabled={!selectedTemplate}
//         />
//       </div>
//       <div className="mb-4 md:mb-6">
//         <label htmlFor="template-content" className="block text-sm font-medium text-gray-700 mb-2">Template Content</label>
//         <textarea
//           id="template-content"
//           value={templateContent}
//           onChange={(e) => setTemplateContent(e.target.value)}
//           rows={8}
//           className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow resize-y text-sm md:text-base"
//           placeholder={selectedTemplate ? "Enter your template content here..." : "Select or create a template to begin."}
//           disabled={!selectedTemplate}
//         />
//       </div>
//       <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
//         <button
//           onClick={handlePreview}
//           className="w-full sm:w-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
//           disabled={!selectedTemplate}
//         >
//           <Eye className="w-4 h-4" />
//           <span>Preview</span>
//         </button>
//         <button
//           onClick={handleSaveTemplate}
//           className="w-full sm:w-auto px-6 py-2 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300"
//           disabled={!selectedTemplate}
//         >
//           <Save className="w-4 h-4" />
//           <span>Save Template</span>
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div>
//       <Toaster position="top-center" />

//       {/* DESKTOP VIEW */}
//       <div className="hidden md:block bg-gray-50 min-h-screen" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
//         <div className="flex h-screen">
//           <aside className="w-80 bg-white border-r border-gray-200 shadow-sm flex-shrink-0">
//             <TemplateList />
//           </aside>
//           <main className="flex-1 p-8 overflow-y-auto">
//             <h1 className="text-2xl font-semibold text-gray-900 mb-8">Template Editor</h1>
//             <div className="max-w-4xl">
//               <TemplateEditor />
//             </div>
//           </main>
//         </div>
//       </div>

//       {/* MOBILE VIEW */}
//       <div className="block md:hidden bg-gray-50 min-h-screen relative">
//         {sidebarOpen && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-50 z-40"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}
//         <div
//           className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ${
//             sidebarOpen ? 'translate-x-0' : '-translate-x-full'
//           }`}
//         >
//           <TemplateList isMobile={true} />
//         </div>
//         <main className="p-4">
//           <div className="mb-6">
//             <button
//               onClick={() => setSidebarOpen(true)}
//               className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors mb-4"
//             >
//               <Menu className="w-5 h-5" />
//               <span className="text-sm font-medium">Templates</span>
//             </button>
//             <div className="px-3">
//               <h1 className="text-xl font-semibold text-gray-900">{selectedTemplate?.name || 'No Template Selected'}</h1>
//             </div>
//           </div>
//           <TemplateEditor />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default withAuth(TemplatePage);

"use client"

import React, { useState, useEffect } from 'react';
import { Plus, Eye, Save, Menu, X } from 'lucide-react';
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';

// Define the Template interface
interface Template {
  id: string;
  name: string;
  content: string;
}

// ===================================================================
// 1. Define child components OUTSIDE the parent component
// ===================================================================

interface TemplateListProps {
  isLoading: boolean;
  templates: Template[];
  selectedTemplate: Template | null;
  handleTemplateSelect: (template: Template) => void;
  handleAddTemplate: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  isMobile?: boolean;
}

const TemplateList: React.FC<TemplateListProps> = ({
  isLoading,
  templates,
  selectedTemplate,
  handleTemplateSelect,
  handleAddTemplate,
  setSidebarOpen,
  isMobile = false,
}) => (
  <div className="p-4 md:p-6">
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-lg md:text-xl font-semibold text-gray-900">Templates</h1>
      <div className="flex items-center space-x-2">
        <button
          onClick={handleAddTemplate}
          className="w-8 h-8 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
        {isMobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 text-gray-500 hover:text-gray-700 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
    <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
      {isLoading ? (
        <p className="text-gray-500 p-4">Loading...</p>
      ) : templates.length > 0 ? (
        templates.map((template) => (
          <div
            key={template.id}
            onClick={() => handleTemplateSelect(template)}
            className={`p-3 md:p-4 rounded-lg cursor-pointer transition-colors ${
              selectedTemplate?.id === template.id
                ? 'bg-pink-50 border border-pink-200'
                : 'hover:bg-gray-50 border border-transparent'
            }`}
          >
            <h3 className="font-medium text-gray-900 mb-1 text-sm md:text-base">{template.name}</h3>
            <p className="text-xs md:text-sm text-gray-600 line-clamp-2">{template.content}</p>
          </div>
        ))
      ) : (
        <p className="text-gray-500 p-4">No templates found. Add one to get started!</p>
      )}
    </div>
  </div>
);


interface TemplateEditorProps {
    templateName: string;
    setTemplateName: (name: string) => void;
    templateContent: string;
    setTemplateContent: (content: string) => void;
    handlePreview: () => void;
    handleSaveTemplate: () => void;
    selectedTemplate: Template | null;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({
    templateName,
    setTemplateName,
    templateContent,
    setTemplateContent,
    handlePreview,
    handleSaveTemplate,
    selectedTemplate,
}) => (
  <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 shadow-sm">
    <div className="mb-4 md:mb-6">
      <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-2">Template Name</label>
      <input
        id="template-name"
        type="text"
        value={templateName}
        onChange={(e) => setTemplateName(e.target.value)}
        className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow text-sm md:text-base"
        placeholder="Enter template name"
        disabled={!selectedTemplate}
      />
    </div>
    <div className="mb-4 md:mb-6">
      <label htmlFor="template-content" className="block text-sm font-medium text-gray-700 mb-2">Template Content</label>
      <textarea
        id="template-content"
        value={templateContent}
        onChange={(e) => setTemplateContent(e.target.value)}
        rows={8}
        className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-shadow resize-y text-sm md:text-base"
        placeholder={selectedTemplate ? "Enter your template content here..." : "Select or create a template to begin."}
        disabled={!selectedTemplate}
      />
    </div>
    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
      <button
        onClick={handlePreview}
        className="w-full sm:w-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
        disabled={!selectedTemplate}
      >
        <Eye className="w-4 h-4" />
        <span>Preview</span>
      </button>
      <button
        onClick={handleSaveTemplate}
        className="w-full sm:w-auto px-6 py-2 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300"
        disabled={!selectedTemplate}
      >
        <Save className="w-4 h-4" />
        <span>Save Template</span>
      </button>
    </div>
  </div>
);

// ===================================================================
// This is the main Page Component
// ===================================================================

const TemplatePage: React.FC = () => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [templateName, setTemplateName] = useState('');
  const [templateContent, setTemplateContent] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const eventId = selectedEvent?.id;

  // --- Fetch Templates from Backend ---
  useEffect(() => {
    const fetchTemplates = async () => {
      if (!session?.accessToken || !eventId) {
        setTemplates([]);
        setSelectedTemplate(null);
        setTemplateName('');
        setTemplateContent('');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/${eventId}`, {
          headers: {
            'Authorization': `Bearer ${session.accessToken}`,
          },
        });

        if (!response.ok) throw new Error('Failed to fetch templates');

        const data = await response.json();
        setTemplates(data.templates);

        if (data.templates.length > 0) {
          handleTemplateSelect(data.templates[0]);
        } else {
          setSelectedTemplate(null);
          setTemplateName('');
          setTemplateContent('');
        }
      } catch (error) {
        console.error(error);
        toast.error('Could not load templates.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTemplates();
  }, [session, eventId]);

  // --- Handlers ---
  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setTemplateName(template.name);
    setTemplateContent(template.content);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const handleSaveTemplate = async () => {
    if (!selectedTemplate || !session?.accessToken) return;

    const toastId = toast.loading('Saving template...');
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/templates/update/${selectedTemplate.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify({
            name: templateName,
            content: templateContent,
          }),
        }
      );

      if (!response.ok) throw new Error('Failed to save template');

      const { template: updatedTemplate } = await response.json();
      setTemplates(
        templates.map(t => (t.id === updatedTemplate.id ? updatedTemplate : t))
      );
      toast.success('Template saved!', { id: toastId });
    } catch (error) {
      console.error(error);
      toast.error('Could not save template.', { id: toastId });
    }
  };

  const handleAddTemplate = async () => {
    if (!session?.accessToken || !eventId) {
        toast.error("Please select an event first.");
        return;
    }

    const toastId = toast.loading('Adding new template...');
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/templates/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify({
          name: 'New Template',
          content: 'Enter your template content here...',
          eventId: eventId,
        }),
      });

      if (!response.ok) throw new Error('Failed to create template');

      const { template: newTemplate } = await response.json();
      setTemplates([newTemplate, ...templates]);
      handleTemplateSelect(newTemplate);
      toast.success('New template added!', { id: toastId });
    } catch (error) {
      console.error(error);
      toast.error('Could not add template.', { id: toastId });
    }
  };

  const handlePreview = () => {
    alert('Preview:\n\n' + templateContent);
  };

  return (
    <div>
      <Toaster position="top-center" />

      {/* DESKTOP VIEW */}
      <div className="hidden md:block bg-gray-50 min-h-screen" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
        <div className="flex h-screen">
          <aside className="w-80 bg-white border-r border-gray-200 shadow-sm flex-shrink-0">
            <TemplateList 
                isLoading={isLoading}
                templates={templates}
                selectedTemplate={selectedTemplate}
                handleTemplateSelect={handleTemplateSelect}
                handleAddTemplate={handleAddTemplate}
                setSidebarOpen={setSidebarOpen}
            />
          </aside>
          <main className="flex-1 p-8 overflow-y-auto">
            <h1 className="text-2xl font-semibold text-gray-900 mb-8">Template Editor</h1>
            <div className="max-w-4xl">
              <TemplateEditor 
                templateName={templateName}
                setTemplateName={setTemplateName}
                templateContent={templateContent}
                setTemplateContent={setTemplateContent}
                handlePreview={handlePreview}
                handleSaveTemplate={handleSaveTemplate}
                selectedTemplate={selectedTemplate}
              />
            </div>
          </main>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="block md:hidden bg-gray-50 min-h-screen relative">
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <div
          className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <TemplateList 
            isLoading={isLoading}
            templates={templates}
            selectedTemplate={selectedTemplate}
            handleTemplateSelect={handleTemplateSelect}
            handleAddTemplate={handleAddTemplate}
            setSidebarOpen={setSidebarOpen}
            isMobile={true}
           />
        </div>
        <main className="p-4">
          <div className="mb-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors mb-4"
            >
              <Menu className="w-5 h-5" />
              <span className="text-sm font-medium">Templates</span>
            </button>
            <div className="px-3">
              <h1 className="text-xl font-semibold text-gray-900">{selectedTemplate?.name || 'No Template Selected'}</h1>
            </div>
          </div>
          <TemplateEditor 
            templateName={templateName}
            setTemplateName={setTemplateName}
            templateContent={templateContent}
            setTemplateContent={setTemplateContent}
            handlePreview={handlePreview}
            handleSaveTemplate={handleSaveTemplate}
            selectedTemplate={selectedTemplate}
          />
        </main>
      </div>
    </div>
  );
};

export default withAuth(TemplatePage);