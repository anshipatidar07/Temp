// // "use client";
// // import React, { useState } from 'react';
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../../lib/store'; 
// // import { ChevronLeft } from 'lucide-react';
// // import { useRouter } from 'next/navigation';
// // import { useSession } from 'next-auth/react';
// // import CustomSnackbar from '../../../components/CustomSnackbar'; 

// // interface GuestData {
// //   familyHeadName: string;
// //   firstName: string;
// //   lastName: string;
// //   gender: string;
// //   side: string;
// //   phoneNumber: string;
// //   whatsappNumber: string;
// //   isFamilyHead: boolean;
// //   numberOfKids: number;
// //   rsvpStatus: string;
// //   guestCategory: string;
// //   accommodationStatus: string;
// // }

// // const CreateSingleGuest: React.FC = () => {
// //   const router = useRouter();
// //   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  
// //   const [formData, setFormData] = useState<GuestData>({
// //     familyHeadName: '',
// //     firstName: '',
// //     lastName: '',
// //     gender: '',
// //     side: '',
// //     phoneNumber: '',
// //     whatsappNumber: '',
// //     isFamilyHead: false,
// //     numberOfKids: 0,
// //     rsvpStatus: 'Pending',
// //     guestCategory: '',
// //     accommodationStatus: 'NotRequired',
// //   });

// //   const [loading, setLoading] = useState<boolean>(false);
// //   const { data: session } = useSession();

// //   const [snackbar, setSnackbar] = useState<{
// //     open: boolean;
// //     message: string;
// //     severity: "success" | "error";
// //   }>({ open: false, message: "", severity: "success" });

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
// //     const { name, value, type } = e.target;
// //     setFormData((prevData) => ({
// //       ...prevData,
// //       [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
// //     }));
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
    
// //     if (!selectedEvent || !selectedEvent.id) {
// //       setSnackbar({
// //         open: true, 
// //         message: 'No event selected. Please select an event first.', 
// //         severity: 'error'
// //       });
// //       return;
// //     }
    
// //     if (!session || !session.accessToken) {
// //         setSnackbar({
// //             open: true, 
// //             message: 'You are not authenticated. Please log in again.', 
// //             severity: 'error'
// //         });
// //         return;
// //     }

// //     setLoading(true);

// //     try {
// //       const payload = {
// //         family_head_name: formData.familyHeadName,
// //         first_name: formData.firstName,
// //         last_name: formData.lastName,
// //         gender: formData.gender,
// //         side: formData.side,
// //         phoneNo: formData.phoneNumber,
// //         whatsappNo: formData.whatsappNumber,
// //         is_family_head: formData.isFamilyHead,
// //         guest_category: formData.guestCategory,
// //         number_of_kids: Number(formData.numberOfKids),
// //         rsvpStatus: formData.rsvpStatus,
// //         accomodation_status: formData.accommodationStatus,
// //         events: [{ id: selectedEvent.id }],
// //       };

// //       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           'Authorization': `Bearer ${session.accessToken}`,
// //         },
// //         body: JSON.stringify(payload),
// //       });

// //       if (!response.ok) {
// //         const errorData = await response.json();
// //         throw new Error(errorData.error || 'Failed to create guest');
// //       }

// //       const result = await response.json();
      
// //       // 1. Show Success Message
// //       setSnackbar({
// //         open: true,
// //         message: result.message || 'Guest created successfully!',
// //         severity: 'success'
// //       });

// //       // 2. Reset form
// //       setFormData({
// //         familyHeadName: '',
// //         firstName: '',
// //         lastName: '',
// //         gender: '',
// //         side: '',
// //         phoneNumber: '',
// //         whatsappNumber: '',
// //         isFamilyHead: false,
// //         numberOfKids: 0,
// //         rsvpStatus: 'Pending',
// //         guestCategory: '',
// //         accommodationStatus: 'NotRequired',
// //       });

// //       // ✅ 3. Navigate to /guest after 2 seconds
// //       setTimeout(() => {
// //         router.push('/guest');
// //       }, 2000);

