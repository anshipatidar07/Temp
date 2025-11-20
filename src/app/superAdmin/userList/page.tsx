// "use client"
// import React, { useState } from 'react';
// import {
//   Plus,
//   Search,
//   Filter,
//   MoreVertical,
//   Edit,
//   Trash2,
//   Mail,
//   User,
//   Shield,
//   CheckCircle,
//   XCircle
// } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// import EventlyNavbar from '../navbar/page';

// interface User {
//   id: string; // Updated to string for UUID
//   name: string;
//   email: string;
//   role: 'Admin' | 'User'; // Defaulted to 'Admin' for fetched data
//   status: 'Active' | 'Inactive'; // Defaulted to 'Active' for fetched data
// }

// const API_URL = 'http://localhost:5000/api/admin/all';

// const UsersPage = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [roleFilter, setRoleFilter] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [showFilters, setShowFilters] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null); // Updated type to string | null

//   // State for fetched data and loading indicator
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const router = useRouter(); // Initialize useRouter

//   // Function to map the API response object to the component's User interface
//   const mapAdminToUser = (admin: any): User => ({
//     id: admin.id,
//     name: admin.fullName || 'N/A',
//     email: admin.email || 'N/A',
//     // Defaulting role and status based on the API endpoint being '/admin/all'
//     role: 'Admin', 
//     status: 'Active',
//   });

//   // Fetch data on component mount
//   React.useEffect(() => { // Using React.useEffect as useEffect needs to be imported
//     const fetchUsers = async () => {
//       setLoading(true);
//       setError(null);
      
//       try {
//         const response = await fetch(API_URL);

//         if (!response.ok) {
//           throw new Error(`Failed to fetch users. HTTP status: ${response.status}`);
//         }

//         const data = await response.json();
        
//         if (data.admins && Array.isArray(data.admins)) {
//           const mappedUsers = data.admins.map(mapAdminToUser);
//           setUsers(mappedUsers);
//           console.log("Successfully fetched and mapped users from API:", mappedUsers);
//         } else {
//           throw new Error("API response is missing the 'admins' array.");
//         }

//       } catch (err: any) { // Catching error as 'any' to handle potential type issues
//         console.error("API Fetch Error:", err);
//         setError("Could not load users from API. Please ensure your backend is running.");
        
//         // Fallback to mock data if the API call fails
//         const MOCK_USERS: User[] = [
//           { id: '1', name: 'Sophia Carter', email: 'sophia.carter@email.com', role: 'Admin', status: 'Active' },
//           { id: '2', name: 'Liam Bennett', email: 'liam.bennett@email.com', role: 'User', status: 'Active' },
//           { id: '3', name: 'Olivia Hayes', email: 'olivia.hayes@email.com', role: 'User', status: 'Inactive' },
//           { id: '4', name: 'Noah Parker', email: 'noah.parker@email.com', role: 'User', status: 'Active' },
//           { id: '5', name: 'Ava Mitchell', email: 'ava.mitchell@email.com', role: 'Admin', status: 'Active' }, // Changed role for mock diversity
//         ];
//         setUsers(MOCK_USERS);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []); // Empty dependency array ensures it runs only once on mount

//   const getRoleStyles = (role: string) => {
//     return role === 'Admin' 
//       ? 'bg-purple-100 text-purple-800 border-purple-200' 
//       : 'bg-gray-100 text-gray-800 border-gray-200';
//   };

//   const getStatusStyles = (status: string) => {
//     return status === 'Active' 
//       ? 'bg-green-100 text-green-800 border-green-200' 
//       : 'bg-red-100 text-red-800 border-red-200';
//   };

//   const filteredUsers = users.filter(user => {
//     const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                           user.email.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesRole = !roleFilter || user.role === roleFilter;
//     const matchesStatus = !statusFilter || user.status === statusFilter;
    
//     return matchesSearch && matchesRole && matchesStatus;
//   });

//   const toggleDropdown = (userId: string) => { // Updated userId type to string
//     setActiveDropdown(activeDropdown === userId ? null : userId);
//   };

