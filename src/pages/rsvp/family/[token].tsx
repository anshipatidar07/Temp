// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";
// import '../../../app/globals.css';

// type FamilyMember = {
//   id: string;a
//   first_name: string;
//   last_name: string;
//   gender: string;
//   rsvpStatus: "Pending" | "Confirmed" | "Declined";
// };

// type FamilyHead = {
//   first_name: string;
//   last_name: string;
//   family_head_name: string;
// };

// const FamilyRSVPPage: React.FC = () => {
//   const router = useRouter();
//   const { token } = router.query;

//   const [familyHead, setFamilyHead] = useState<FamilyHead | null>(null);
//   const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
//   const [memberStatuses, setMemberStatuses] = useState<Record<string, "Pending" | "Confirmed" | "Declined">>({});
//   const [loading, setLoading] = useState(true);
//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!token) return;

//     const fetchFamily = async () => {
//       try {
//         const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/family/${token}`);
//         if (!res.ok) throw new Error("Invalid token or family not found");

//         const data = await res.json();
//         setFamilyHead(data.familyHead);
//         setFamilyMembers(data.familyMembers);
        
//         // Initialize member statuses
//         const initialStatuses: Record<string, "Pending" | "Confirmed" | "Declined"> = {};
//         data.familyMembers.forEach((member: FamilyMember) => {
//           initialStatuses[member.id] = member.rsvpStatus;
//         });
//         setMemberStatuses(initialStatuses);
//       } catch (err: any) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFamily();
//   }, [token]);

//   const handleMemberStatusChange = (memberId: string, status: "Pending" | "Confirmed" | "Declined") => {
//     setMemberStatuses(prev => ({
//       ...prev,
//       [memberId]: status
//     }));
//   };

//   const handleSubmit = async () => {
//     try {
//       const memberStatusesArray = Object.entries(memberStatuses).map(([id, status]) => ({
//         id,
//         status
//       }));

//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/family/${token}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ memberStatuses: memberStatusesArray }),
//       });
      
//       if (!res.ok) throw new Error("Failed to update family RSVP");

//       setSubmitted(true);
//     } catch (err: any) {
//       alert(err.message);
//     }
//   };

//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
//         <p className="text-lg font-semibold text-gray-700">Loading...</p>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
//         <p className="text-lg font-semibold text-red-600">{error}</p>
//       </div>
//     );

//   if (submitted)
//     return (
//       <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200 text-center p-6">
//         <h1 className="text-4xl font-bold text-pink-700 mb-4">Thank You!</h1>
//         <p className="text-lg text-gray-700">
//           Your family's RSVP has been recorded. We look forward to seeing you at the event!
//         </p>
//       </div>
//     );

//   return (
//     <div className="flex flex-col justify-center items-center min-h-screen bg-white p-4">
//       <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl">
//         <h1 className="text-3xl font-bold text-pink-600 mb-4 text-center">
//           Hello {familyHead?.first_name}!
//         </h1>
//         <p className="text-gray-600 mb-6 text-center">
//           Please let us know the RSVP status for each family member.
//         </p>

//         <div className="space-y-4 mb-6">
//           {familyMembers.map((member) => (
//             <div key={member.id} className="bg-gray-50 rounded-lg p-4">
//               <h3 className="font-semibold text-gray-800 mb-3">
//                 {member.first_name} {member.last_name}
//               </h3>
//               <div className="flex space-x-4">
//                 <button
//                   className={`px-4 py-2 rounded-lg font-medium transition-colors ${
//                     memberStatuses[member.id] === "Confirmed" 
//                       ? "bg-green-500 text-white" 
//                       : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                   }`}
//                   onClick={() => handleMemberStatusChange(member.id, "Confirmed")}
//                 >
//                   Accept
//                 </button>
//                 <button
//                   className={`px-4 py-2 rounded-lg font-medium transition-colors ${
//                     memberStatuses[member.id] === "Declined" 
//                       ? "bg-red-500 text-white" 
//                       : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                   }`}
//                   onClick={() => handleMemberStatusChange(member.id, "Declined")}
//                 >
//                   Decline
//                 </button>
//                 <button
//                   className={`px-4 py-2 rounded-lg font-medium transition-colors ${
//                     memberStatuses[member.id] === "Pending" 
//                       ? "bg-yellow-500 text-white" 
//                       : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                   }`}
//                   onClick={() => handleMemberStatusChange(member.id, "Pending")}
//                 >
//                   Pending
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="w-full py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors"
//         >
//           Submit Family RSVP
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FamilyRSVPPage;

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import '../../../app/globals.css';