// //     } catch (err: unknown) {
// //         // Optional: Log the real error to the console for your own debugging
// //         console.error("Error creating guest:", err);
        
// //         // ✅ User-friendly error message for the UI
// //         setSnackbar({
// //             open: true,
// //             message: "Sorry, something went wrong. Please try again.",
// //             severity: 'error'
// //         });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 p-4">
// //       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
// //         <div className="flex items-center gap-3 mb-6">
// //           <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" onClick={() => router.back()} />
// //           <h1 className="text-2xl font-bold text-gray-900">Add New Guest</h1>
// //         </div>

// //         {selectedEvent ? (
// //           <p className="mb-4 text-gray-700">Adding guest for event: <span className="font-semibold">{selectedEvent.name}</span></p>
// //         ) : (
// //           <p className="mb-4 text-red-600">Please select an event to add guests.</p>
// //         )}

// //         <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //           <div>
// //             <label htmlFor="familyHeadName" className="block text-sm font-medium text-gray-700">Family Head Name</label>
// //             <input type="text" name="familyHeadName" id="familyHeadName" value={formData.familyHeadName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div>
// //             <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
// //             <input type="text" name="firstName" id="firstName" value={formData.firstName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div>
// //             <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
// //             <input type="text" name="lastName" id="lastName" value={formData.lastName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div>
// //             <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
// //             <select name="gender" id="gender" value={formData.gender} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
// //               <option value="">Select Gender</option>
// //               <option value="Male">Male</option>
// //               <option value="Female">Female</option>
// //               <option value="Other">Other</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label htmlFor="side" className="block text-sm font-medium text-gray-700">Side</label>
// //             <select name="side" id="side" value={formData.side} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
// //               <option value="">Select Side</option>
// //               <option value="Bride">Bride</option>
// //               <option value="Groom">Groom</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">Phone Number</label>
// //             <input type="text" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div>
// //             <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
// //             <input type="text" name="whatsappNumber" id="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div className="flex items-center">
// //             <input type="checkbox" name="isFamilyHead" id="isFamilyHead" checked={formData.isFamilyHead} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
// //             <label htmlFor="isFamilyHead" className="ml-2 block text-sm font-medium text-gray-700">Is Family Head</label>
// //           </div>
// //           <div>
// //             <label htmlFor="numberOfKids" className="block text-sm font-medium text-gray-700">Number of Kids</label>
// //             <input type="number" name="numberOfKids" id="numberOfKids" value={formData.numberOfKids} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
// //           </div>
// //           <div>
// //             <label htmlFor="rsvpStatus" className="block text-sm font-medium text-gray-700">RSVP Status</label>
// //             <select name="rsvpStatus" id="rsvpStatus" value={formData.rsvpStatus} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
// //               <option value="Pending">Pending</option>
// //               <option value="Confirmed">Confirmed</option>
// //               <option value="Declined">Declined</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label htmlFor="guestCategory" className="block text-sm font-medium text-gray-700">Guest Category</label>
// //             <select name="guestCategory" id="guestCategory" value={formData.guestCategory} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
// //               <option value="">Select Category</option>
// //               <option value="Family">Family</option>
// //               <option value="Friends">Friends</option>
// //               <option value="Colleagues">Colleagues</option>
// //               <option value="Relatives">Relatives</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label htmlFor="accommodationStatus" className="block text-sm font-medium text-gray-700">Accommodation Status</label>
// //             <select name="accommodationStatus" id="accommodationStatus" value={formData.accommodationStatus} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
// //               <option value="NotRequired">NotRequired</option>
// //               <option value="Required">Required</option>
// //               <option value="Pending">Pending</option>
// //             </select>
// //           </div>
// //           <div className="col-span-1 md:col-span-2">
// //             <button type="submit" disabled={loading || !selectedEvent} className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
// //               {loading ? 'Adding Guest...' : 'Add Guest'}
// //             </button>
// //           </div>
// //         </form>

