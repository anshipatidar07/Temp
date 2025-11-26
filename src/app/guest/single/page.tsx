"use client";
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/store'; 
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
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
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  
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
    accommodationStatus: 'NotRequired',
  });

  const [loading, setLoading] = useState<boolean>(false);
  const { data: session } = useSession();

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEvent || !selectedEvent.id) {
      setSnackbar({
        open: true, 
        message: 'No event selected. Please select an event first.', 
        severity: 'error'
      });
      return;
    }
    
    if (!session || !session.accessToken) {
        setSnackbar({
            open: true, 
            message: 'You are not authenticated. Please log in again.', 
            severity: 'error'
        });
        return;
    }

    setLoading(true);

    try {
      const payload = {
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
        events: [{ id: selectedEvent.id }],
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create guest');
      }

      const result = await response.json();
      
      // 1. Show Success Message
      setSnackbar({
        open: true,
        message: result.message || 'Guest created successfully!',
        severity: 'success'
      });

      // 2. Reset form
      setFormData({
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
        accommodationStatus: 'NotRequired',
      });

      // ✅ 3. Navigate to /guest after 2 seconds
      setTimeout(() => {
        router.push('/guest');
      }, 2000);

    } catch (err: unknown) {
        // Optional: Log the real error to the console for your own debugging
        console.error("Error creating guest:", err);
        
        // ✅ User-friendly error message for the UI
        setSnackbar({
            open: true,
            message: "Sorry, something went wrong. Please try again.",
            severity: 'error'
        });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" onClick={() => router.back()} />
          <h1 className="text-2xl font-bold text-gray-900">Add New Guest</h1>
        </div>

        {selectedEvent ? (
          <p className="mb-4 text-gray-700">Adding guest for event: <span className="font-semibold">{selectedEvent.name}</span></p>
        ) : (
          <p className="mb-4 text-red-600">Please select an event to add guests.</p>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="familyHeadName" className="block text-sm font-medium text-gray-700">Family Head Name</label>
            <input type="text" name="familyHeadName" id="familyHeadName" value={formData.familyHeadName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" name="firstName" id="firstName" value={formData.firstName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" name="lastName" id="lastName" value={formData.lastName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
            <select name="gender" id="gender" value={formData.gender} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="side" className="block text-sm font-medium text-gray-700">Side</label>
            <select name="side" id="side" value={formData.side} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              <option value="">Select Side</option>
              <option value="Bride">Bride</option>
              <option value="Groom">Groom</option>
            </select>
          </div>
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="text" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
            <input type="text" name="whatsappNumber" id="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="flex items-center">
            <input type="checkbox" name="isFamilyHead" id="isFamilyHead" checked={formData.isFamilyHead} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
            <label htmlFor="isFamilyHead" className="ml-2 block text-sm font-medium text-gray-700">Is Family Head</label>
          </div>
          <div>
            <label htmlFor="numberOfKids" className="block text-sm font-medium text-gray-700">Number of Kids</label>
            <input type="number" name="numberOfKids" id="numberOfKids" value={formData.numberOfKids} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="rsvpStatus" className="block text-sm font-medium text-gray-700">RSVP Status</label>
            <select name="rsvpStatus" id="rsvpStatus" value={formData.rsvpStatus} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Declined">Declined</option>
            </select>
          </div>
          <div>
            <label htmlFor="guestCategory" className="block text-sm font-medium text-gray-700">Guest Category</label>
            <select name="guestCategory" id="guestCategory" value={formData.guestCategory} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              <option value="">Select Category</option>
              <option value="Family">Family</option>
              <option value="Friends">Friends</option>
              <option value="Colleagues">Colleagues</option>
              <option value="Relatives">Relatives</option>
            </select>
          </div>
          <div>
            <label htmlFor="accommodationStatus" className="block text-sm font-medium text-gray-700">Accommodation Status</label>
            <select name="accommodationStatus" id="accommodationStatus" value={formData.accommodationStatus} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
              <option value="NotRequired">NotRequired</option>
              <option value="Required">Required</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="col-span-1 md:col-span-2">
            <button type="submit" disabled={loading || !selectedEvent} className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Adding Guest...' : 'Add Guest'}
            </button>
          </div>
        </form>

        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        />

      </div>
    </div>
  );
};

export default CreateSingleGuest;