type FamilyMember = {
  id: string;
  first_name: string;
  last_name: string;
  gender: string;
  rsvpStatus: "Pending" | "Confirmed" | "Declined";
};

type FamilyHead = {
  first_name: string;
  last_name: string;
  family_head_name: string;
};

const FamilyRSVPPage: React.FC = () => {
  const router = useRouter();
  const { token } = router.query;

  const [familyHead, setFamilyHead] = useState<FamilyHead | null>(null);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [memberStatuses, setMemberStatuses] = useState<Record<string, "Pending" | "Confirmed" | "Declined">>({});
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    const fetchFamily = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/family/${token}`);
        if (!res.ok) throw new Error("Invalid token or family not found");

        const data = await res.json();
        setFamilyHead(data.familyHead);
        setFamilyMembers(data.familyMembers);
        
        // Initialize member statuses
        const initialStatuses: Record<string, "Pending" | "Confirmed" | "Declined"> = {};
        data.familyMembers.forEach((member: FamilyMember) => {
          initialStatuses[member.id] = member.rsvpStatus;
        });
        setMemberStatuses(initialStatuses);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFamily();
  }, [token]);

  const handleMemberStatusChange = (memberId: string, status: "Pending" | "Confirmed" | "Declined") => {
    setMemberStatuses(prev => ({
      ...prev,
      [memberId]: status
    }));
  };

  const handleSubmit = async () => {
    try {
      const memberStatusesArray = Object.entries(memberStatuses).map(([id, status]) => ({
        id,
        status
      }));

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/family/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberStatuses: memberStatusesArray }),
      });
      
      if (!res.ok) throw new Error("Failed to update family RSVP");

      setSubmitted(true);
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
        <p className="text-lg font-semibold text-gray-700">Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
        <p className="text-lg font-semibold text-red-600">{error}</p>
      </div>
    );

  if (submitted)
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200 text-center p-6">
        <h1 className="text-4xl font-bold text-pink-700 mb-4">Thank You!</h1>
        <p className="text-lg text-gray-700">
          Your family's RSVP has been recorded. We look forward to seeing you at the event!
        </p>
      </div>
    );

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-pink-600 mb-4 text-center">
          Hello {familyHead?.first_name}!
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Please let us know the RSVP status for each family member.
        </p>

        <div className="space-y-4 mb-6">
          {familyMembers.map((member) => (
            <div key={member.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800">
                  {member.first_name} {member.last_name}
                </h3>
                <div className="flex items-center space-x-2">
                  <label htmlFor={`status-${member.id}`} className="text-sm text-gray-600">
                    RSVP Status:
                  </label>
                  <select
                    id={`status-${member.id}`}
                    value={memberStatuses[member.id]}
                    onChange={(e) => handleMemberStatusChange(member.id, e.target.value as "Pending" | "Confirmed" | "Declined")}
                    className={`px-3 py-2 rounded-lg border-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                      memberStatuses[member.id] === "Confirmed" 
                        ? "border-green-500 bg-green-50 text-green-700" 
                        : memberStatuses[member.id] === "Declined"
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-yellow-500 bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Accept</option>
                    <option value="Declined">Decline</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors"
        >
          Submit Family RSVP
        </button>
      </div>
    </div>
  );
};

export default FamilyRSVPPage;