// //         <CustomSnackbar
// //           open={snackbar.open}
// //           message={snackbar.message}
// //           severity={snackbar.severity}
// //           onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// //         />

// //       </div>
// //     </div>
// //   );
// // };

// // export default CreateSingleGuest;

// // "use client";
// // import React, { useState, useEffect } from 'react';
// // import { useSelector } from 'react-redux';
// // import { useRouter, useParams } from 'next/navigation';
// // import { ChevronLeft } from 'lucide-react';
// // import { RootState } from '../../../lib/store';
// // import { useSession } from 'next-auth/react';
// // import CustomSnackbar from '../../../components/CustomSnackbar';

// // interface GuestData {
// //   familyHeadName: string;
// //   firstName: string;
// //   lastName: string;
// //   gender: string;
// //   side: string;
// //   phoneNumber: string;
// //   whatsappNumber: string;
// //   isFamilyHead: boolean;
// //   numberOfKids: number;
// //   rsvpStatus: string;
// //   guestCategory: string;
// //   accommodationStatus: string;
// // }

// // const CreateSingleGuest: React.FC = () => {
// //   const router = useRouter();
// //   const params = useParams() as { id?: string };
// //   const guestId = params?.id; // If available → Edit mode

// //   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
// //   const { data: session } = useSession();

// //   const [loading, setLoading] = useState<boolean>(false);
// //   const [formData, setFormData] = useState<GuestData>({
// //     familyHeadName: '',
// //     firstName: '',
// //     lastName: '',
// //     gender: '',
// //     side: '',
// //     phoneNumber: '',
// //     whatsappNumber: '',
// //     isFamilyHead: false,
// //     numberOfKids: 0,
// //     rsvpStatus: 'Pending',
// //     guestCategory: '',
// //     accommodationStatus: 'Pending',
// //   });

// //   const [snackbar, setSnackbar] = useState({
// //     open: false,
// //     message: "",
// //     severity: "success" as "success" | "error"
// //   });

// //   const isEditMode = Boolean(guestId);

// //   // Fetch Guest Data if Editing
// //   useEffect(() => {
// //     if (!isEditMode || !guestId) return;
// //     if (!session?.accessToken) return;

// //     const fetchGuest = async () => {
// //       try {
// //         const res = await fetch(
// //           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/${guestId}`,
// //           { headers: { Authorization: `Bearer ${session.accessToken}` } }
// //         );

// //         if (!res.ok) throw new Error("Failed to fetch guest");
// //         const data = await res.json();

// //         setFormData({
// //           familyHeadName: data.family_head_name,
// //           firstName: data.first_name,
// //           lastName: data.last_name,
// //           gender: data.gender,
// //           side: data.side,
// //           phoneNumber: data.phoneNo,
// //           whatsappNumber: data.whatsappNo,
// //           isFamilyHead: data.is_family_head,
// //           numberOfKids: data.number_of_kids,
// //           rsvpStatus: data.rsvpStatus,
// //           guestCategory: data.guest_category,
// //           accommodationStatus: data.accomodation_status,
// //         });
// //       } catch (err) {
// //         console.error(err);
// //       }
// //     };

// //     fetchGuest();
// //   }, [guestId, isEditMode, session]);


// //   // Unified Submit Handler
// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();

// //     if (!session?.accessToken) {
// //       setSnackbar({ open: true, message: "Authentication error", severity: "error" });
// //       return;
// //     }

// //     setLoading(true);

// //     const payload = {
// //       family_head_name: formData.familyHeadName,
// //       first_name: formData.firstName,
// //       last_name: formData.lastName,
// //       gender: formData.gender,
// //       side: formData.side,
// //       phoneNo: formData.phoneNumber,
// //       whatsappNo: formData.whatsappNumber,
// //       is_family_head: formData.isFamilyHead,
// //       guest_category: formData.guestCategory,
// //       number_of_kids: Number(formData.numberOfKids),
// //       rsvpStatus: formData.rsvpStatus,
// //       accomodation_status: formData.accommodationStatus,
// //       events: selectedEvent ? [{ id: selectedEvent.id }] : undefined,
// //     };