//   // Function to handle row click navigation
//   const handleRowClick = (userId: string) => {
//     router.push(`/superAdmin/userList/${userId}`);
//   };

//   // Mobile Card Component
//   const UserCard = ({ user }: { user: User }) => (
//     <div 
//       className="bg-white rounded-lg shadow-sm p-4 mb-4 border border-gray-200 cursor-pointer" // Add cursor-pointer
//       onClick={() => handleRowClick(user.id)} // Add onClick handler
//     >
//       <div className="flex justify-between items-start mb-3">
//         <div className="flex-1">
//           <div className="flex items-center mb-2">
//             <User className="w-4 h-4 mr-2 text-gray-500" />
//             <h3 className="font-medium text-gray-900">{user.name}</h3>
//           </div>
//           <div className="flex items-center mb-2">
//             <Mail className="w-4 h-4 mr-2 text-gray-500" />
//             <span className="text-sm text-gray-600">{user.email}</span>
//           </div>
//         </div>
//         <div className="relative">
//           <button
//             onClick={() => toggleDropdown(user.id)}
//             className="p-1 text-gray-400 hover:text-gray-600 rounded"
//           >
//             <MoreVertical className="w-4 h-4" />
//           </button>
//           {activeDropdown === user.id && (
//             <div className="absolute right-0 top-8 w-36 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
//               <button className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
//                 <Edit className="w-4 h-4 mr-2" />
//                 Edit
//               </button>
//               <button className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50">
//                 <Trash2 className="w-4 h-4 mr-2" />
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-2">
//           <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getRoleStyles(user.role)}`}>
//             {user.role}
//           </span>
//           <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(user.status)}`}>
//             {user.status}
//           </span>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div>
//   <EventlyNavbar />
    
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//           <h1 className="text-3xl font-bold text-gray-900">Users</h1>
         
//         </div>

//         {/* Search and Filters */}
//         <div className="mb-6 space-y-4">
//           {/* Search Bar */}
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search users..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
//             />
//           </div>

//           {/* Filters Toggle (Mobile) */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center text-gray-600 hover:text-gray-900 font-medium"
//             >
//               <Filter className="w-4 h-4 mr-2" />
//               Filters
//               <span className="ml-auto text-xs bg-gray-100 px-2 py-1 rounded">
//                 {[roleFilter, statusFilter].filter(Boolean).length}
//               </span>
//             </button>
//           </div>

//           {/* Filters */}
//           <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${!showFilters && 'hidden md:grid'}`}>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
//               <select
//                 value={roleFilter}
//                 onChange={(e) => setRoleFilter(e.target.value)}
//                 className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//               >
//                 <option value="">All Roles</option>
//                 <option value="Admin">Admin</option>
//                 <option value="User">User</option>
//               </select>
//             </div>

           
//           </div>
//         </div>

//         {/* Loading and Error States */}
//         {loading ? (
//           <div className="text-center py-8 text-gray-500">Loading users...</div>
//         ) : error ? (
//           <div className="text-center py-8 text-red-600">{error}</div>
//         ) : (
//           <>
//             {/* Mobile View - Cards */}
//             <div className="md:hidden">
//               {filteredUsers.length > 0 ? (
//                 filteredUsers.map((user) => (
//                   <UserCard key={user.id} user={user} />
//                 ))
//               ) : (
//                 <div className="text-center py-8">
//                   <p className="text-gray-500">No users found matching your criteria.</p>
//                 </div>
//               )}
//             </div>