// //     try {
// //       const url = isEditMode
// //         ? `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`
// //         : `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`;

// //       const method = isEditMode ? "PUT" : "POST";

// //       const res = await fetch(url, {
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${session.accessToken}`
// //         },
// //         body: JSON.stringify(payload),
// //       });

// //       if (!res.ok) throw new Error("API failed");

// //       setSnackbar({
// //         open: true,
// //         message: isEditMode ? "Guest updated successfully!" : "Guest created successfully!",
// //         severity: "success"
// //       });

// //       setTimeout(() => router.push('/guest'), 800);
      
// //     } catch (err) {
// //       console.error(err);
// //       setSnackbar({
// //         open: true,
// //         message: "Something went wrong!",
// //         severity: "error"
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };


// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
// //     const { name, type, value } = e.target;
// //     setFormData(prev => ({
// //       ...prev,
// //       [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
// //     }));
// //   };


// //   return (
// //     <div className="min-h-screen bg-gray-50 p-4">
// //       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
// //         <div className="flex items-center gap-3 mb-6">
// //           <ChevronLeft className="h-6 w-6 cursor-pointer" onClick={() => router.back()} />
// //           <h1 className="text-2xl font-bold">
// //             {isEditMode ? "Edit Guest" : "Add New Guest"}
// //           </h1>
// //         </div>

// //         <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

// //           {/* Same fields maintained */}
// //           {/** You already have all labels and input boxes, no UI change */}
// //           {/* I am keeping your exact form fields, only updated their values */}
          
// //           <div>
// //             <label>Family Head Name</label>
// //             <input name="familyHeadName" value={formData.familyHeadName} onChange={handleChange}
// //               className="w-full border rounded-md p-2" required />
// //           </div>
// //           <div>
// //             <label>First Name</label>
// //             <input name="firstName" value={formData.firstName} onChange={handleChange}
// //               className="w-full border rounded-md p-2" required />
// //           </div>
// //           <div>
// //             <label>Last Name</label>
// //             <input name="lastName" value={formData.lastName} onChange={handleChange}
// //               className="w-full border rounded-md p-2" required />
// //           </div>
// //           <div>
// //             <label>Gender</label>
// //             <select name="gender" value={formData.gender} onChange={handleChange}
// //               className="w-full border rounded-md p-2" required >
// //               <option value="">Select</option>
// //               <option>Male</option><option>Female</option><option>Other</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label>Side</label>
// //             <select name="side" value={formData.side} onChange={handleChange}
// //               className="w-full border rounded-md p-2" required >
// //               <option value="">Select</option>
// //               <option>Bride</option><option>Groom</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label>Phone Number</label>
// //             <input name="phoneNumber" value={formData.phoneNumber}
// //               onChange={handleChange} className="w-full border rounded-md p-2" required />
// //           </div>
// //           <div>
// //             <label>Whatsapp Number</label>
// //             <input name="whatsappNumber" value={formData.whatsappNumber}
// //               onChange={handleChange} className="w-full border rounded-md p-2" required />
// //           </div>
// //           <div className="flex gap-2 items-center">
// //             <input type="checkbox" name="isFamilyHead" checked={formData.isFamilyHead}
// //               onChange={handleChange} />
// //             <label>Is Family Head</label>
// //           </div>
// //           <div>
// //             <label>Number Of Kids</label>
// //             <input type="number" name="numberOfKids" value={formData.numberOfKids}
// //               onChange={handleChange} className="w-full border rounded-md p-2" />
// //           </div>
// //           <div>
// //             <label>RSVP</label>
// //             <select name="rsvpStatus" value={formData.rsvpStatus}
// //               onChange={handleChange} className="w-full border rounded-md p-2">
// //               <option>Pending</option><option>Confirmed</option><option>Declined</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label>Guest Category</label>
// //             <select name="guestCategory" value={formData.guestCategory}
// //               onChange={handleChange} className="w-full border rounded-md p-2" required >
// //               <option value="">Select</option>
// //               <option>Family</option><option>Friends</option>
// //               <option>Colleagues</option><option>Relatives</option>
// //             </select>
// //           </div>
// //           <div>
// //             <label>Accommodation Status</label>
// //             <select name="accommodationStatus" value={formData.accommodationStatus}
// //               onChange={handleChange} className="w-full border rounded-md p-2">
// //               <option>NotRequired</option><option>Pending</option><option>Required</option>
// //             </select>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="col-span-2 bg-blue-600 text-white p-3 rounded-md"
// //           >
// //             {loading ? "Saving..." : isEditMode ? "Update Guest" : "Add Guest"}
// //           </button>
// //         </form>

// //         <CustomSnackbar
// //           open={snackbar.open}
// //           message={snackbar.message}
// //           severity={snackbar.severity}
// //           onClose={() => setSnackbar({ ...snackbar, open: false })}
// //         />
// //       </div>
// //     </div>
// //   );
// // };

// // export default CreateSingleGuest;
// "use client";

// import React, { useState, useEffect } from 'react';
// import { useSelector } from 'react-redux';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { ChevronLeft } from 'lucide-react';
// import { RootState } from '../../../lib/store';
// import { useSession } from 'next-auth/react';
// import CustomSnackbar from '../../../components/CustomSnackbar';

// interface GuestData {
//   familyHeadName: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   side: string;
//   phoneNumber: string;
//   whatsappNumber: string;
//   isFamilyHead: boolean;
//   numberOfKids: number;
//   rsvpStatus: string;
//   guestCategory: string;
//   accommodationStatus: string;
// }

// const CreateSingleGuest: React.FC = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const guestId = searchParams?.get("id");  // <-- Works Now!

//   const isEditMode = Boolean(guestId);

//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
//   const { data: session } = useSession();

//   const [fetchLoading, setFetchLoading] = useState(false);
//   const [loading, setLoading] = useState<boolean>(false);

//   const [formData, setFormData] = useState<GuestData>({
//     familyHeadName: '',
//     firstName: '',
//     lastName: '',
//     gender: '',
//     side: '',
//     phoneNumber: '',
//     whatsappNumber: '',
//     isFamilyHead: false,
//     numberOfKids: 0,
//     rsvpStatus: 'Pending',
//     guestCategory: '',
//     accommodationStatus: 'Pending',
//   });

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error"
//   });

//   // Fetch Data on Edit Mode
//   useEffect(() => {
//     if (!isEditMode || !guestId || !session?.accessToken) return;

//     const fetchGuest = async () => {
//       setFetchLoading(true);
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/${guestId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );

//         if (!res.ok) throw new Error("Failed to fetch guest data");

//         const data = await res.json();

//         setFormData({
//           familyHeadName: data.family_head_name,
//           firstName: data.first_name,
//           lastName: data.last_name,
//           gender: data.gender,
//           side: data.side,
//           phoneNumber: data.phoneNo,
//           whatsappNumber: data.whatsappNo,
//           isFamilyHead: data.is_family_head,
//           numberOfKids: data.number_of_kids,
//           rsvpStatus: data.rsvpStatus,
//           guestCategory: data.guest_category,
//           accommodationStatus: data.accomodation_status,
//         });

//       } catch (err) {
//         console.error(err);
//         setSnackbar({ open: true, message: "Failed to load guest data", severity: "error" });
//       } finally {
//         setFetchLoading(false);
//       }
//     };

//     fetchGuest();
//   }, [guestId, isEditMode, session]);

//   // Submit Handler
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!session?.accessToken) {
//       setSnackbar({ open: true, message: "Authentication error", severity: "error" });
//       return;
//     }

//     if (!isEditMode && !selectedEvent?.id) {
//       setSnackbar({
//         open: true,
//         message: "Please select an event first",
//         severity: "error",
//       });
//       return;
//     }

//     setLoading(true);

//     const payload: any = {
//       family_head_name: formData.familyHeadName,
//       first_name: formData.firstName,
//       last_name: formData.lastName,
//       gender: formData.gender,
//       side: formData.side,
//       phoneNo: formData.phoneNumber,
//       whatsappNo: formData.whatsappNumber,
//       is_family_head: formData.isFamilyHead,
//       guest_category: formData.guestCategory,
//       number_of_kids: Number(formData.numberOfKids),
//       rsvpStatus: formData.rsvpStatus,
//       accomodation_status: formData.accommodationStatus,
//     };

//     if (!isEditMode) {
//       payload.events = [{ id: selectedEvent?.id }];
//     }

//     try {
//       const url = isEditMode
//         ? `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`
//         : `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`;

//       const method = isEditMode ? "PUT" : "POST";

//       const res = await fetch(url, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("API error");

//       setSnackbar({
//         open: true,
//         message: isEditMode ? "Guest updated successfully!" : "Guest created successfully!",
//         severity: "success",
//       });

//       setTimeout(() => router.push("/guest"), 900);

//     } catch (err) {
//       console.error(err);
//       setSnackbar({ open: true, message: "Failed to save changes", severity: "error" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, type, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
//     }));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">

//         <div className="flex items-center gap-3 mb-6">
//           <ChevronLeft className="h-6 w-6 cursor-pointer hover:text-gray-700" onClick={() => router.back()} />
//           <h1 className="text-2xl font-semibold text-gray-800">
//             {isEditMode ? "Edit Guest" : "Add New Guest"}
//           </h1>
//         </div>

//         {fetchLoading ? (
//           <p className="text-gray-500 text-center py-4">Loading guest details...</p>
//         ) : (
//           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

//             {/* Form Inputs */}
//             {[
//               ["Family Head Name", "familyHeadName"],
//               ["First Name", "firstName"],
//               ["Last Name", "lastName"],
//               ["Phone Number", "phoneNumber"],
//               ["Whatsapp Number", "whatsappNumber"],
//             ].map(([label, name]) => (
//               <div key={name}>
//                 <label className="block text-sm font-medium mb-1">{label}</label>
//                 <input
//                   type="text"
//                   name={name}
//                   value={(formData as any)[name]}
//                   onChange={handleChange}
//                   className="w-full border rounded-md p-2"
//                   required
//                 />
//               </div>
//             ))}

//             {/* Gender */}
//             <div>
//               <label>Gender</label>
//               <select name="gender" value={formData.gender} onChange={handleChange} required className="w-full border p-2 rounded-md">
//                 <option value="">Select</option>
//                 <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
//               </select>
//             </div>

//             {/* Side */}
//             <div>
//               <label>Side</label>
//               <select name="side" value={formData.side} onChange={handleChange} required className="w-full border p-2 rounded-md">
//                 <option value="">Select</option>
//                 <option value="Bride">Bride</option><option value="Groom">Groom</option>
//               </select>
//             </div>

//             {/* Kids */}
//             <div>
//               <label>Number Of Kids</label>
//               <input type="number" name="numberOfKids" value={formData.numberOfKids} onChange={handleChange} className="w-full border p-2 rounded-md" />
//             </div>

//             {/* RSVP */}
//             <div>
//               <label>RSVP</label>
//               <select name="rsvpStatus" value={formData.rsvpStatus} onChange={handleChange} className="w-full border p-2 rounded-md">
//                 <option value="Pending">Pending</option>
//                 <option value="Confirmed">Confirmed</option>
//                 <option value="Declined">Declined</option>
//               </select>
//             </div>

//             {/* Category */}
//             <div>
//               <label>Guest Category</label>
//               <select name="guestCategory" value={formData.guestCategory} onChange={handleChange} required className="w-full border p-2 rounded-md">
//                 <option value="">Select</option>
//                 <option value="Family">Family</option>
//                 <option value="Friends">Friends</option>
//                 <option value="Colleagues">Colleagues</option>
//                 <option value="Relatives">Relatives</option>
//               </select>
//             </div>

//             {/* Accommodation */}
//             <div>
//               <label>Accommodation Status</label>
//               <select name="accommodationStatus" value={formData.accommodationStatus} onChange={handleChange} className="w-full border p-2 rounded-md">
//                 <option value="Pending">Pending</option>
//                 <option value="Required">Required</option>
//                 <option value="NotRequired">NotRequired</option>
//               </select>
//             </div>

//             {/* Family Head Checkbox */}
//             <div className="flex gap-2 items-center">
//               <input type="checkbox" name="isFamilyHead" checked={formData.isFamilyHead} onChange={handleChange} />
//               <label className="text-sm">Is Group Head</label>
//             </div>

//             {/* Submit Button */}
//             <div className="col-span-2">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 disabled:opacity-50"
//               >
//                 {loading ? "Saving..." : isEditMode ? "Update Guest" : "Add Guest"}
//               </button>
//             </div>

//           </form>
//         )}

//         <CustomSnackbar
//           open={snackbar.open}
//           message={snackbar.message}
//           severity={snackbar.severity}
//           onClose={() => setSnackbar({ ...snackbar, open: false })}
//         />
//       </div>
//     </div>
//   );
// };

// export default CreateSingleGuest;
"use client";

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { RootState } from '../../../lib/store';
import { useSession } from 'next-auth/react';
import CustomSnackbar from '../../../components/CustomSnackbar';

interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  whatsappNumber: string;
  isFamilyHead: boolean;
  numberOfKids: number;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}

const CreateSingleGuest: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const guestId = searchParams?.get("id");
  const isViewMode = searchParams?.get("view") === "true"; // New: Check for view mode

  const isEditMode = Boolean(guestId) && !isViewMode; // Modify: Edit mode if ID exists and not in view mode

  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const { data: session } = useSession();

  const [fetchLoading, setFetchLoading] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [formData, setFormData] = useState<GuestData>({
    familyHeadName: '',
    firstName: '',
    lastName: '',
    gender: '',
    side: '',
    phoneNumber: '',
    whatsappNumber: '',
    isFamilyHead: false,
    numberOfKids: 0,
    rsvpStatus: 'Pending',
    guestCategory: '',
    accommodationStatus: 'Pending',
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error"
  });

  // Fetch Data on Edit Mode or View Mode
  useEffect(() => {
    if ((!isEditMode && !isViewMode) || !guestId || !session?.accessToken) return;

    const fetchGuest = async () => {
      setFetchLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/${guestId}`,
          { headers: { Authorization: `Bearer ${session.accessToken}` } }
        );

        if (!res.ok) throw new Error("Failed to fetch guest data");

        const data = await res.json();

        setFormData({
          familyHeadName: data.family_head_name,
          firstName: data.first_name,
          lastName: data.last_name,
          gender: data.gender,
          side: data.side,
          phoneNumber: data.phoneNo,
          whatsappNumber: data.whatsappNo,
          isFamilyHead: data.is_family_head,
          numberOfKids: data.number_of_kids,
          rsvpStatus: data.rsvpStatus,
          guestCategory: data.guest_category,
          accommodationStatus: data.accomodation_status,
        });

      } catch (err) {
        console.error(err);
        setSnackbar({ open: true, message: "Failed to load guest data", severity: "error" });
      } finally {
        setFetchLoading(false);
      }
    };

    fetchGuest();
  }, [guestId, isEditMode, isViewMode, session]); // Added isViewMode to dependencies

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isViewMode) return; // Prevent submission in view mode

    if (!session?.accessToken) {
      setSnackbar({ open: true, message: "Authentication error", severity: "error" });
      return;
    }

    if (!isEditMode && !selectedEvent?.id) {
      setSnackbar({
        open: true,
        message: "Please select an event first",
        severity: "error",
      });
      return;
    }

    setLoading(true);

    const payload: any = {
      family_head_name: formData.familyHeadName,
      first_name: formData.firstName,
      last_name: formData.lastName,
      gender: formData.gender,
      side: formData.side,
      phoneNo: formData.phoneNumber,
      whatsappNo: formData.whatsappNumber,
      is_family_head: formData.isFamilyHead,
      guest_category: formData.guestCategory,
      number_of_kids: Number(formData.numberOfKids),
      rsvpStatus: formData.rsvpStatus,
      accomodation_status: formData.accommodationStatus,
    };

    if (!isEditMode) {
      payload.events = [{ id: selectedEvent?.id }];
    }

    try {
      const url = isEditMode
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`;

      const method = isEditMode ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("API error");

      setSnackbar({
        open: true,
        message: isEditMode ? "Guest updated successfully!" : "Guest created successfully!",
        severity: "success",
      });

      setTimeout(() => router.push("/guest"), 900);

    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to save changes", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (isViewMode) return; // Prevent changes in view mode

    const { name, type, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">

        <div className="flex items-center gap-3 mb-6">
          <ChevronLeft className="h-6 w-6 cursor-pointer hover:text-gray-700" onClick={() => router.back()} />
          <h1 className="text-2xl font-semibold text-gray-800">
            {isViewMode ? "Guest Details" : (isEditMode ? "Edit Guest" : "Add New Guest")}
          </h1>
        </div>

        {fetchLoading ? (
          <p className="text-gray-500 text-center py-4">Loading guest details...</p>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Form Inputs */}
            {[
              ["Family Head Name", "familyHeadName"],
              ["First Name", "firstName"],
              ["Last Name", "lastName"],
              ["Phone Number", "phoneNumber"],
              ["Whatsapp Number", "whatsappNumber"],
            ].map(([label, name]) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-1">{label}</label>
                <input
                  type="text"
                  name={name}
                  value={(formData as any)[name]}
                  onChange={handleChange}
                  className="w-full border rounded-md p-2"
                  required
                  readOnly={isViewMode} // Make input read-only in view mode
                />
              </div>
            ))}

            {/* Gender */}
            <div>
              <label>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
                <option value="">Select</option>
                <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
              </select>
            </div>

            {/* Side */}
            <div>
              <label>Side</label>
              <select name="side" value={formData.side} onChange={handleChange} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
                <option value="">Select</option>
                <option value="Bride">Bride</option><option value="Groom">Groom</option>
              </select>
            </div>

            {/* Kids */}
            <div>
              <label>Number Of Kids</label>
              <input type="number" name="numberOfKids" value={formData.numberOfKids} onChange={handleChange} className="w-full border p-2 rounded-md" readOnly={isViewMode} />
            </div>

            {/* RSVP */}
            <div>
              <label>RSVP</label>
              <select name="rsvpStatus" value={formData.rsvpStatus} onChange={handleChange} className="w-full border p-2 rounded-md" disabled={isViewMode}>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Declined">Declined</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label>Guest Category</label>
              <select name="guestCategory" value={formData.guestCategory} onChange={handleChange} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
                <option value="">Select</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
                <option value="Colleagues">Colleagues</option>
                <option value="Relatives">Relatives</option>
              </select>
            </div>

            {/* Accommodation */}
            <div>
              <label>Accommodation Status</label>
              <select name="accommodationStatus" value={formData.accommodationStatus} onChange={handleChange} className="w-full border p-2 rounded-md" disabled={isViewMode}>
                <option value="Pending">Pending</option>
                <option value="Required">Required</option>
                <option value="NotRequired">NotRequired</option>
              </select>
            </div>

            {/* Family Head Checkbox */}
            <div className="flex gap-2 items-center">
              <input type="checkbox" name="isFamilyHead" checked={formData.isFamilyHead} onChange={handleChange} disabled={isViewMode} />
              <label className="text-sm">Is Group Head</label>
            </div>

            {/* Submit Button - Only show if not in view mode */}
            {!isViewMode && (
              <div className="col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 disabled:opacity-50"
                >
                  {loading ? "Saving..." : isEditMode ? "Update Guest" : "Add Guest"}
                </button>
              </div>
            )}

          </form>
        )}

        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        />
      </div>
    </div>
  );
};

export default CreateSingleGuest;