//             {/* Desktop View - Table */}
//             <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Name
//                       </th>
//                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Email
//                       </th>
//                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Role
//                       </th>
//                       {/* <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Status
//                       </th> */}
                       
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {filteredUsers.map((user) => (
//                       <tr 
//                         key={user.id} 
//                         className="hover:bg-gray-50 transition-colors cursor-pointer" // Add cursor-pointer
//                         onClick={() => handleRowClick(user.id)} // Add onClick handler
//                       >
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
//                               <User className="w-4 h-4 text-gray-600" />
//                             </div>
//                             <span className="text-sm font-medium text-gray-900">{user.name}</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <Mail className="w-4 h-4 text-gray-400 mr-2" />
//                             <span className="text-sm text-gray-600">{user.email}</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getRoleStyles(user.role)}`}>
//                             <Shield className="w-3 h-3 mr-1" />
//                             {user.role}
//                           </span>
//                         </td>
                         
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
              
//               {filteredUsers.length === 0 && (
//                 <div className="p-8 text-center">
//                   <p className="text-gray-500">No users found matching your criteria.</p>
//                 </div>
//               )}
//             </div>
//           </>
//         )}

//         {/* Click outside to close dropdowns */}
//         {activeDropdown && (
//           <div 
//             className="fixed inset-0 z-5" 
//             onClick={() => setActiveDropdown(null)}
//           />
//         )}
//       </div>
//     </div>
//     </div>
//   );
// };

// export default UsersPage;

"use client"
import React, { useState } from 'react';
import {
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Mail,
  User,
  Shield,
  // Removed unused icons: Plus, CheckCircle, XCircle
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import EventlyNavbar from '../navbar/page';

// Define the API response structure to replace 'any'
interface AdminApiResponse {
  id: string;
  fullName: string | null;
  email: string | null;
  // Add other properties if necessary, but these are sufficient for mapping
}

// Component's User interface
interface User {
  id: string; // Updated to string for UUID
  name: string;
  email: string;
  role: 'Admin' | 'User'; // Defaulted to 'Admin' for fetched data
  status: 'Active' | 'Inactive'; // Defaulted to 'Active' for fetched data
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/admin/all`;

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // Kept and will be used in the UI
  const [showFilters, setShowFilters] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // State for fetched data and loading indicator
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter(); // Initialize useRouter

  // Function to map the API response object to the component's User interface
  // Replaced 'any' with the specific 'AdminApiResponse' interface
  const mapAdminToUser = (admin: AdminApiResponse): User => ({
    id: admin.id,
    name: admin.fullName || 'N/A',
    email: admin.email || 'N/A',
    // Defaulting role and status based on the API endpoint being '/admin/all'
    // Note: The role is hardcoded to 'Admin' as the endpoint is for admins. 
    role: 'Admin',
    status: 'Active', // Hardcoded as per the existing logic for now
  });

  // Fetch data on component mount
  React.useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Failed to fetch users. HTTP status: ${response.status}`);
        }

        const data: { admins: AdminApiResponse[] } = await response.json(); // Explicitly typed data

        if (data.admins && Array.isArray(data.admins)) {
          const mappedUsers = data.admins.map(mapAdminToUser);
          setUsers(mappedUsers);
          console.log("Successfully fetched and mapped users from API:", mappedUsers);
        } else {
          throw new Error("API response is missing the 'admins' array.");
        }

      } catch (err) {
        // Replaced 'any' with 'unknown' for safer error handling and type checking
        const errorMessage = err instanceof Error 
          ? err.message 
          : "An unknown error occurred during API fetch.";
        
        console.error("API Fetch Error:", errorMessage);
        setError("Could not load users from API. Please ensure your backend is running. Displaying mock data.");

        // Fallback to mock data if the API call fails
        const MOCK_USERS: User[] = [
          { id: '1', name: 'Sophia Carter', email: 'sophia.carter@email.com', role: 'Admin', status: 'Active' },
          { id: '2', name: 'Liam Bennett', email: 'liam.bennett@email.com', role: 'User', status: 'Active' },
          { id: '3', name: 'Olivia Hayes', email: 'olivia.hayes@email.com', role: 'User', status: 'Inactive' },
          { id: '4', name: 'Noah Parker', email: 'noah.parker@email.com', role: 'User', status: 'Active' },
          { id: '5', name: 'Ava Mitchell', email: 'ava.mitchell@email.com', role: 'Admin', status: 'Inactive' }, // Changed role and status for mock diversity
        ];
        setUsers(MOCK_USERS);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Empty dependency array ensures it runs only once on mount

  const getRoleStyles = (role: string) => {
    return role === 'Admin'
      ? 'bg-purple-100 text-purple-800 border-purple-200'
      : 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusStyles = (status: string) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-800 border-green-200'
      : 'bg-red-100 text-red-800 border-red-200';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    const matchesStatus = !statusFilter || user.status === statusFilter; // statusFilter is now being used

    return matchesSearch && matchesRole && matchesStatus;
  });

  const toggleDropdown = (userId: string) => {
    setActiveDropdown(activeDropdown === userId ? null : userId);
  };

  // Function to handle row click navigation
  const handleRowClick = (userId: string) => {
    router.push(`/superAdmin/userList/${userId}`);
  };

  // Mobile Card Component
  const UserCard = ({ user }: { user: User }) => (
    <div
      className="bg-white rounded-lg shadow-sm p-4 mb-4 border border-gray-200 cursor-pointer"
      onClick={() => handleRowClick(user.id)}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <User className="w-4 h-4 mr-2 text-gray-500" />
            <h3 className="font-medium text-gray-900">{user.name}</h3>
          </div>
          <div className="flex items-center mb-2">
            <Mail className="w-4 h-4 mr-2 text-gray-500" />
            <span className="text-sm text-gray-600">{user.email}</span>
          </div>
        </div>
        <div className="relative">
          <button
            // Prevent event from propagating to the parent div's onClick (handleRowClick)
            onClick={(e) => { e.stopPropagation(); toggleDropdown(user.id); }} 
            className="p-1 text-gray-400 hover:text-gray-600 rounded"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {activeDropdown === user.id && (
            <div 
              className="absolute right-0 top-8 w-36 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10"
              onClick={(e) => e.stopPropagation()} // Prevent closing on internal clicks
            >
              <button className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </button>
              <button className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getRoleStyles(user.role)}`}>
            {user.role}
          </span>
          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(user.status)}`}>
            {user.status}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <EventlyNavbar />

      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-900">Users</h1>

          </div>

          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>

            {/* Filters Toggle (Mobile) */}
            <div className="md:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center text-gray-600 hover:text-gray-900 font-medium"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                <span className="ml-auto text-xs bg-gray-100 px-2 py-1 rounded">
                  {[roleFilter, statusFilter].filter(Boolean).length}
                </span>
              </button>
            </div>

            {/* Filters - Added Status Filter to utilize setStatusFilter */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${!showFilters && 'hidden md:grid'}`}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="User">User</option>
                </select>
              </div>
              
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

            </div>
          </div>

          {/* Loading and Error States */}
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading users...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-600">{error}</div>
          ) : (
            <>
              {/* Mobile View - Cards */}
              <div className="md:hidden">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No users found matching your criteria.</p>
                  </div>
                )}
              </div>

              {/* Desktop View - Table */}
              <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Status {/* Added Status back to the table header */}
                        </th>
                        {/* Action column header can be added here if actions were visible */}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredUsers.map((user) => (
                        <tr
                          key={user.id}
                          className="hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => handleRowClick(user.id)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                                <User className="w-4 h-4 text-gray-600" />
                              </div>
                              <span className="text-sm font-medium text-gray-900">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Mail className="w-4 h-4 text-gray-400 mr-2" />
                              <span className="text-sm text-gray-600">{user.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getRoleStyles(user.role)}`}>
                              <Shield className="w-3 h-3 mr-1" />
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyles(user.status)}`}>
                              {user.status}
                            </span>
                          </td>
                          {/* The action button column was removed, but it can be re-added here */}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredUsers.length === 0 && (
                  <div className="p-8 text-center">
                    <p className="text-gray-500">No users found matching your criteria.</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Click outside to close dropdowns */}
          {activeDropdown && (
            <div
              className="fixed inset-0 z-5"
              onClick={() => setActiveDropdown(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;