// // "use client";
// // import React, { useState, useEffect, useRef } from "react";
// // import { ChevronLeft, Search, ChevronDown, X, Plus, Users, Bed, UserPlus, CheckCircle } from "lucide-react";
// // import { withAuth } from '../../components/withAuth';
// // import { useSession } from 'next-auth/react';
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../lib/store';

// // // --- TYPE DEFINITIONS ---
// // type Guest = {
// //   id: string;
// //   name: string;
// //   role: string;
// //   avatar: string;
// //   rsvp: string;
// //   side: string;
// //   accommodationStatus?: string;
// //   isVerified?: boolean;
// //   idDocument?: File | null;
// // }; 

// // type Room = {
// //   id: string;
// //   roomNo: string;
// //   image: string;
// //   capacity: number;
// //   occupancy: number;
// //   available: boolean;
// //   type: string;
// //   specialRequirements: string;
// //   currentOccupants: Guest[];
// //   keysProvidedTo?: string; // This will now just be the name
// //   unlistedKeyHolder?: unlistedGuestInfo; // The full object for the unlisted guest
// //   isVerified?: boolean;
// // };

// // type unlistedGuestInfo = {
// //   name: string;
// //   contact: string;
// //   id: string;
// //   idVerified?: boolean;
// //   idDocument?: File | null; // For client-side state management
// //   idDocumentUrl?: string; // For the URL from the backend
// // };

// // // --- COMPONENT ---
// // const RoomAllocationPage = () => {
// //   const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

// //   // --- AUTH & GLOBAL STATE ---
// //   const { data: session } = useSession();
// //   const { selectedEvent } = useSelector((state: RootState) => state.event);
 
// //   // --- STATE MANAGEMENT ---
// //   const [isLoading, setIsLoading] = useState(true);
// //   const [rooms, setRooms] = useState<Room[]>([]);
// //   const [allEventGuests, setAllEventGuests] = useState<Guest[]>([]);
// //   const [unallocatedGuests, setUnallocatedGuests] = useState<Guest[]>([]);
// //   const [filteredGuests, setFilteredGuests] = useState<Guest[]>([]);
// //   const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
// //   const [guestsToAdd, setGuestsToAdd] = useState<Guest[]>([]);
// //   const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
// //   const [guestSearch, setGuestSearch] = useState("");
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [rsvpFilter, setRsvpFilter] = useState("RSVP");
// //   const [sideFilter, setSideFilter] = useState("Side");
// //   const [draggedGuest, setDraggedGuest] = useState<Guest | null>(null);
// //   const [dragOverRoom, setDragOverRoom] = useState<string | null>(null);
// //   const [resorts, setResorts] = useState<{ id: string; resort_name: string }[]>([]);
// //   const [selectedResortId, setSelectedResortId] = useState<string>("");
// //   const [page, setPage] = useState<number>(1);
// //   const [pageSize, setPageSize] = useState<number>(9);
// //   const [isMobile, setIsMobile] = useState(false);
// //   const [showMobileGuestModal, setShowMobileGuestModal] = useState(false);
// //   const [selectedGuestForMobile, setSelectedGuestForMobile] = useState<Guest | null>(null);
// //   const [showUnlistedGuestModal, setShowUnlistedGuestModal] = useState(false);
// //   const [unlistedGuestInfo, setUnlistedGuestInfo] = useState<unlistedGuestInfo>({
// //     name: '',
// //     contact: '',
// //     id: '',
// //     idVerified: false,
// //     idDocument: null,
// //   });
// //   const fileInputRef = useRef<HTMLInputElement>(null);
// //   const [verifyingGuest, setVerifyingGuest] = useState<Guest | null>(null);

// //   // --- EFFECTS ---

// //   // Mobile check effect (unchanged)
// //   useEffect(() => {
// //     const checkMobile = () => setIsMobile(window.innerWidth < 768);
// //     checkMobile();
// //     window.addEventListener('resize', checkMobile);
// //     return () => window.removeEventListener('resize', checkMobile);
// //   }, []);

// //   // Main data fetching effect with authentication
// //   useEffect(() => {
// //     const fetchInitialData = async () => {
// //       if (!selectedEvent?.id || !session?.accessToken) {
// //         setIsLoading(false);
// //         return;
// //       }
// //       setIsLoading(true);

// //       const authHeaders = {
// //         'Content-Type': 'application/json',
// //         'Authorization': `Bearer ${session.accessToken}`,
// //       };

// //       try {
// //         const [resortsRes, guestsRes] = await Promise.all([
// //           fetch(`${API_BASE}/api/resort/by-event/${selectedEvent.id}`, { headers: authHeaders }),
// //           fetch(`${API_BASE}/api/eventguest/by-event?eventId=${selectedEvent.id}`, { headers: authHeaders })
// //         ]);

// //         if (!resortsRes.ok) throw new Error('Failed to fetch resorts');
// //         if (!guestsRes.ok) throw new Error('Failed to fetch guests');

// //         const resortsData = await resortsRes.json();
// //         const guestsData = await guestsRes.json();
       
// //         const resortsResp = Array.isArray(resortsData) ? resortsData : [];
// //         setResorts(resortsResp.map((r: any) => ({ id: r.id, resort_name: r.resort_name })));

// //         if (resortsResp.length > 0) {
// //             const firstResort = resortsResp[0];
// //             setSelectedResortId(firstResort.id);
// //             // The rooms data is often nested in the by-event endpoint, use it if available.
// //             const initialRooms = firstResort.rooms ? mapBackendRooms(firstResort.rooms) : await loadRoomsForResort(firstResort.id, authHeaders) || [];
// //             setRooms(initialRooms);
// //         }

// //         const guests: any[] = guestsData.guests || [];
// //         const mappedGuests: Guest[] = guests.map((g: any) => ({
// //           id: g.id,
// //           name: `${g.first_name} ${g.last_name}`.trim(),
// //           role: g.guest_category || "Guest",
// //           avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
// //           rsvp: g.rsvpStatus || "Pending",
// //           side: g.side || "",
// //           accommodationStatus: g.accomodation_status || g.accommodation_status,
// //           isVerified: Boolean(g.isVerified),
// //         }));
// //         setAllEventGuests(mappedGuests);

// //       } catch (e) {
// //         console.error("Failed to fetch initial data:", e);
// //         setResorts([]);
// //         setRooms([]);
// //         setAllEventGuests([]);
// //       } finally {
// //         setIsLoading(false);
// //       }
// //     };

// //     fetchInitialData();
// //   }, [selectedEvent, session]);

// //   // Effect to recalculate unallocated guests when rooms or the total guest list changes
// //   useEffect(() => {
// //     const occupantIds = new Set<string>();
// //     rooms.forEach(r => r.currentOccupants.forEach(o => occupantIds.add(o.id)));
   
// //     // Use accommodationStatus from the master list as the primary source of truth
// //     const unallocated = allEventGuests.filter(g => g.accommodationStatus !== 'Arranged' && !occupantIds.has(g.id));
// //     setUnallocatedGuests(unallocated);
// //   }, [rooms, allEventGuests]);


// //   // Effect for client-side filtering (unchanged logic)
// //   useEffect(() => {
// //     let filtered = unallocatedGuests.filter(g =>
// //       g.name.toLowerCase().includes(searchQuery.toLowerCase())
// //     );
// //     if (rsvpFilter !== "RSVP") {
// //       filtered = filtered.filter(g => g.rsvp === rsvpFilter);
// //     }
// //     if (sideFilter !== "Side") {
// //       filtered = filtered.filter(g => g.side === sideFilter);
// //     }
// //     setFilteredGuests(filtered);
// //   }, [searchQuery, rsvpFilter, sideFilter, unallocatedGuests]);

// //   // --- API HELPER FUNCTIONS (Now with Auth) ---
// //   const getAuthHeaders = (isFormData = false) => {
// //     if (!session?.accessToken) return null;
// //     const headers: HeadersInit = {
// //         'Authorization': `Bearer ${session.accessToken}`
// //     };
// //     if (!isFormData) {
// //         headers['Content-Type'] = 'application/json';
// //     }
// //     return headers;
// //   };

// //   async function loadRoomsForResort(resortId: string, headers?: HeadersInit) {
// //     const authHeaders = headers || getAuthHeaders();
// //     if (!authHeaders) return;
// //     try {
// //         const res = await fetch(`${API_BASE}/api/room/by-resort/${resortId}`, { headers: authHeaders });
// //         if(!res.ok) throw new Error("Failed to fetch rooms");
// //         const data = await res.json();
// //         const mappedRooms = mapBackendRooms(Array.isArray(data) ? data : []);
// //         setRooms(mappedRooms);
// //         return mappedRooms; // Return for initial load
// //     } catch (e) {
// //         console.error("Failed to load rooms for resort:", e);
// //         setRooms([]); // Clear rooms on error
// //         return [];
// //     }
// //   }

// //   async function allocateGuestToRoom(roomId: string, guestId: string) {
// //     const headers = getAuthHeaders();
// //     if (!headers) throw new Error("Not authenticated");
// //     await fetch(`${API_BASE}/api/room/allocate`, {
// //       method: "POST",
// //       headers,
// //       body: JSON.stringify({ roomId, guestId })
// //     });
// //   }

// //   async function removeGuestFromRoom(roomId: string, guestId: string) {
// //     const headers = getAuthHeaders();
// //     if (!headers) throw new Error("Not authenticated");
// //     await fetch(`${API_BASE}/api/room/remove`, {
// //       method: "POST",
// //       headers,
// //       body: JSON.stringify({ roomId, guestId })
// //     });
// //   }

// //   async function addGuestsToRoom(roomId: string, guestIds: string[]) {
// //     const headers = getAuthHeaders();
// //     if (!headers) throw new Error("Not authenticated");
// //     await fetch(`${API_BASE}/api/room/add-guests`, {
// //       method: "POST",
// //       headers,
// //       body: JSON.stringify({ roomId, guestIds })
// //     });
// //   }
 
// //   async function setKeysProvider(roomId: string, keysProvidedTo?: string, unlistedGuest?: any) {
// //     const headers = getAuthHeaders();
// //     if (!headers) throw new Error("Not authenticated");
// //     await fetch(`${API_BASE}/api/room/keys-provider`, {
// //       method: "POST",
// //       headers,
// //       body: JSON.stringify({ roomId, keysProvidedTo, unlistedGuest })
// //     });
// //   }

// //   // --- HANDLERS (Unchanged logic, but API calls are now authenticated) ---
// //   const handleRoomClick = (room: Room) => setSelectedRoom(room);

// //   const closeRoomModal = () => {
// //     setSelectedRoom(null);
// //     setGuestsToAdd([]);
// //     setIsGuestDropdownOpen(false);
// //     setGuestSearch("");
// //   };

// //   const handleMobileGuestClick = (guest: Guest) => {
// //     setSelectedGuestForMobile(guest);
// //     setShowMobileGuestModal(true);
// //   };

// //   const handleMobileRoomSelection = async (room: Room) => {
// //     if (!selectedGuestForMobile) return;
// //     const guest = selectedGuestForMobile;
// //     const rollback = optimisticAddGuests(room.id, [guest]);
// //     setShowMobileGuestModal(false);
// //     setSelectedGuestForMobile(null);
// //     try {
// //       await allocateGuestToRoom(room.id, guest.id);
// //     } catch (e) {
// //       console.error(e);
// //       rollback();
// //       alert("Failed to allocate guest. Reverting.");
// //     }
// //   };

// //   const handleDragStart = (e: React.DragEvent<HTMLDivElement>, guest: Guest) => {
// //     setDraggedGuest(guest);
// //     e.dataTransfer.setData("guestId", guest.id);
// //     e.dataTransfer.effectAllowed = "move";
   
// //     const dragImage = document.createElement('div');
// //     dragImage.innerHTML = `
// //       <div style="background: white; border: 2px solid #3b82f6; border-radius: 12px; padding: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 12px; min-width: 200px;">
// //         <img src="${guest.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
// //         <div>
// //           <div style="font-weight: 600; color: #1f2937; font-size: 14px;">${guest.name}</div>
// //           <div style="color: #6b7280; font-size: 12px;">${guest.side} • ${guest.rsvp}</div>
// //         </div>
// //       </div>
// //     `;
// //     dragImage.style.position = 'absolute';
// //     dragImage.style.top = '-1000px';
// //     document.body.appendChild(dragImage);
// //     e.dataTransfer.setDragImage(dragImage, 100, 40);
// //     setTimeout(() => document.body.removeChild(dragImage), 0);
// //   };

// //   const handleDragEnd = () => {
// //     setDraggedGuest(null);
// //     setDragOverRoom(null);
// //   };

// //   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();
 
// //   const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
// //     e.preventDefault();
// //     setDragOverRoom(roomId);
// //   };
 
// //   const handleDragLeave = () => setDragOverRoom(null);
 
// //   const handleDrop = async (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
// //     e.preventDefault();
// //     setDragOverRoom(null);
// //     const guestId = e.dataTransfer.getData("guestId");
// //     if (!guestId) return;
// //     const guest = unallocatedGuests.find(g => g.id === guestId);
// //     if (!guest) return;
// //     const rollback = optimisticAddGuests(roomId, [guest]);
// //     setDraggedGuest(null);
// //     try {
// //       await allocateGuestToRoom(roomId, guestId);
// //     } catch (e) {
// //       console.error(e);
// //       rollback();
// //       alert("Failed to allocate guest. Reverting.");
// //     }
// //   };
 
// //   const removeOccupant = async (index: number) => {
// //     if (!selectedRoom) return;
// //     const occupant = selectedRoom.currentOccupants[index];
// //     if (!occupant) return;
// //     const rollback = optimisticRemoveGuest(selectedRoom.id, occupant);
// //     try {
// //       await removeGuestFromRoom(selectedRoom.id, occupant.id);
// //     } catch (e) {
// //       console.error(e);
// //       rollback();
// //       alert("Failed to remove guest. Reverting.");
// //     }
// //   };

// //   const addSelectedGuestsToRoom = async () => {
// //     if (guestsToAdd.length === 0 || !selectedRoom) return;
// //     const chosenGuests = [...guestsToAdd];
// //     const rollback = optimisticAddGuests(selectedRoom.id, chosenGuests);
// //     setGuestsToAdd([]);
// //     setIsGuestDropdownOpen(false);
// //     setGuestSearch("");
// //     try {
// //       await addGuestsToRoom(selectedRoom.id, chosenGuests.map(g => g.id));
// //     } catch (e: any) {
// //       console.error(e);
// //       rollback();
// //       alert((await extractErrorMessage(e)) || "Failed to add guests. Reverting.");
// //     }
// //   };

// //   const handleSelectGuest = (guest: Guest) => {
// //     setGuestsToAdd([...guestsToAdd, guest]);
// //     setGuestSearch("");
// //   };

// //   const handleDeselectGuest = (guestToRemove: Guest) => {
// //     setGuestsToAdd(guestsToAdd.filter(guest => guest.name !== guestToRemove.name));
// //   };

// //   const handleKeyProviderChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
// //     const personName = e.target.value;
// //     if (!selectedRoom) return;
// //     if (personName === "Unlisted Guest") {
// //       setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
// //       setShowUnlistedGuestModal(true);
// //     } else {
// //       const rollback = optimisticSetKeysProvider(selectedRoom.id, personName);
// //       try {
// //         await setKeysProvider(selectedRoom.id, personName);
// //       } catch (e) {
// //         console.error(e);
// //         rollback();
// //         alert("Failed to set keys provider. Reverting.");
// //       }
// //     }
// //   };

// //   const handleSaveUnlistedGuest = async () => {
// //     if (!unlistedGuestInfo.name.trim() || !selectedRoom) return;

// //     // 1. Create a FormData object to hold all the data.
// //     const formData = new FormData();

// //     // 2. Append all the text fields and the required room ID.
// //     formData.append('roomId', selectedRoom.id);
// //     formData.append('name', unlistedGuestInfo.name);
// //     formData.append('contact', unlistedGuestInfo.contact);
// //     formData.append('externalId', unlistedGuestInfo.id);
// //     formData.append('idVerified', String(unlistedGuestInfo.idVerified));

// //     // 3. Check if a document file exists in the state and append it.
// //     if (unlistedGuestInfo.idDocument) {
// //       formData.append('idDocument', unlistedGuestInfo.idDocument);
// //     }
   
// //     // Optimistic UI update can remain the same
// //     const rollback = optimisticSetKeysProvider(selectedRoom.id, unlistedGuestInfo.name);

// //     try {
// //       // 4. Get authentication headers for FormData.
// //       const headers = getAuthHeaders(true); 
// //       if (!headers) throw new Error("Not authenticated");

// //       // 5. Send the request with the FormData object as the body.
// //       const response = await fetch(`${API_BASE}/api/room/keys-provider`, {
// //         method: "POST",
// //         headers,
// //         body: formData, 
// //       });

// //       if (!response.ok) {
// //         const errText = await response.text();
// //         throw new Error(`Failed to save unlisted guest: ${errText}`);
// //       }
      
// //       // After a successful save, reload the rooms for the current resort to get fresh data
// //       await loadRoomsForResort(selectedResortId);

// //     } catch (e) {
// //       console.error(e);
// //       rollback(); // Revert UI on failure
// //       alert("Failed to save unlisted guest. Reverting.");
// //       return;
// //     }
   
// //     // Reset state on success
// //     setShowUnlistedGuestModal(false);
// //     setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
// //   };
 
// //   const handleCancelUnlistedGuest = () => {
// //     setShowUnlistedGuestModal(false);
// //     setUnlistedGuestInfo({ name: '', contact: '', id: '', idVerified: false, idDocument: null });
// //   };
 
// //   const handleVerifyId = (occupant: Guest) => {
// //     setVerifyingGuest(occupant);
// //     if (fileInputRef.current) {
// //       try { (fileInputRef.current as any).capture = 'environment'; } catch {}
// //       fileInputRef.current.click();
// //     }
// //   };
 
// //   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = e.target.files?.[0];
// //     if (!file) {
// //       if (e.target) e.target.value = ''; // Clear input if user cancels
// //       return;
// //     }

// //     // Scenario 1: Unlisted Guest Modal is open.
// //     if (showUnlistedGuestModal) {
// //       setUnlistedGuestInfo(prev => ({
// //         ...prev,
// //         idDocument: file,
// //         idVerified: true, // Automatically mark as verified upon successful upload
// //       }));
// //       if (e.target) e.target.value = ''; // Reset file input
// //       return; // Stop execution here for unlisted guests
// //     }

// //     // Scenario 2: Verifying an existing, listed guest.
// //     if (verifyingGuest) {
// //         const formData = new FormData();
// //         formData.append('idDocument', file);

// //         const prevSelected = selectedRoom;
// //         const prevRooms = rooms;
// //         if (selectedRoom) {
// //             const updatedOccupants = selectedRoom.currentOccupants.map(occ =>
// //                 occ.id === verifyingGuest.id ? { ...occ, isVerified: true } : occ
// //             );
// //             const updatedRoom = { ...selectedRoom, currentOccupants: updatedOccupants };
// //             setSelectedRoom(updatedRoom);
// //             setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
// //         }

// //         const headers = getAuthHeaders(true);
// //         if (!headers) {
// //             alert('Authentication error.');
// //             setSelectedRoom(prevSelected);
// //             setRooms(prevRooms);
// //             return;
// //         }

// //         try {
// //             const response = await fetch(`${API_BASE}/api/eventguest/verify/${verifyingGuest.id}`, {
// //                 method: 'POST',
// //                 headers,
// //                 body: formData,
// //             });
// //             if (!response.ok) {
// //               throw new Error("Server failed to verify ID.");
// //             }
// //         } catch (err) {
// //             console.error(err);
// //             setSelectedRoom(prevSelected);
// //             setRooms(prevRooms);
// //             alert('Failed to verify ID. Reverting.');
// //         } finally {
// //             setVerifyingGuest(null);
// //             if (e.target) e.target.value = ''; // Reset file input
// //         }
// //     }
// //   };

// //   // --- UTILS & HELPERS (Logic updated for new state management) ---
// //   const availableGuestsForSelection = unallocatedGuests.filter(
// //     ug => !guestsToAdd.some(sg => sg.id === ug.id)
// //   );
// //   const filteredAvailableGuests = availableGuestsForSelection.filter(guest =>
// //     guest.name.toLowerCase().includes(guestSearch.toLowerCase())
// //   );

// //   function mapBackendRooms(backendRooms: any[]): Room[] {
// //     return backendRooms.map((r: any) => ({
// //       id: r.id,
// //       roomNo: r.roomNo,
// //       image: r.image,
// //       capacity: r.capacity,
// //       occupancy: r.occupancy,
// //       available: r.available,
// //       type: r.type,
// //       specialRequirements: r.specialRequirements,
// //       keysProvidedTo: r.keysProvidedTo ?? undefined,
// //       unlistedKeyHolder: r.unlistedKeyHolder ?? undefined, // ✅ MAP THE OBJECT
// //       isVerified: Boolean(r.isVerified),
// //       currentOccupants: (r.currentOccupants || []).map((g: any) => ({
// //         id: g.id,
// //         name: `${g.first_name} ${g.last_name}`.trim(),
// //         role: g.guest_category || "Guest",
// //         avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
// //         rsvp: g.rsvpStatus || "Pending",
// //         side: g.side || "",
// //         isVerified: Boolean(g.isVerified),
// //       })),
// //     }));
// //   }

// //   function optimisticAddGuests(roomId: string, guests: Guest[]) {
// //     const prevRooms = rooms;
// //     const prevSelected = selectedRoom;
// //     const prevAllEventGuests = allEventGuests;

// //     const updatedRooms = rooms.map(r => {
// //       if (r.id !== roomId) return r;
// //       const newOccupants = [...r.currentOccupants, ...guests];
// //       return {
// //         ...r,
// //         currentOccupants: newOccupants,
// //         occupancy: newOccupants.length,
// //         available: newOccupants.length < r.capacity,
// //       };
// //     });
// //     setRooms(updatedRooms);

// //     if (selectedRoom && selectedRoom.id === roomId) {
// //       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
// //       setSelectedRoom(sr);
// //     }
   
// //     const guestIdsToAdd = new Set(guests.map(g => g.id));
// //     setAllEventGuests(prev => prev.map(guest => 
// //       guestIdsToAdd.has(guest.id) 
// //         ? { ...guest, accommodationStatus: 'Arranged' } 
// //         : guest
// //     ));

// //     return () => {
// //       setRooms(prevRooms);
// //       setSelectedRoom(prevSelected);
// //       setAllEventGuests(prevAllEventGuests);
// //     };
// //   }

// //   function optimisticRemoveGuest(roomId: string, guest: Guest) {
// //     const prevRooms = rooms;
// //     const prevSelected = selectedRoom;
// //     const prevAllEventGuests = allEventGuests;

// //     const updatedRooms = rooms.map(r => {
// //       if (r.id !== roomId) return r;
// //       const newOccupants = r.currentOccupants.filter(o => o.id !== guest.id);
// //       return {
// //         ...r,
// //         currentOccupants: newOccupants,
// //         occupancy: newOccupants.length,
// //         available: true,
// //       };
// //     });
// //     setRooms(updatedRooms);
// //     if (selectedRoom && selectedRoom.id === roomId) {
// //       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
// //       setSelectedRoom(sr);
// //     }
   
// //     setAllEventGuests(prev => prev.map(g => 
// //       g.id === guest.id 
// //         ? { ...guest, accommodationStatus: 'Not Arranged' } 
// //         : g
// //     ));

// //     return () => {
// //       setRooms(prevRooms);
// //       setSelectedRoom(prevSelected);
// //       setAllEventGuests(prevAllEventGuests);
// //     };
// //   }

// //   function optimisticSetKeysProvider(roomId: string, keysProvidedTo: string) {
// //     const prevRooms = rooms;
// //     const prevSelected = selectedRoom;
// //     const updatedRooms = rooms.map(r => r.id === roomId ? { ...r, keysProvidedTo } : r);
// //     setRooms(updatedRooms);
// //     if (selectedRoom && selectedRoom.id === roomId) {
// //       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
// //       setSelectedRoom(sr);
// //     }
// //     return () => {
// //       setRooms(prevRooms);
// //       setSelectedRoom(prevSelected);
// //     };
// //   }

// //   async function extractErrorMessage(e: any): Promise<string | null> {
// //     try {
// //       if (e?.response) {
// //         const data = await e.response.json?.();
// //         return data?.details || data?.error || null;
// //       }
// //       return null;
// //     } catch {
// //       return null;
// //     }
// //   }

// //   // --- RENDER LOGIC ---
// //   if (isLoading) {
// //       return (
// //           <div className="flex justify-center items-center min-h-screen" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
// //               <p className="text-lg text-gray-600">Loading Allocations...</p>
// //           </div>
// //       );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
// //       <div className={`${isMobile ? 'p-4' : 'p-6'} flex ${isMobile ? 'flex-col' : 'flex-row'} h-screen`}>
// //         {/* Main Content */}
// //         <div className={`${isMobile ? 'flex-1' : 'flex-1 pr-6'} flex flex-col`}>
// //           {/* Header */}
// //           <div className="flex items-center mb-6">
// //             <button className="mr-3 p-2 hover:bg-gray-100 rounded-lg">
// //               <ChevronLeft className="w-5 h-5 text-gray-600" />
// //             </button>
// //             <h1 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold text-gray-900`}>
// //               Room Allocation
// //             </h1>
// //             <div className="ml-auto flex items-center gap-2">
// //             {resorts.length > 0 && (
// //               <select
// //                 value={selectedResortId}
// //                 onChange={async (e) => {
// //                   const newResortId = e.target.value;
// //                   setSelectedResortId(newResortId);
// //                   setPage(1);
// //                   await loadRoomsForResort(newResortId);
// //                 }}
// //                 className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 hover:shadow-md"
// //               >
// //                 {resorts.map(r => (
// //                   <option key={r.id} value={r.id}>
// //                     {r.resort_name}
// //                   </option>
// //                 ))}
// //               </select>
// //             )}

// //             </div>
// //           </div>

// //           <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-4`}>Rooms</h2>
// //           {/* Rooms Section */}
// //           <div className="flex-1 overflow-y-auto pr-2">
// //             <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'md:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
// //               {rooms.slice((page - 1) * pageSize, page * pageSize).map((room) => (
// //                 <div key={room.id} onClick={() => handleRoomClick(room)} onDragOver={handleDragOver} onDragEnter={(e) => handleDragEnter(e, room.id)} onDragLeave={handleDragLeave} onDrop={(e) => handleDrop(e, room.id)} className={`bg-white rounded-lg shadow-sm border-2 overflow-hidden transition-all duration-200 cursor-pointer ${dragOverRoom === room.id ? 'border-blue-500 bg-blue-50 shadow-lg transform scale-105' : draggedGuest ? 'border-dashed border-gray-300 hover:border-blue-400' : 'border-gray-200 hover:shadow-md'}`}>
// //                   {dragOverRoom === room.id && (
// //                     <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-lg flex items-center justify-center z-10">
// //                         <div className="bg-white rounded-full px-4 py-2 shadow-lg border-2 border-blue-500 flex items-center gap-2">
// //                             <UserPlus className="w-5 h-5 text-blue-600" />
// //                             <span className="text-sm font-semibold text-blue-800">Drop here to assign</span>
// //                         </div>
// //                     </div>
// //                   )}
// //                   <div className={`aspect-video bg-gray-100 relative ${isMobile ? 'aspect-[16/10]' : ''}`}>
// //                     <img src={room.image} alt={`Room ${room.id}`} className="w-full h-full object-cover" />
// //                     <div className="absolute top-3 right-3">
// //                       {!room.available ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full shadow-sm">FULL</span>) : room.currentOccupants.length > 0 ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-amber-500 text-white rounded-full shadow-sm">PARTIAL</span>) : (<span className="inline-flex px-2 py-1 text-xs font-bold bg-green-500 text-white rounded-full shadow-sm">EMPTY</span>)}
// //                     </div>
// //                   </div>
// //                   <div className={`${isMobile ? 'p-3' : 'p-4'}`}>
// //                     <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
// //                       <Bed className="w-4 h-4 text-gray-500" /> Room {room.roomNo}
// //                     </h3>
// //                     {room.isVerified && (<span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">Verified</span>)}
// //                     <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
// //                       <div className="flex items-center gap-1">
// //                         <Users className="w-4 h-4" /> <span>{room.occupancy}/{room.capacity}</span>
// //                       </div>
// //                       <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-full">{room.type}</span>
// //                     </div>
// //                     {room.currentOccupants.length > 0 ? (
// //                       <div className="flex items-center justify-between">
// //                         <div className="flex -space-x-2">
// //                           {room.currentOccupants.slice(0, 3).map((occupant, idx) => (<img key={idx} src={occupant.avatar} alt={occupant.name} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" title={occupant.name} />))}
// //                           {room.currentOccupants.length > 3 && (<div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600 shadow-sm">+{room.currentOccupants.length - 3}</div>)}
// //                         </div>
// //                         <span className="text-xs text-gray-500 font-medium">{room.currentOccupants.length} guest{room.currentOccupants.length !== 1 ? 's' : ''}</span>
// //                       </div>
// //                     ) : (
// //                       <div className="text-center py-3">
// //                         <Users className="w-8 h-8 text-gray-300 mx-auto mb-1" />
// //                         <p className="text-xs text-gray-400 font-medium">No guests assigned</p>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Unallocated Guests Sidebar */}
// //         <div className={`${isMobile ? 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-h-96' : 'w-80 bg-white border-l border-gray-200'} ${isMobile ? 'p-4' : 'p-6'} flex flex-col h-full`}>
// //           <div className="flex items-center justify-between mb-4">
// //             <h2 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold text-gray-900`}>Unallocated Guests ({unallocatedGuests.length})</h2>
// //           </div>
// //           <div className="space-y-3 mb-4">
// //             <div className="relative">
// //               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
// //               <input type="text" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-4 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`} />
// //             </div>
// //             <div className="flex space-x-2">
// //               <div className="relative flex-1">
// //                 <select value={rsvpFilter} onChange={(e) => setRsvpFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
// //                   <option>RSVP</option> <option>Confirmed</option> <option>Pending</option> <option>Declined</option>
// //                 </select>
// //                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
// //               </div>
// //               <div className="relative flex-1">
// //                 <select value={sideFilter} onChange={(e) => setSideFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
// //                   <option>Side</option> <option>Bride</option> <option>Groom</option> <option>Both</option>
// //                 </select>
// //                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
// //               </div>
// //             </div>
// //           </div>
// //           <div className={`flex-1 overflow-y-auto space-y-2 pr-2 ${isMobile ? 'max-h-48' : ''}`}>
// //             {filteredGuests.map((guest, index) => (
// //               <div key={index} draggable={!isMobile} onClick={() => isMobile ? handleMobileGuestClick(guest) : null} onDragStart={(e) => !isMobile && handleDragStart(e, guest)} onDragEnd={handleDragEnd} className={`flex items-center justify-between p-3 border-2 rounded-lg transition-all duration-200 ${draggedGuest?.name === guest.name ? 'border-blue-500 bg-blue-50 opacity-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'} ${!isMobile ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer active:bg-gray-100'}`}>
// //                 <div className="flex items-center space-x-3">
// //                   <div className="relative">
// //                     <div className={`${isMobile ? 'w-8 h-8' : 'w-10 h-10'} bg-gray-300 rounded-full overflow-hidden ring-2 ring-white shadow-sm`}>
// //                       <img src={guest.avatar} alt={guest.name} className="w-full h-full object-cover" />
// //                     </div>
// //                     <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${guest.rsvp === 'Confirmed' ? 'bg-green-500' : guest.rsvp === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'}`} />
// //                   </div>
// //                   <div>
// //                     <h4 className={`${isMobile ? 'text-sm' : 'text-sm'} font-semibold text-gray-900`}>{guest.name}</h4>
// //                     <p className="text-xs text-gray-500">{guest.rsvp} • {guest.side}</p>
// //                   </div>
// //                 </div>
// //                 <div className="text-xs text-gray-400 font-medium">{isMobile ? 'Tap' : 'Drag'}</div>
// //               </div>
// //             ))}
// //             {filteredGuests.length === 0 && (
// //               <div className="text-center py-8 text-gray-500">
// //                 <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
// //                 <p className={isMobile ? 'text-sm' : ''}>No guests found.</p>
// //                 {unallocatedGuests.length === 0 && (<p className={`${isMobile ? 'text-sm' : ''} mt-2 text-green-600`}>🎉 All guests allocated!</p>)}
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* --- MODALS --- */}

// //       {/* Mobile Guest -> Room Selection Modal */}
// //       {isMobile && showMobileGuestModal && selectedGuestForMobile && (
// //         <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
// //           <div className="bg-white rounded-t-xl w-full max-h-[80vh] flex flex-col">
// //             <div className="p-4 border-b border-gray-200">
// //               <div className="flex items-center justify-between mb-3">
// //                 <h3 className="text-lg font-semibold text-gray-900">Assign Guest to Room</h3>
// //                 <button onClick={() => { setShowMobileGuestModal(false); setSelectedGuestForMobile(null); }} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
// //               </div>
// //               <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
// //                 <img src={selectedGuestForMobile.avatar} alt={selectedGuestForMobile.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
// //                 <div>
// //                   <h4 className="font-semibold text-gray-900">{selectedGuestForMobile.name}</h4>
// //                   <p className="text-sm text-gray-600">{selectedGuestForMobile.rsvp} • {selectedGuestForMobile.side}</p>
// //                 </div>
// //               </div>
// //             </div>
// //             <div className="flex-1 overflow-y-auto p-4">
// //               <h4 className="font-medium text-gray-900 mb-3">Select a room:</h4>
// //               <div className="grid grid-cols-1 gap-3">
// //                 {rooms.map((room) => (
// //                   <button key={room.id} onClick={() => handleMobileRoomSelection(room)} className="flex items-center space-x-3 p-4 rounded-lg border-2 text-left transition-all border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer">
// //                     <div className="w-16 h-12 bg-gray-200 rounded-md overflow-hidden">
// //                       <img src={room.image} alt={`Room ${room.id}`} className="w-full h-full object-cover" />
// //                     </div>
// //                     <div className="flex-1">
// //                       <div className="flex items-center justify-between mb-1">
// //                         <h5 className="font-semibold text-gray-900">Room {room.roomNo}</h5>
// //                         <span className={`text-xs font-bold px-2 py-1 rounded-full ${!room.available ? 'bg-red-100 text-red-700' : room.currentOccupants.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{room.occupancy}/{room.capacity}</span>
// //                       </div>
// //                       <div className="flex items-center space-x-2">
// //                         <span className="text-sm text-gray-600">{room.type}</span>
// //                         {room.currentOccupants.length > 0 && (
// //                           <div className="flex -space-x-1">
// //                             {room.currentOccupants.slice(0, 2).map((occupant, idx) => (<img key={idx} src={occupant.avatar} alt={occupant.name} className="w-5 h-5 rounded-full border border-white" title={occupant.name} />))}
// //                             {room.currentOccupants.length > 2 && (<div className="w-5 h-5 rounded-full bg-gray-300 border border-white flex items-center justify-center text-xs font-medium text-gray-600">+{room.currentOccupants.length - 2}</div>)}
// //                           </div>
// //                         )}
// //                       </div>
// //                       {room.currentOccupants.length >= room.capacity && (<p className="text-xs text-red-600 mt-1">Room is full</p>)}
// //                     </div>
// //                   </button>
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Main Room Details Modal */}
// //       {selectedRoom && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
// //             <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
           
// //             <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-gray-200">
// //               <h2 className="text-xl font-semibold text-gray-900">Room {selectedRoom.roomNo}</h2>
// //               <button onClick={closeRoomModal} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
// //             </div>

// //             <div className="flex-1 overflow-y-auto p-6">
// //               <div className="flex flex-col md:flex-row md:gap-6">
               
// //                 <div className="w-full md:w-1/2">
// //                   <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden mb-4">
// //                       <img src={selectedRoom.image} alt={`Room ${selectedRoom.id}`} className="w-full h-full object-cover" />
// //                   </div>
// //                   <div className="bg-gray-50 rounded-lg p-4">
// //                       <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Bed className="w-5 h-5 text-gray-600" />Room Information</h3>
// //                       <div className="space-y-3">
// //                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Type:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.type}</span></div>
// //                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Capacity:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.capacity}</span></div>
// //                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Occupancy:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.currentOccupants.length}/{selectedRoom.capacity}</span></div>
// //                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Special Requirements:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.specialRequirements}</span></div>
// //                           <div className="flex justify-between items-center">
// //                             <span className="text-sm text-gray-600">Keys To:</span>
// //                             <span className="text-sm font-semibold text-gray-900 truncate" title={selectedRoom.keysProvidedTo}>
// //                                 {selectedRoom.keysProvidedTo || 'None'}
// //                                 {selectedRoom.unlistedKeyHolder && <span className="text-gray-500 font-normal ml-1">(Unlisted)</span>}
// //                             </span>
// //                           </div>
// //                       </div>
// //                   </div>

// //                   {/* ✅ NEW: Unlisted Key Holder Information Block */}
// //                   {selectedRoom.unlistedKeyHolder && (
// //                     <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
// //                         <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
// //                             <UserPlus className="w-5 h-5 text-blue-600" />
// //                             Unlisted Key Holder Info
// //                         </h3>
// //                         <div className="space-y-3">
// //                             <div className="flex justify-between items-center">
// //                                 <span className="text-sm text-gray-600">Name:</span>
// //                                 <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.name}</span>
// //                             </div>
// //                             <div className="flex justify-between items-center">
// //                                 <span className="text-sm text-gray-600">Contact:</span>
// //                                 <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.contact || 'N/A'}</span>
// //                             </div>
// //                             <div className="flex justify-between items-center">
// //                                 <span className="text-sm text-gray-600">Verification:</span>
// //                                 {selectedRoom.unlistedKeyHolder.idVerified ? (
// //                                     <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">
// //                                         <CheckCircle className="w-4 h-4" /> Verified
// //                                     </span>
// //                                 ) : (
// //                                     <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
// //                                         Not Verified
// //                                     </span>
// //                                 )}
// //                             </div>
// //                             {selectedRoom.unlistedKeyHolder.idDocumentUrl && (
// //                                 <div className="flex justify-between items-center">
// //                                     <span className="text-sm text-gray-600">ID Document:</span>
// //                                     <a 
// //                                       href={`${API_BASE}${selectedRoom.unlistedKeyHolder.idDocumentUrl}`} 
// //                                       target="_blank" 
// //                                       rel="noopener noreferrer"
// //                                       className="text-sm font-semibold text-blue-600 hover:underline"
// //                                     >
// //                                       View Document
// //                                     </a>
// //                                 </div>
// //                             )}
// //                         </div>
// //                     </div>
// //                   )}

// //                 </div>

// //                 <div className="w-full mt-6 md:mt-0 md:w-1/2">
// //                   <div className="bg-gray-50 rounded-lg p-4 mb-4">
// //                       <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-gray-600" />Current Occupants ({selectedRoom.currentOccupants.length})</h3>
// //                       {selectedRoom.currentOccupants.length > 0 ? (
// //                           <div className="space-y-3">
// //                               {selectedRoom.currentOccupants.map((occupant, index) => (
// //                                   <div key={occupant.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
// //                                       <div className="flex items-center space-x-3">
// //                                           <img src={occupant.avatar} alt={occupant.name} className="w-10 h-10 rounded-full" />
// //                                           <div>
// //                                               <p className="text-sm font-semibold text-gray-900">{occupant.name}</p>
// //                                               <p className="text-xs text-gray-500">{occupant.role}</p>
// //                                           </div>
// //                                       </div>
// //                                       <div className="flex items-center gap-2">
// //                                           {occupant.isVerified ? (
// //                                               <div className="text-right">
// //                                                   <span className="flex items-center justify-end gap-1 text-sm text-green-600 font-semibold"><CheckCircle className="h-5 w-5" />Verified</span>
// //                                                   {occupant.idDocument && <p className="text-xs text-gray-500 mt-0.5 truncate" title={occupant.idDocument.name}>{occupant.idDocument.name}</p>}
// //                                               </div>
// //                                           ) : (
// //                                               <button onClick={() => handleVerifyId(occupant)} className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100">Verify ID</button>
// //                                           )}
// //                                           <button onClick={() => removeOccupant(index)} className="px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100">Remove</button>
// //                                       </div>
// //                                   </div>
// //                               ))}
// //                           </div>
// //                       ) : (<div className="text-center py-6 text-gray-500"><Users className="w-10 h-10 text-gray-300 mx-auto mb-2" /><p className="text-sm">No occupants assigned.</p></div>)}
// //                   </div>
                 
// //                   <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
// //                       <h3 className="font-semibold text-gray-900 text-lg mb-4 flex items-center gap-2"><Plus className="w-5 h-5 text-blue-600" />Add Guest(s)</h3>
// //                       {availableGuestsForSelection.length > 0 || guestsToAdd.length > 0 ? (
// //                           <div className={`${isMobile ? 'space-y-3' : 'flex gap-3 items-start'}`}>
// //                               <div className={`relative flex-1 ${isMobile && isGuestDropdownOpen ? "pb-60" : ""}`}>
// //                                   <div onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)} className="flex flex-wrap items-center gap-2 p-2 min-h-[42px] w-full border border-gray-300 rounded-lg bg-white cursor-text focus-within:ring-2 focus-within:ring-indigo-500">
// //                                       {guestsToAdd.map(guest => (
// //                                           <div key={guest.name} className="flex items-center gap-1.5 bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded-full">
// //                                               <img src={guest.avatar} className="w-4 h-4 rounded-full" alt={guest.name}/>
// //                                               <span>{guest.name}</span>
// //                                               <button onClick={e => { e.stopPropagation(); handleDeselectGuest(guest); }} className="text-blue-600 hover:text-blue-800"><X className="w-3 h-3" /></button>
// //                                           </div>
// //                                       ))}
// //                                       {guestsToAdd.length === 0 && <span className="text-gray-400 text-sm ml-1">Select guests...</span>}
// //                                   </div>
// //                                   {isGuestDropdownOpen && (
// //                                       <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 flex flex-col">
// //                                           <div className="p-2 border-b border-gray-200">
// //                                               <input type="text" placeholder="Search for a guest..." value={guestSearch} onChange={e => { e.stopPropagation(); setGuestSearch(e.target.value); }} onClick={e => e.stopPropagation()} className="w-full px-3 py-1.5 text-sm border-gray-200 rounded-md focus:ring-1 focus:ring-indigo-500" />
// //                                           </div>
// //                                           <div className="overflow-y-auto">
// //                                               {filteredAvailableGuests.length > 0 ? filteredAvailableGuests.map(guest => (
// //                                                   <div key={guest.name} onClick={() => handleSelectGuest(guest)} className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100">
// //                                                       <img src={guest.avatar} alt={guest.name} className="w-8 h-8 rounded-full" />
// //                                                       <div>
// //                                                           <p className="font-semibold text-sm text-gray-800">{guest.name}</p>
// //                                                           <p className="text-xs text-gray-500">{guest.side} • {guest.rsvp}</p>
// //                                                       </div>
// //                                                   </div>
// //                                               )) : <div className="p-4 text-center text-sm text-gray-500">No matching guests found.</div>}
// //                                           </div>
// //                                       </div>
// //                                   )}
// //                               </div>
// //                               <button onClick={addSelectedGuestsToRoom} disabled={guestsToAdd.length === 0} className={`${isMobile ? 'w-full py-3' : 'px-4 py-2'} bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all font-semibold text-sm flex items-center justify-center gap-2`}>
// //                                   <Plus className="w-4 h-4" />Add {guestsToAdd.length > 0 ? `${guestsToAdd.length} Guest(s)` : 'Guest'}
// //                               </button>
// //                           </div>
// //                       ) : (<div className="text-center py-4 text-sm font-semibold text-green-700">All guests are allocated! 🎉</div>)}
// //                   </div>

// //                   {/* Key Management */}
// //                   <div className="bg-gray-50 rounded-lg p-4 mt-4">
// //                       <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">🔑 Key Management</h3>
// //                       <div className="flex flex-col gap-2">
// //                           <label htmlFor="key-provider" className="text-sm font-medium text-gray-700">Keys Provided To</label>
// //                           <select 
// //                             id="key-provider" 
// //                             value={selectedRoom.keysProvidedTo || ""} 
// //                             onChange={handleKeyProviderChange} 
// //                             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
// //                           >
// //                               <option value="">Select a person...</option>
// //                               {selectedRoom.currentOccupants.length > 0 && selectedRoom.currentOccupants.map((occupant) => (
// //                                 <option key={occupant.id} value={occupant.name}>{occupant.name} (Occupant)</option>
// //                               ))}
// //                               <option value="Unlisted Guest">Unlisted Guest...</option>
// //                           </select>
// //                       </div>
// //                   </div>
// //                 </div>

// //               </div>
// //             </div>
           
// //             <div className="flex-shrink-0 flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
// //               <button onClick={closeRoomModal} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Close</button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Unlisted Guest Modal */}
// //       {showUnlistedGuestModal && (
// //         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
// //           <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
// //             <div className="p-6">
// //               <h3 className="text-lg font-semibold text-gray-900">Unlisted Guest Information</h3>
// //               <p className="text-sm text-gray-500 mt-1">Provide details for the person receiving the keys.</p>
// //             </div>
// //             <div className="p-6 pt-0 space-y-4">
// //               <div>
// //                 <label htmlFor="unlisted-name" className="text-sm font-medium text-gray-700">Full Name</label>
// //                 <input id="unlisted-name" type="text" value={unlistedGuestInfo.name} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., John Doe" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
// //               </div>
// //               <div>
// //                 <label htmlFor="unlisted-contact" className="text-sm font-medium text-gray-700">Contact Number</label>
// //                 <input id="unlisted-contact" type="tel" value={unlistedGuestInfo.contact} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, contact: e.target.value }))} placeholder="e.g., 9876543210" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
// //               </div>
// //             </div>
// //             <div className="px-6 pb-4">
// //               <label className="text-sm font-medium text-gray-700">Verification</label>
// //               <div className="mt-2 flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
// //                   <div className="flex-1 min-w-0">
// //                       <p className="text-sm font-medium text-gray-800">{unlistedGuestInfo.idVerified ? "ID Verified" : "Awaiting Verification"}</p>
// //                       {unlistedGuestInfo.idDocument ? <p className="text-xs text-green-700 truncate" title={unlistedGuestInfo.idDocument.name}>{unlistedGuestInfo.idDocument.name}</p> : <p className="text-xs text-gray-500">No document uploaded.</p>}
// //                   </div>
// //                   <button onClick={() => fileInputRef.current?.click()} className="ml-4 px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-500" disabled={!unlistedGuestInfo.name.trim()}>
// //                       {unlistedGuestInfo.idDocument ? 'Change' : 'Upload ID'}
// //                   </button>
// //               </div>
// //             </div>
// //             <div className="flex justify-end gap-3 p-4 bg-gray-50 rounded-b-xl border-t">
// //               <button onClick={handleCancelUnlistedGuest} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
// //               <button onClick={handleSaveUnlistedGuest} disabled={!unlistedGuestInfo.name.trim() || !unlistedGuestInfo.idVerified} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">Save Guest</button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default withAuth(RoomAllocationPage);

// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import { ChevronLeft, Search, ChevronDown, X, Plus, Users, Bed, UserPlus, CheckCircle } from "lucide-react";
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../lib/store';

// // --- TYPE DEFINITIONS ---
// type Guest = {
//   id: string;
//   name: string;
//   role: string;
//   avatar: string;
//   rsvp: string;
//   side: string;
//   accommodationStatus?: string;
//   isVerified?: boolean;
//   idDocument?: File | null;
// }; 

// type Room = {
//   id: string;
//   roomNo: string;
//   image: string;
//   capacity: number;
//   occupancy: number;
//   available: boolean;
//   type: string;
//   specialRequirements: string;
//   currentOccupants: Guest[];
//   keysProvidedTo?: string;
//   unlistedKeyHolder?: unlistedGuestInfo;
//   isVerified?: boolean;
// };

// type unlistedGuestInfo = {
//   name: string;
//   contact: string;
//   id: string;
//   idVerified?: boolean;
//   idDocument?: File | null;
//   idDocumentUrl?: string;
// };

// // --- COMPONENT ---
// const RoomAllocationPage = () => {
//   const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

//   // --- AUTH & GLOBAL STATE ---
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
 
//   // --- STATE MANAGEMENT ---
//   const [isLoading, setIsLoading] = useState(true);
//   const [rooms, setRooms] = useState<Room[]>([]);
//   const [allEventGuests, setAllEventGuests] = useState<Guest[]>([]);
//   const [unallocatedGuests, setUnallocatedGuests] = useState<Guest[]>([]);
//   const [filteredGuests, setFilteredGuests] = useState<Guest[]>([]);
//   const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
//   const [guestsToAdd, setGuestsToAdd] = useState<Guest[]>([]);
//   const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
//   const [guestSearch, setGuestSearch] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [rsvpFilter, setRsvpFilter] = useState("RSVP");
//   const [sideFilter, setSideFilter] = useState("Side");
//   const [draggedGuest, setDraggedGuest] = useState<Guest | null>(null);
//   const [dragOverRoom, setDragOverRoom] = useState<string | null>(null);
//   const [resorts, setResorts] = useState<{ id: string; resort_name: string }[]>([]);
//   const [selectedResortId, setSelectedResortId] = useState<string>("");
//   const [page, setPage] = useState<number>(1);
//   const [pageSize, setPageSize] = useState<number>(9);
//   const [isMobile, setIsMobile] = useState(false);
//   const [showMobileGuestModal, setShowMobileGuestModal] = useState(false);
//   const [selectedGuestForMobile, setSelectedGuestForMobile] = useState<Guest | null>(null);
//   const [showUnlistedGuestModal, setShowUnlistedGuestModal] = useState(false);
//   const [unlistedGuestInfo, setUnlistedGuestInfo] = useState<unlistedGuestInfo>({
//     name: '',
//     contact: '',
//     id: '',
//     idVerified: false,
//     idDocument: null,
//   });
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [verifyingGuest, setVerifyingGuest] = useState<Guest | null>(null);

//   // --- EFFECTS ---

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   useEffect(() => {
//     const fetchInitialData = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setIsLoading(false);
//         return;
//       }
//       setIsLoading(true);

//       const authHeaders = {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${session.accessToken}`,
//       };

//       try {
//         const [resortsRes, guestsRes] = await Promise.all([
//           fetch(`${API_BASE}/api/resort/by-event/${selectedEvent.id}`, { headers: authHeaders }),
//           fetch(`${API_BASE}/api/eventguest/by-event?eventId=${selectedEvent.id}`, { headers: authHeaders })
//         ]);

//         if (!resortsRes.ok) throw new Error('Failed to fetch resorts');
//         if (!guestsRes.ok) throw new Error('Failed to fetch guests');

//         const resortsData = await resortsRes.json();
//         const guestsData = await guestsRes.json();
       
//         const resortsResp = Array.isArray(resortsData) ? resortsData : [];
//         setResorts(resortsResp.map((r: any) => ({ id: r.id, resort_name: r.resort_name })));

//         if (resortsResp.length > 0) {
//             const firstResort = resortsResp[0];
//             setSelectedResortId(firstResort.id);
//             const initialRooms = firstResort.rooms ? mapBackendRooms(firstResort.rooms) : await loadRoomsForResort(firstResort.id, authHeaders) || [];
//             setRooms(initialRooms);
//         }

//         const guests: any[] = guestsData.guests || [];
//         const mappedGuests: Guest[] = guests.map((g: any) => ({
//           id: g.id,
//           name: `${g.first_name} ${g.last_name}`.trim(),
//           role: g.guest_category || "Guest",
//           avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
//           rsvp: g.rsvpStatus || "Pending",
//           side: g.side || "",
//           accommodationStatus: g.accomodation_status || g.accommodation_status,
//           isVerified: Boolean(g.isVerified),
//         }));
//         setAllEventGuests(mappedGuests);

//       } catch (e) {
//         console.error("Failed to fetch initial data:", e);
//         setResorts([]);
//         setRooms([]);
//         setAllEventGuests([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchInitialData();
//   }, [selectedEvent, session]);

//   useEffect(() => {
//     const occupantIds = new Set<string>();
//     rooms.forEach(r => r.currentOccupants.forEach(o => occupantIds.add(o.id)));
   
//     const unallocated = allEventGuests.filter(g => g.accommodationStatus !== 'Arranged' && !occupantIds.has(g.id));
//     setUnallocatedGuests(unallocated);
//   }, [rooms, allEventGuests]);


//   useEffect(() => {
//     let filtered = unallocatedGuests.filter(g =>
//       g.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//     if (rsvpFilter !== "RSVP") {
//       filtered = filtered.filter(g => g.rsvp === rsvpFilter);
//     }
//     if (sideFilter !== "Side") {
//       filtered = filtered.filter(g => g.side === sideFilter);
//     }
//     setFilteredGuests(filtered);
//   }, [searchQuery, rsvpFilter, sideFilter, unallocatedGuests]);

//   // --- API HELPER FUNCTIONS ---
//   const getAuthHeaders = (isFormData = false) => {
//     if (!session?.accessToken) return null;
//     const headers: HeadersInit = {
//         'Authorization': `Bearer ${session.accessToken}`
//     };
//     if (!isFormData) {
//         headers['Content-Type'] = 'application/json';
//     }
//     return headers;
//   };

//   async function loadRoomsForResort(resortId: string, headers?: HeadersInit) {
//     const authHeaders = headers || getAuthHeaders();
//     // Add a guard to ensure you have the eventId
//     if (!authHeaders || !selectedEvent?.id) return; 
//     console.log("Helllooo here",selectedEvent.id);
//     try {
//       const res = await fetch(
//         // Add the eventId to the URL as a query parameter
//         `${API_BASE}/api/room/by-resort/${resortId}?eventId=${selectedEvent.id}`, 
//         { headers: authHeaders }
//       );
//       if(!res.ok) throw new Error("Failed to fetch rooms");
//       const data = await res.json();
//       const mappedRooms = mapBackendRooms(Array.isArray(data) ? data : []);
//       setRooms(mappedRooms);
//       return mappedRooms;
//     } catch (e) {
//       console.error("Failed to load rooms for resort:", e);
//       setRooms([]);
//       return [];
//     }
//   }

//   async function allocateGuestToRoom(roomId: string, guestId: string) {
//     const headers = getAuthHeaders();
//     if (!headers) throw new Error("Not authenticated");
//     const response = await fetch(`${API_BASE}/api/room/allocate`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ roomId, guestId })
//     });
//     if (!response.ok) throw new Error("Failed to allocate guest");
//   }

//   async function removeGuestFromRoom(roomId: string, guestId: string) {
//     const headers = getAuthHeaders();
//     if (!headers) throw new Error("Not authenticated");
//     const response = await fetch(`${API_BASE}/api/room/remove`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ roomId, guestId })
//     });
//      if (!response.ok) throw new Error("Failed to remove guest");
//   }

//   async function addGuestsToRoom(roomId: string, guestIds: string[]) {
//     const headers = getAuthHeaders();
//     if (!headers) throw new Error("Not authenticated");
//     const response = await fetch(`${API_BASE}/api/room/add-guests`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ roomId, guestIds })
//     });
//     if (!response.ok) throw new Error("Failed to add guests");
//   }
 
//   async function setKeysProvider(roomId: string, keysProvidedTo?: string, unlistedGuest?: any) {
//     const headers = getAuthHeaders();
//     if (!headers) throw new Error("Not authenticated");
//     const response = await fetch(`${API_BASE}/api/room/keys-provider`, {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ roomId, keysProvidedTo, unlistedGuest })
//     });
//     if (!response.ok) throw new Error("Failed to set keys provider");
//   }

//   // --- HANDLERS ---
//   const handleRoomClick = (room: Room) => setSelectedRoom(room);

//   const closeRoomModal = () => {
//     setSelectedRoom(null);
//     setGuestsToAdd([]);
//     setIsGuestDropdownOpen(false);
//     setGuestSearch("");
//   };

//   const handleMobileGuestClick = (guest: Guest) => {
//     setSelectedGuestForMobile(guest);
//     setShowMobileGuestModal(true);
//   };

//   const handleMobileRoomSelection = async (room: Room) => {
//     if (!selectedGuestForMobile) return;
//     const guest = selectedGuestForMobile;
//     const rollback = optimisticAddGuests(room.id, [guest]);
//     setShowMobileGuestModal(false);
//     setSelectedGuestForMobile(null);
//     try {
//       await allocateGuestToRoom(room.id, guest.id);
//     } catch (e) {
//       console.error(e);
//       rollback();
//       alert("Failed to allocate guest. Reverting.");
//     }
//   };

//   const handleDragStart = (e: React.DragEvent<HTMLDivElement>, guest: Guest) => {
//     setDraggedGuest(guest);
//     e.dataTransfer.setData("guestId", guest.id);
//     e.dataTransfer.effectAllowed = "move";
   
//     const dragImage = document.createElement('div');
//     dragImage.innerHTML = `
//       <div style="background: white; border: 2px solid #3b82f6; border-radius: 12px; padding: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 12px; min-width: 200px;">
//         <img src="${guest.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
//         <div>
//           <div style="font-weight: 600; color: #1f2937; font-size: 14px;">${guest.name}</div>
//           <div style="color: #6b7280; font-size: 12px;">${guest.side} • ${guest.rsvp}</div>
//         </div>
//       </div>
//     `;
//     dragImage.style.position = 'absolute';
//     dragImage.style.top = '-1000px';
//     document.body.appendChild(dragImage);
//     e.dataTransfer.setDragImage(dragImage, 100, 40);
//     setTimeout(() => document.body.removeChild(dragImage), 0);
//   };

//   const handleDragEnd = () => {
//     setDraggedGuest(null);
//     setDragOverRoom(null);
//   };

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();
 
//   const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
//     e.preventDefault();
//     setDragOverRoom(roomId);
//   };
 
//   const handleDragLeave = () => setDragOverRoom(null);
 
//   const handleDrop = async (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
//     e.preventDefault();
//     setDragOverRoom(null);
//     const guestId = e.dataTransfer.getData("guestId");
//     if (!guestId) return;
//     const guest = unallocatedGuests.find(g => g.id === guestId);
//     if (!guest) return;
//     const rollback = optimisticAddGuests(roomId, [guest]);
//     setDraggedGuest(null);
//     try {
//       await allocateGuestToRoom(roomId, guestId);
//     } catch (e) {
//       console.error(e);
//       rollback();
//       alert("Failed to allocate guest. Reverting.");
//     }
//   };
 
//   const removeOccupant = async (index: number) => {
//     if (!selectedRoom) return;
//     const occupant = selectedRoom.currentOccupants[index];
//     if (!occupant) return;
//     const rollback = optimisticRemoveGuest(selectedRoom.id, occupant);
//     try {
//       await removeGuestFromRoom(selectedRoom.id, occupant.id);
//     } catch (e) {
//       console.error(e);
//       rollback();
//       alert("Failed to remove guest. Reverting.");
//     }
//   };

//   const addSelectedGuestsToRoom = async () => {
//     if (guestsToAdd.length === 0 || !selectedRoom) return;
//     const chosenGuests = [...guestsToAdd];
//     const rollback = optimisticAddGuests(selectedRoom.id, chosenGuests);
//     setGuestsToAdd([]);
//     setIsGuestDropdownOpen(false);
//     setGuestSearch("");
//     try {
//       await addGuestsToRoom(selectedRoom.id, chosenGuests.map(g => g.id));
//     } catch (e: any) {
//       console.error(e);
//       rollback();
//       alert((await extractErrorMessage(e)) || "Failed to add guests. Reverting.");
//     }
//   };

//   const handleSelectGuest = (guest: Guest) => {
//     setGuestsToAdd([...guestsToAdd, guest]);
//     setGuestSearch("");
//   };

//   const handleDeselectGuest = (guestToRemove: Guest) => {
//     setGuestsToAdd(guestsToAdd.filter(guest => guest.name !== guestToRemove.name));
//   };

//   const handleKeyProviderChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const personName = e.target.value;
//     if (!selectedRoom) return;
//     if (personName === "Unlisted Guest") {
//       setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
//       setShowUnlistedGuestModal(true);
//     } else {
//       const rollback = optimisticSetKeysProvider(selectedRoom.id, personName);
//       try {
//         await setKeysProvider(selectedRoom.id, personName);
//       } catch (e) {
//         console.error(e);
//         rollback();
//         alert("Failed to set keys provider. Reverting.");
//       }
//     }
//   };

//   const handleSaveUnlistedGuest = async () => {
//     if (!unlistedGuestInfo.name.trim() || !selectedRoom) return;
//     const formData = new FormData();
//     formData.append('roomId', selectedRoom.id);
//     formData.append('name', unlistedGuestInfo.name);
//     formData.append('contact', unlistedGuestInfo.contact);
//     formData.append('externalId', unlistedGuestInfo.id);
//     formData.append('idVerified', String(unlistedGuestInfo.idVerified));
//     if (unlistedGuestInfo.idDocument) {
//       formData.append('idDocument', unlistedGuestInfo.idDocument);
//     }
   
//     const rollback = optimisticSetKeysProvider(selectedRoom.id, unlistedGuestInfo.name);

//     try {
//       const headers = getAuthHeaders(true); 
//       if (!headers) throw new Error("Not authenticated");

//       const response = await fetch(`${API_BASE}/api/room/keys-provider`, {
//         method: "POST",
//         headers,
//         body: formData, 
//       });

//       if (!response.ok) {
//         const errText = await response.text();
//         throw new Error(`Failed to save unlisted guest: ${errText}`);
//       }
      
//       // ✅ SOLUTION 2: Re-fetch rooms and update the currently selected room
//       const updatedRooms = await loadRoomsForResort(selectedResortId);
//       if (updatedRooms) {
//           const newlyUpdatedRoom = updatedRooms.find(r => r.id === selectedRoom.id);
//           if (newlyUpdatedRoom) {
//               setSelectedRoom(newlyUpdatedRoom);
//           }
//       }

//     } catch (e) {
//       console.error(e);
//       rollback();
//       alert("Failed to save unlisted guest. Reverting.");
//       return;
//     }
   
//     setShowUnlistedGuestModal(false);
//     setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
//   };
 
//   const handleCancelUnlistedGuest = () => {
//     setShowUnlistedGuestModal(false);
//     setUnlistedGuestInfo({ name: '', contact: '', id: '', idVerified: false, idDocument: null });
//   };
 
//   const handleVerifyId = (occupant: Guest) => {
//     setVerifyingGuest(occupant);
//     if (fileInputRef.current) {
//       try { (fileInputRef.current as any).capture = 'environment'; } catch {}
//       fileInputRef.current.click();
//     }
//   };
 
//   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) {
//       if (e.target) e.target.value = '';
//       return;
//     }

//     if (showUnlistedGuestModal) {
//       setUnlistedGuestInfo(prev => ({
//         ...prev,
//         idDocument: file,
//         idVerified: true,
//       }));
//       if (e.target) e.target.value = '';
//       return;
//     }

//     if (verifyingGuest) {
//         const formData = new FormData();
//         formData.append('idDocument', file);

//         const prevSelected = selectedRoom;
//         const prevRooms = rooms;
//         if (selectedRoom) {
//             const updatedOccupants = selectedRoom.currentOccupants.map(occ =>
//                 occ.id === verifyingGuest.id ? { ...occ, isVerified: true } : occ
//             );
//             const updatedRoom = { ...selectedRoom, currentOccupants: updatedOccupants };
//             setSelectedRoom(updatedRoom);
//             setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
//         }

//         const headers = getAuthHeaders(true);
//         if (!headers) {
//             alert('Authentication error.');
//             setSelectedRoom(prevSelected);
//             setRooms(prevRooms);
//             return;
//         }

//         try {
//             const response = await fetch(`${API_BASE}/api/eventguest/verify/${verifyingGuest.id}`, {
//                 method: 'POST',
//                 headers,
//                 body: formData,
//             });
//             if (!response.ok) {
//               throw new Error("Server failed to verify ID.");
//             }
//         } catch (err) {
//             console.error(err);
//             setSelectedRoom(prevSelected);
//             setRooms(prevRooms);
//             alert('Failed to verify ID. Reverting.');
//         } finally {
//             setVerifyingGuest(null);
//             if (e.target) e.target.value = '';
//         }
//     }
//   };

//   // --- UTILS & HELPERS ---
//   const availableGuestsForSelection = unallocatedGuests.filter(
//     ug => !guestsToAdd.some(sg => sg.id === ug.id)
//   );
//   const filteredAvailableGuests = availableGuestsForSelection.filter(guest =>
//     guest.name.toLowerCase().includes(guestSearch.toLowerCase())
//   );

//   function mapBackendRooms(backendRooms: any[]): Room[] {
//     return backendRooms.map((r: any) => {
//       // First, get the correct, event-specific occupancy
//       const eventSpecificOccupancy = r.currentOccupants?.length || 0;
  
//       return {
//         id: r.id,
//         roomNo: r.roomNo,
//         image: r.image,
//         capacity: r.capacity,
        
//         // ✅ FIX 1: Use the calculated occupancy
//         occupancy: eventSpecificOccupancy,
        
//         // ✅ FIX 2: Calculate availability based on the event-specific occupancy
//         available: eventSpecificOccupancy < r.capacity,
  
//         type: r.type,
//         specialRequirements: r.specialRequirements,
//         keysProvidedTo: r.keysProvidedTo ?? undefined,
//         unlistedKeyHolder: r.unlistedKeyHolder ?? undefined,
//         isVerified: Boolean(r.isVerified),
//         currentOccupants: (r.currentOccupants || []).map((g: any) => ({
//           id: g.id,
//           name: `${g.first_name} ${g.last_name}`.trim(),
//           role: g.guest_category || "Guest",
//           avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
//           rsvp: g.rsvpStatus || "Pending",
//           side: g.side || "",
//           isVerified: Boolean(g.isVerified),
//         })),
//       };
//     });
//   }

//   function optimisticAddGuests(roomId: string, guests: Guest[]) {
//     const prevRooms = rooms;
//     const prevSelected = selectedRoom;
//     const prevAllEventGuests = allEventGuests;

//     const updatedRooms = rooms.map(r => {
//       if (r.id !== roomId) return r;
//       const newOccupants = [...r.currentOccupants, ...guests];
//       return {
//         ...r,
//         currentOccupants: newOccupants,
//         occupancy: newOccupants.length,
//         available: newOccupants.length < r.capacity,
//       };
//     });
//     setRooms(updatedRooms);

//     if (selectedRoom && selectedRoom.id === roomId) {
//       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
//       setSelectedRoom(sr);
//     }
   
//     const guestIdsToAdd = new Set(guests.map(g => g.id));
//     setAllEventGuests(prev => prev.map(guest => 
//       guestIdsToAdd.has(guest.id) 
//         ? { ...guest, accommodationStatus: 'Arranged' } 
//         : guest
//     ));

//     return () => {
//       setRooms(prevRooms);
//       setSelectedRoom(prevSelected);
//       setAllEventGuests(prevAllEventGuests);
//     };
//   }

//   function optimisticRemoveGuest(roomId: string, guest: Guest) {
//     const prevRooms = rooms;
//     const prevSelected = selectedRoom;
//     const prevAllEventGuests = allEventGuests;

//     const updatedRooms = rooms.map(r => {
//       if (r.id !== roomId) return r;
//       const newOccupants = r.currentOccupants.filter(o => o.id !== guest.id);
//       return {
//         ...r,
//         currentOccupants: newOccupants,
//         occupancy: newOccupants.length,
//         available: true,
//       };
//     });
//     setRooms(updatedRooms);
//     if (selectedRoom && selectedRoom.id === roomId) {
//       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
//       setSelectedRoom(sr);
//     }
   
//     setAllEventGuests(prev => prev.map(g => 
//       g.id === guest.id 
//         ? { ...guest, accommodationStatus: 'Not Arranged' } 
//         : g
//     ));

//     return () => {
//       setRooms(prevRooms);
//       setSelectedRoom(prevSelected);
//       setAllEventGuests(prevAllEventGuests);
//     };
//   }

//   function optimisticSetKeysProvider(roomId: string, keysProvidedTo: string) {
//     const prevRooms = rooms;
//     const prevSelected = selectedRoom;
//     const updatedRooms = rooms.map(r => r.id === roomId ? { ...r, keysProvidedTo } : r);
//     setRooms(updatedRooms);
//     if (selectedRoom && selectedRoom.id === roomId) {
//       const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
//       setSelectedRoom(sr);
//     }
//     return () => {
//       setRooms(prevRooms);
//       setSelectedRoom(prevSelected);
//     };
//   }

//   async function extractErrorMessage(e: any): Promise<string | null> {
//     try {
//       if (e?.response) {
//         const data = await e.response.json?.();
//         return data?.details || data?.error || null;
//       }
//       return null;
//     } catch {
//       return null;
//     }
//   }

//   // --- RENDER LOGIC ---
//   if (isLoading) {
//       return (
//           <div className="flex justify-center items-center min-h-screen" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
//               <p className="text-lg text-gray-600">Loading Allocations...</p>
//           </div>
//       );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
//       <div className={`${isMobile ? 'p-4' : 'p-6'} flex ${isMobile ? 'flex-col' : 'flex-row'} h-screen`}>
//         {/* Main Content */}
//         <div className={`${isMobile ? 'flex-1' : 'flex-1 pr-6'} flex flex-col`}>
//           {/* Header */}
//           <div className="flex items-center mb-6">
//             <button className="mr-3 p-2 hover:bg-gray-100 rounded-lg">
//               <ChevronLeft className="w-5 h-5 text-gray-600" />
//             </button>
//             <h1 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold text-gray-900`}>
//               Room Allocation
//             </h1>
//             <div className="ml-auto flex items-center gap-2">
//             {resorts.length > 0 && (
//               <select
//                 value={selectedResortId}
//                 onChange={async (e) => {
//                   const newResortId = e.target.value;
//                   setSelectedResortId(newResortId);
//                   setPage(1);
//                   await loadRoomsForResort(newResortId);
//                 }}
//                 className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 hover:shadow-md"
//               >
//                 {resorts.map(r => (
//                   <option key={r.id} value={r.id}>
//                     {r.resort_name}
//                   </option>
//                 ))}
//               </select>
//             )}
//             </div>
//           </div>

//           <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-4`}>Rooms</h2>
//           {/* Rooms Section */}
//           <div className="flex-1 overflow-y-auto pr-2">
//             <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'md:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
//               {rooms.slice((page - 1) * pageSize, page * pageSize).map((room) => (
//                 <div key={room.id} onClick={() => handleRoomClick(room)} onDragOver={handleDragOver} onDragEnter={(e) => handleDragEnter(e, room.id)} onDragLeave={handleDragLeave} onDrop={(e) => handleDrop(e, room.id)} className={`bg-white rounded-lg shadow-sm border-2 overflow-hidden transition-all duration-200 cursor-pointer ${dragOverRoom === room.id ? 'border-blue-500 bg-blue-50 shadow-lg transform scale-105' : draggedGuest ? 'border-dashed border-gray-300 hover:border-blue-400' : 'border-gray-200 hover:shadow-md'}`}>
//                   {dragOverRoom === room.id && (
//                     <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-lg flex items-center justify-center z-10">
//                         <div className="bg-white rounded-full px-4 py-2 shadow-lg border-2 border-blue-500 flex items-center gap-2">
//                             <UserPlus className="w-5 h-5 text-blue-600" />
//                             <span className="text-sm font-semibold text-blue-800">Drop here to assign</span>
//                         </div>
//                     </div>
//                   )}
//                   <div className={`aspect-video bg-gray-100 relative ${isMobile ? 'aspect-[16/10]' : ''}`}>
//                     <img src={room.image} alt={`Room ${room.id}`} className="w-full h-full object-cover" />
//                     <div className="absolute top-3 right-3">
//                       {!room.available ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full shadow-sm">FULL</span>) : room.currentOccupants.length > 0 ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-amber-500 text-white rounded-full shadow-sm">PARTIAL</span>) : (<span className="inline-flex px-2 py-1 text-xs font-bold bg-green-500 text-white rounded-full shadow-sm">EMPTY</span>)}
//                     </div>
//                   </div>
//                   <div className={`${isMobile ? 'p-3' : 'p-4'}`}>
//                     <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
//                       <Bed className="w-4 h-4 text-gray-500" /> Room {room.roomNo}
//                     </h3>
//                     {room.isVerified && (<span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">Verified</span>)}
//                     <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
//                       <div className="flex items-center gap-1">
//                         <Users className="w-4 h-4" /> <span>{room.occupancy}/{room.capacity}</span>
//                       </div>
//                       <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-full">{room.type}</span>
//                     </div>
//                     {room.currentOccupants.length > 0 ? (
//                       <div className="flex items-center justify-between">
//                         <div className="flex -space-x-2">
//                           {room.currentOccupants.slice(0, 3).map((occupant, idx) => (<img key={idx} src={occupant.avatar} alt={occupant.name} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" title={occupant.name} />))}
//                           {room.currentOccupants.length > 3 && (<div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600 shadow-sm">+{room.currentOccupants.length - 3}</div>)}
//                         </div>
//                         <span className="text-xs text-gray-500 font-medium">{room.currentOccupants.length} guest{room.currentOccupants.length !== 1 ? 's' : ''}</span>
//                       </div>
//                     ) : (
//                       <div className="text-center py-3">
//                         <Users className="w-8 h-8 text-gray-300 mx-auto mb-1" />
//                         <p className="text-xs text-gray-400 font-medium">No guests assigned</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Unallocated Guests Sidebar */}
//         <div className={`${isMobile ? 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-h-96' : 'w-80 bg-white border-l border-gray-200'} ${isMobile ? 'p-4' : 'p-6'} flex flex-col h-full`}>
//           <div className="flex items-center justify-between mb-4">
//             <h2 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold text-gray-900`}>Unallocated Guests ({unallocatedGuests.length})</h2>
//           </div>
//           <div className="space-y-3 mb-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//               <input type="text" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-4 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`} />
//             </div>
//             <div className="flex space-x-2">
//               <div className="relative flex-1">
//                 <select value={rsvpFilter} onChange={(e) => setRsvpFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
//                   <option>RSVP</option> <option>Confirmed</option> <option>Pending</option> <option>Declined</option>
//                 </select>
//                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//               </div>
//               <div className="relative flex-1">
//                 <select value={sideFilter} onChange={(e) => setSideFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
//                   <option>Side</option> <option>Bride</option> <option>Groom</option> <option>Both</option>
//                 </select>
//                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//               </div>
//             </div>
//           </div>
//           <div className={`flex-1 overflow-y-auto space-y-2 pr-2 ${isMobile ? 'max-h-48' : ''}`}>
//             {filteredGuests.map((guest, index) => (
//               <div key={index} draggable={!isMobile} onClick={() => isMobile ? handleMobileGuestClick(guest) : null} onDragStart={(e) => !isMobile && handleDragStart(e, guest)} onDragEnd={handleDragEnd} className={`flex items-center justify-between p-3 border-2 rounded-lg transition-all duration-200 ${draggedGuest?.name === guest.name ? 'border-blue-500 bg-blue-50 opacity-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'} ${!isMobile ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer active:bg-gray-100'}`}>
//                 <div className="flex items-center space-x-3">
//                   <div className="relative">
//                     <div className={`${isMobile ? 'w-8 h-8' : 'w-10 h-10'} bg-gray-300 rounded-full overflow-hidden ring-2 ring-white shadow-sm`}>
//                       <img src={guest.avatar} alt={guest.name} className="w-full h-full object-cover" />
//                     </div>
//                     <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${guest.rsvp === 'Confirmed' ? 'bg-green-500' : guest.rsvp === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'}`} />
//                   </div>
//                   <div>
//                     <h4 className={`${isMobile ? 'text-sm' : 'text-sm'} font-semibold text-gray-900`}>{guest.name}</h4>
//                     <p className="text-xs text-gray-500">{guest.rsvp} • {guest.side}</p>
//                   </div>
//                 </div>
//                 <div className="text-xs text-gray-400 font-medium">{isMobile ? 'Tap' : 'Drag'}</div>
//               </div>
//             ))}
//             {filteredGuests.length === 0 && (
//               <div className="text-center py-8 text-gray-500">
//                 <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
//                 <p className={isMobile ? 'text-sm' : ''}>No guests found.</p>
//                 {unallocatedGuests.length === 0 && (<p className={`${isMobile ? 'text-sm' : ''} mt-2 text-green-600`}>🎉 All guests allocated!</p>)}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* --- MODALS --- */}
//       {isMobile && showMobileGuestModal && selectedGuestForMobile && (
//         <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
//           <div className="bg-white rounded-t-xl w-full max-h-[80vh] flex flex-col">
//             <div className="p-4 border-b border-gray-200">
//               <div className="flex items-center justify-between mb-3">
//                 <h3 className="text-lg font-semibold text-gray-900">Assign Guest to Room</h3>
//                 <button onClick={() => { setShowMobileGuestModal(false); setSelectedGuestForMobile(null); }} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
//               </div>
//               <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
//                 <img src={selectedGuestForMobile.avatar} alt={selectedGuestForMobile.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
//                 <div>
//                   <h4 className="font-semibold text-gray-900">{selectedGuestForMobile.name}</h4>
//                   <p className="text-sm text-gray-600">{selectedGuestForMobile.rsvp} • {selectedGuestForMobile.side}</p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex-1 overflow-y-auto p-4">
//               <h4 className="font-medium text-gray-900 mb-3">Select a room:</h4>
//               <div className="grid grid-cols-1 gap-3">
//                 {rooms.map((room) => (
//                   <button key={room.id} onClick={() => handleMobileRoomSelection(room)} className="flex items-center space-x-3 p-4 rounded-lg border-2 text-left transition-all border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer">
//                     <div className="w-16 h-12 bg-gray-200 rounded-md overflow-hidden">
//                       <img src={room.image} alt={`Room ${room.id}`} className="w-full h-full object-cover" />
//                     </div>
//                     <div className="flex-1">
//                       <div className="flex items-center justify-between mb-1">
//                         <h5 className="font-semibold text-gray-900">Room {room.roomNo}</h5>
//                         <span className={`text-xs font-bold px-2 py-1 rounded-full ${!room.available ? 'bg-red-100 text-red-700' : room.currentOccupants.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{room.occupancy}/{room.capacity}</span>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <span className="text-sm text-gray-600">{room.type}</span>
//                         {room.currentOccupants.length > 0 && (
//                           <div className="flex -space-x-1">
//                             {room.currentOccupants.slice(0, 2).map((occupant, idx) => (<img key={idx} src={occupant.avatar} alt={occupant.name} className="w-5 h-5 rounded-full border border-white" title={occupant.name} />))}
//                             {room.currentOccupants.length > 2 && (<div className="w-5 h-5 rounded-full bg-gray-300 border border-white flex items-center justify-center text-xs font-medium text-gray-600">+{room.currentOccupants.length - 2}</div>)}
//                           </div>
//                         )}
//                       </div>
//                       {room.currentOccupants.length >= room.capacity && (<p className="text-xs text-red-600 mt-1">Room is full</p>)}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {selectedRoom && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
//             <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
           
//             <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-gray-200">
//               <h2 className="text-xl font-semibold text-gray-900">Room {selectedRoom.roomNo}</h2>
//               <button onClick={closeRoomModal} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
//             </div>

//             <div className="flex-1 overflow-y-auto p-6">
//               <div className="flex flex-col md:flex-row md:gap-6">
               
//                 <div className="w-full md:w-1/2">
//                   <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden mb-4">
//                       <img src={selectedRoom.image} alt={`Room ${selectedRoom.id}`} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="bg-gray-50 rounded-lg p-4">
//                       <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Bed className="w-5 h-5 text-gray-600" />Room Information</h3>
//                       <div className="space-y-3">
//                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Type:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.type}</span></div>
//                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Capacity:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.capacity}</span></div>
//                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Occupancy:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.currentOccupants.length}/{selectedRoom.capacity}</span></div>
//                           <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Special Requirements:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.specialRequirements}</span></div>
//                           <div className="flex justify-between items-center">
//                             <span className="text-sm text-gray-600">Keys To:</span>
//                             <span className="text-sm font-semibold text-gray-900 truncate" title={selectedRoom.keysProvidedTo}>
//                                 {selectedRoom.keysProvidedTo || 'None'}
//                                 {selectedRoom.unlistedKeyHolder && selectedRoom.keysProvidedTo === selectedRoom.unlistedKeyHolder.name && <span className="text-gray-500 font-normal ml-1">(Unlisted)</span>}
//                             </span>
//                           </div>
//                       </div>
//                   </div>

//                   {/* ✅ SOLUTION 1: Unlisted Key Holder Info Block with refined logic */}
//                   {selectedRoom.unlistedKeyHolder && selectedRoom.keysProvidedTo === selectedRoom.unlistedKeyHolder.name && (
//                     <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
//                         <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
//                             <UserPlus className="w-5 h-5 text-blue-600" />
//                             Unlisted Key Holder Info
//                         </h3>
//                         <div className="space-y-3">
//                             <div className="flex justify-between items-center">
//                                 <span className="text-sm text-gray-600">Name:</span>
//                                 <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.name}</span>
//                             </div>
//                             <div className="flex justify-between items-center">
//                                 <span className="text-sm text-gray-600">Contact:</span>
//                                 <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.contact || 'N/A'}</span>
//                             </div>
//                             <div className="flex justify-between items-center">
//                                 <span className="text-sm text-gray-600">Verification:</span>
//                                 {selectedRoom.unlistedKeyHolder.idVerified ? (
//                                     <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">
//                                         <CheckCircle className="w-4 h-4" /> Verified
//                                     </span>
//                                 ) : (
//                                     <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
//                                         Not Verified
//                                     </span>
//                                 )}
//                             </div>
//                             {selectedRoom.unlistedKeyHolder.idDocumentUrl && (
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-sm text-gray-600">ID Document:</span>
//                                     <a 
//                                       href={`${API_BASE}${selectedRoom.unlistedKeyHolder.idDocumentUrl}`} 
//                                       target="_blank" 
//                                       rel="noopener noreferrer"
//                                       className="text-sm font-semibold text-blue-600 hover:underline"
//                                     >
//                                       View Document
//                                     </a>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                   )}

//                 </div>

//                 <div className="w-full mt-6 md:mt-0 md:w-1/2">
//                   <div className="bg-gray-50 rounded-lg p-4 mb-4">
//                       <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-gray-600" />Current Occupants ({selectedRoom.currentOccupants.length})</h3>
//                       {selectedRoom.currentOccupants.length > 0 ? (
//                           <div className="space-y-3">
//                               {selectedRoom.currentOccupants.map((occupant, index) => (
//                                   <div key={occupant.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
//                                       <div className="flex items-center space-x-3">
//                                           <img src={occupant.avatar} alt={occupant.name} className="w-10 h-10 rounded-full" />
//                                           <div>
//                                               <p className="text-sm font-semibold text-gray-900">{occupant.name}</p>
//                                               <p className="text-xs text-gray-500">{occupant.role}</p>
//                                           </div>
//                                       </div>
//                                       <div className="flex items-center gap-2">
//                                           {occupant.isVerified ? (
//                                               <div className="text-right">
//                                                   <span className="flex items-center justify-end gap-1 text-sm text-green-600 font-semibold"><CheckCircle className="h-5 w-5" />Verified</span>
//                                                   {occupant.idDocument && <p className="text-xs text-gray-500 mt-0.5 truncate" title={occupant.idDocument.name}>{occupant.idDocument.name}</p>}
//                                               </div>
//                                           ) : (
//                                               <button onClick={() => handleVerifyId(occupant)} className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100">Verify ID</button>
//                                           )}
//                                           <button onClick={() => removeOccupant(index)} className="px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100">Remove</button>
//                                       </div>
//                                   </div>
//                               ))}
//                           </div>
//                       ) : (<div className="text-center py-6 text-gray-500"><Users className="w-10 h-10 text-gray-300 mx-auto mb-2" /><p className="text-sm">No occupants assigned.</p></div>)}
//                   </div>
                 
//                   <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
//                       <h3 className="font-semibold text-gray-900 text-lg mb-4 flex items-center gap-2"><Plus className="w-5 h-5 text-blue-600" />Add Guest(s)</h3>
//                       {availableGuestsForSelection.length > 0 || guestsToAdd.length > 0 ? (
//                           <div className={`${isMobile ? 'space-y-3' : 'flex gap-3 items-start'}`}>
//                               <div className={`relative flex-1 ${isMobile && isGuestDropdownOpen ? "pb-60" : ""}`}>
//                                   <div onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)} className="flex flex-wrap items-center gap-2 p-2 min-h-[42px] w-full border border-gray-300 rounded-lg bg-white cursor-text focus-within:ring-2 focus-within:ring-indigo-500">
//                                       {guestsToAdd.map(guest => (
//                                           <div key={guest.name} className="flex items-center gap-1.5 bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded-full">
//                                               <img src={guest.avatar} className="w-4 h-4 rounded-full" alt={guest.name}/>
//                                               <span>{guest.name}</span>
//                                               <button onClick={e => { e.stopPropagation(); handleDeselectGuest(guest); }} className="text-blue-600 hover:text-blue-800"><X className="w-3 h-3" /></button>
//                                           </div>
//                                       ))}
//                                       {guestsToAdd.length === 0 && <span className="text-gray-400 text-sm ml-1">Select guests...</span>}
//                                   </div>
//                                   {isGuestDropdownOpen && (
//                                       <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 flex flex-col">
//                                           <div className="p-2 border-b border-gray-200">
//                                               <input type="text" placeholder="Search for a guest..." value={guestSearch} onChange={e => { e.stopPropagation(); setGuestSearch(e.target.value); }} onClick={e => e.stopPropagation()} className="w-full px-3 py-1.5 text-sm border-gray-200 rounded-md focus:ring-1 focus:ring-indigo-500" />
//                                           </div>
//                                           <div className="overflow-y-auto">
//                                               {filteredAvailableGuests.length > 0 ? filteredAvailableGuests.map(guest => (
//                                                   <div key={guest.name} onClick={() => handleSelectGuest(guest)} className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100">
//                                                       <img src={guest.avatar} alt={guest.name} className="w-8 h-8 rounded-full" />
//                                                       <div>
//                                                           <p className="font-semibold text-sm text-gray-800">{guest.name}</p>
//                                                           <p className="text-xs text-gray-500">{guest.side} • {guest.rsvp}</p>
//                                                       </div>
//                                                   </div>
//                                               )) : <div className="p-4 text-center text-sm text-gray-500">No matching guests found.</div>}
//                                           </div>
//                                       </div>
//                                   )}
//                               </div>
//                               <button onClick={addSelectedGuestsToRoom} disabled={guestsToAdd.length === 0} className={`${isMobile ? 'w-full py-3' : 'px-4 py-2'} bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all font-semibold text-sm flex items-center justify-center gap-2`}>
//                                   <Plus className="w-4 h-4" />Add {guestsToAdd.length > 0 ? `${guestsToAdd.length} Guest(s)` : 'Guest'}
//                               </button>
//                           </div>
//                       ) : (<div className="text-center py-4 text-sm font-semibold text-green-700">All guests are allocated! 🎉</div>)}
//                   </div>

//                   <div className="bg-gray-50 rounded-lg p-4 mt-4">
//                       <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">🔑 Key Management</h3>
//                       <div className="flex flex-col gap-2">
//                           <label htmlFor="key-provider" className="text-sm font-medium text-gray-700">Keys Provided To</label>
//                           <select 
//                             id="key-provider" 
//                             value={selectedRoom.keysProvidedTo || ""} 
//                             onChange={handleKeyProviderChange} 
//                             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
//                           >
//                               <option value="">Select a person...</option>
//                               {selectedRoom.currentOccupants.length > 0 && selectedRoom.currentOccupants.map((occupant) => (
//                                 <option key={occupant.id} value={occupant.name}>{occupant.name} (Occupant)</option>
//                               ))}
//                               <option value="Unlisted Guest">Unlisted Guest...</option>
//                           </select>
//                       </div>
//                   </div>
//                 </div>

//               </div>
//             </div>
           
//             <div className="flex-shrink-0 flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
//               <button onClick={closeRoomModal} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Close</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showUnlistedGuestModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
//           <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
//             <div className="p-6">
//               <h3 className="text-lg font-semibold text-gray-900">Unlisted Guest Information</h3>
//               <p className="text-sm text-gray-500 mt-1">Provide details for the person receiving the keys.</p>
//             </div>
//             <div className="p-6 pt-0 space-y-4">
//               <div>
//                 <label htmlFor="unlisted-name" className="text-sm font-medium text-gray-700">Full Name</label>
//                 <input id="unlisted-name" type="text" value={unlistedGuestInfo.name} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., John Doe" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
//               </div>
//               <div>
//                 <label htmlFor="unlisted-contact" className="text-sm font-medium text-gray-700">Contact Number</label>
//                 <input id="unlisted-contact" type="tel" value={unlistedGuestInfo.contact} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, contact: e.target.value }))} placeholder="e.g., 9876543210" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
//               </div>
//             </div>
//             <div className="px-6 pb-4">
//               <label className="text-sm font-medium text-gray-700">Verification</label>
//               <div className="mt-2 flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
//                   <div className="flex-1 min-w-0">
//                       <p className="text-sm font-medium text-gray-800">{unlistedGuestInfo.idVerified ? "ID Verified" : "Awaiting Verification"}</p>
//                       {unlistedGuestInfo.idDocument ? <p className="text-xs text-green-700 truncate" title={unlistedGuestInfo.idDocument.name}>{unlistedGuestInfo.idDocument.name}</p> : <p className="text-xs text-gray-500">No document uploaded.</p>}
//                   </div>
//                   <button onClick={() => fileInputRef.current?.click()} className="ml-4 px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-500" disabled={!unlistedGuestInfo.name.trim()}>
//                       {unlistedGuestInfo.idDocument ? 'Change' : 'Upload ID'}
//                   </button>
//               </div>
//             </div>
//             <div className="flex justify-end gap-3 p-4 bg-gray-50 rounded-b-xl border-t">
//               <button onClick={handleCancelUnlistedGuest} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
//               <button onClick={handleSaveUnlistedGuest} disabled={!unlistedGuestInfo.name.trim() || !unlistedGuestInfo.idVerified} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">Save Guest</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default withAuth(RoomAllocationPage);

"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from 'next/image'; // NEW: Import Next.js Image component
import { ChevronLeft, Search, ChevronDown, X, Plus, Users, Bed, UserPlus, CheckCircle } from "lucide-react";
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';

// --- TYPE DEFINITIONS ---

// Describes a guest object coming from the backend API
interface BackendGuestResponse {
  id: string;
  first_name: string;
  last_name: string;
  guest_category: string;
  rsvpStatus: string;
  side: string;
  accomodation_status?: string;
  accommodation_status?: string; // Handle potential variations
  isVerified?: boolean;
}

// Describes a room object coming from the backend API
interface BackendRoomResponse {
    id: string;
    roomNo: string;
    image: string;
    capacity: number;
    occupancy: number;
    available: boolean;
    type: string;
    specialRequirements: string;
    keysProvidedTo?: string;
    unlistedKeyHolder?: unlistedGuestInfo;
    isVerified?: boolean;
    currentOccupants: BackendGuestResponse[];
}

// Describes a resort object coming from the backend API
interface BackendResortResponse {
    id: string;
    resort_name: string;
    rooms?: BackendRoomResponse[];
}


type Guest = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rsvp: string;
  side: string;
  accommodationStatus?: string;
  isVerified?: boolean;
  idDocument?: File | null;
};

type Room = {
  id: string;
  roomNo: string;
  image: string;
  capacity: number;
  occupancy: number;
  available: boolean;
  type: string;
  specialRequirements: string;
  currentOccupants: Guest[];
  keysProvidedTo?: string;
  unlistedKeyHolder?: unlistedGuestInfo;
  isVerified?: boolean;
};

type unlistedGuestInfo = {
  name: string;
  contact: string;
  id: string;
  idVerified?: boolean;
  idDocument?: File | null;
  idDocumentUrl?: string;
};

// --- COMPONENT ---
const RoomAllocationPage = () => {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL ||  "http://localhost:5000";

  // --- AUTH & GLOBAL STATE ---
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  // --- STATE MANAGEMENT ---
  const [isLoading, setIsLoading] = useState(true);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [allEventGuests, setAllEventGuests] = useState<Guest[]>([]);
  const [unallocatedGuests, setUnallocatedGuests] = useState<Guest[]>([]);
  const [filteredGuests, setFilteredGuests] = useState<Guest[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [guestsToAdd, setGuestsToAdd] = useState<Guest[]>([]);
  const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
  const [guestSearch, setGuestSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [rsvpFilter, setRsvpFilter] = useState("RSVP");
  const [sideFilter, setSideFilter] = useState("Side");
  const [draggedGuest, setDraggedGuest] = useState<Guest | null>(null);
  const [dragOverRoom, setDragOverRoom] = useState<string | null>(null);
  const [resorts, setResorts] = useState<{ id: string; resort_name: string }[]>([]);
  const [selectedResortId, setSelectedResortId] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [pageSize] = useState<number>(9); // FIX: Removed unused setPageSize
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileGuestModal, setShowMobileGuestModal] = useState(false);
  const [selectedGuestForMobile, setSelectedGuestForMobile] = useState<Guest | null>(null);
  const [showUnlistedGuestModal, setShowUnlistedGuestModal] = useState(false);
  const [unlistedGuestInfo, setUnlistedGuestInfo] = useState<unlistedGuestInfo>({
    name: '',
    contact: '',
    id: '',
    idVerified: false,
    idDocument: null,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [verifyingGuest, setVerifyingGuest] = useState<Guest | null>(null);

  // --- EFFECTS ---

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // FIX: Wrapped in useCallback to satisfy dependency rules
  const getAuthHeaders = useCallback((isFormData = false) => {
    if (!session?.accessToken) return null;
    const headers: HeadersInit = {
        'Authorization': `Bearer ${session.accessToken}`
    };
    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }
    return headers;
  }, [session]);

  // FIX: Wrapped in useCallback to satisfy dependency rules
  const mapBackendRooms = useCallback((backendRooms: BackendRoomResponse[]): Room[] => {
    return backendRooms.map((r) => {
      const eventSpecificOccupancy = r.currentOccupants?.length || 0;
      return {
        id: r.id,
        roomNo: r.roomNo,
        image: r.image,
        capacity: r.capacity,
        occupancy: eventSpecificOccupancy,
        available: eventSpecificOccupancy < r.capacity,
        type: r.type,
        specialRequirements: r.specialRequirements,
        keysProvidedTo: r.keysProvidedTo ?? undefined,
        unlistedKeyHolder: r.unlistedKeyHolder ?? undefined,
        isVerified: Boolean(r.isVerified),
        currentOccupants: (r.currentOccupants || []).map((g: BackendGuestResponse) => ({
          id: g.id,
          name: `${g.first_name} ${g.last_name}`.trim(),
          role: g.guest_category || "Guest",
          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
          rsvp: g.rsvpStatus || "Pending",
          side: g.side || "",
          isVerified: Boolean(g.isVerified),
        })),
      };
    });
  }, []);
  
  // FIX: Wrapped in useCallback to satisfy dependency rules
  const loadRoomsForResort = useCallback(async (resortId: string, headers?: HeadersInit) => {
    const authHeaders = headers || getAuthHeaders();
    if (!authHeaders || !selectedEvent?.id) return;
    try {
      const res = await fetch(
        `${API_BASE}/api/room/by-resort/${resortId}?eventId=${selectedEvent.id}`,
        { headers: authHeaders }
      );
      if(!res.ok) throw new Error("Failed to fetch rooms");
      const data = await res.json();
      const mappedRooms = mapBackendRooms(Array.isArray(data) ? data : []);
      setRooms(mappedRooms);
      return mappedRooms;
    } catch (e) {
      console.error("Failed to load rooms for resort:", e);
      setRooms([]);
      return [];
    }
  }, [API_BASE, getAuthHeaders, mapBackendRooms, selectedEvent?.id]);


  useEffect(() => {
    const fetchInitialData = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);

      const authHeaders = getAuthHeaders();
      if (!authHeaders) {
          setIsLoading(false);
          return;
      }

      try {
        const [resortsRes, guestsRes] = await Promise.all([
          fetch(`${API_BASE}/api/resort/by-event/${selectedEvent.id}`, { headers: authHeaders }),
          fetch(`${API_BASE}/api/eventguest/by-event?eventId=${selectedEvent.id}`, { headers: authHeaders })
        ]);

        if (!resortsRes.ok) throw new Error('Failed to fetch resorts');
        if (!guestsRes.ok) throw new Error('Failed to fetch guests');

        const resortsData = await resortsRes.json();
        const guestsData = await guestsRes.json();
        
        const resortsResp: BackendResortResponse[] = Array.isArray(resortsData) ? resortsData : [];
        setResorts(resortsResp.map((r) => ({ id: r.id, resort_name: r.resort_name })));

        if (resortsResp.length > 0) {
            const firstResort = resortsResp[0];
            setSelectedResortId(firstResort.id);
            const initialRooms = firstResort.rooms ? mapBackendRooms(firstResort.rooms) : await loadRoomsForResort(firstResort.id, authHeaders) || [];
            setRooms(initialRooms);
        }

        const guests: BackendGuestResponse[] = guestsData.guests || [];
        const mappedGuests: Guest[] = guests.map((g) => ({
          id: g.id,
          name: `${g.first_name} ${g.last_name}`.trim(),
          role: g.guest_category || "Guest",
          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(`${g.first_name} ${g.last_name}`.trim()),
          rsvp: g.rsvpStatus || "Pending",
          side: g.side || "",
          accommodationStatus: g.accomodation_status || g.accommodation_status,
          isVerified: Boolean(g.isVerified),
        }));
        setAllEventGuests(mappedGuests);

      } catch (e) {
        console.error("Failed to fetch initial data:", e);
        setResorts([]);
        setRooms([]);
        setAllEventGuests([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  // FIX: Added missing dependencies
  }, [selectedEvent, session, API_BASE, getAuthHeaders, loadRoomsForResort, mapBackendRooms]);

  useEffect(() => {
    const occupantIds = new Set<string>();
    rooms.forEach(r => r.currentOccupants.forEach(o => occupantIds.add(o.id)));
    
    const unallocated = allEventGuests.filter(g => g.accommodationStatus !== 'Arranged' && !occupantIds.has(g.id));
    setUnallocatedGuests(unallocated);
  }, [rooms, allEventGuests]);


  useEffect(() => {
    let filtered = unallocatedGuests.filter(g =>
      g.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (rsvpFilter !== "RSVP") {
      filtered = filtered.filter(g => g.rsvp === rsvpFilter);
    }
    if (sideFilter !== "Side") {
      filtered = filtered.filter(g => g.side === sideFilter);
    }
    setFilteredGuests(filtered);
  }, [searchQuery, rsvpFilter, sideFilter, unallocatedGuests]);

  // --- API HELPER FUNCTIONS ---

  async function allocateGuestToRoom(roomId: string, guestId: string) {
    const headers = getAuthHeaders();
    if (!headers) throw new Error("Not authenticated");
    const response = await fetch(`${API_BASE}/api/room/allocate`, {
      method: "POST",
      headers,
      body: JSON.stringify({ roomId, guestId })
    });
    if (!response.ok) throw new Error("Failed to allocate guest");
  }

  async function removeGuestFromRoom(roomId: string, guestId: string) {
    const headers = getAuthHeaders();
    if (!headers) throw new Error("Not authenticated");
    const response = await fetch(`${API_BASE}/api/room/remove`, {
      method: "POST",
      headers,
      body: JSON.stringify({ roomId, guestId })
    });
      if (!response.ok) throw new Error("Failed to remove guest");
  }

  async function addGuestsToRoom(roomId: string, guestIds: string[]) {
    const headers = getAuthHeaders();
    if (!headers) throw new Error("Not authenticated");
    const response = await fetch(`${API_BASE}/api/room/add-guests`, {
      method: "POST",
      headers,
      body: JSON.stringify({ roomId, guestIds })
    });
    if (!response.ok) throw new Error("Failed to add guests");
  }
  
  async function setKeysProvider(roomId: string, keysProvidedTo?: string, unlistedGuest?: unlistedGuestInfo) {
    const headers = getAuthHeaders();
    if (!headers) throw new Error("Not authenticated");
    const response = await fetch(`${API_BASE}/api/room/keys-provider`, {
      method: "POST",
      headers,
      body: JSON.stringify({ roomId, keysProvidedTo, unlistedGuest })
    });
    if (!response.ok) throw new Error("Failed to set keys provider");
  }

  // --- HANDLERS ---
  const handleRoomClick = (room: Room) => setSelectedRoom(room);

  const closeRoomModal = () => {
    setSelectedRoom(null);
    setGuestsToAdd([]);
    setIsGuestDropdownOpen(false);
    setGuestSearch("");
  };

  const handleMobileGuestClick = (guest: Guest) => {
    setSelectedGuestForMobile(guest);
    setShowMobileGuestModal(true);
  };

  const handleMobileRoomSelection = async (room: Room) => {
    if (!selectedGuestForMobile) return;
    const guest = selectedGuestForMobile;
    const rollback = optimisticAddGuests(room.id, [guest]);
    setShowMobileGuestModal(false);
    setSelectedGuestForMobile(null);
    try {
      await allocateGuestToRoom(room.id, guest.id);
    } catch (e) {
      console.error(e);
      rollback();
      alert("Failed to allocate guest. Reverting.");
    }
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, guest: Guest) => {
    setDraggedGuest(guest);
    e.dataTransfer.setData("guestId", guest.id);
    e.dataTransfer.effectAllowed = "move";
    
    const dragImage = document.createElement('div');
    dragImage.innerHTML = `
      <div style="background: white; border: 2px solid #3b82f6; border-radius: 12px; padding: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 12px; min-width: 200px;">
        <img src="${guest.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
        <div>
          <div style="font-weight: 600; color: #1f2937; font-size: 14px;">${guest.name}</div>
          <div style="color: #6b7280; font-size: 12px;">${guest.side} • ${guest.rsvp}</div>
        </div>
      </div>
    `;
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 100, 40);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragEnd = () => {
    setDraggedGuest(null);
    setDragOverRoom(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
    e.preventDefault();
    setDragOverRoom(roomId);
  };
  
  const handleDragLeave = () => setDragOverRoom(null);
  
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>, roomId: string) => {
    e.preventDefault();
    setDragOverRoom(null);
    const guestId = e.dataTransfer.getData("guestId");
    if (!guestId) return;
    const guest = unallocatedGuests.find(g => g.id === guestId);
    if (!guest) return;
    const rollback = optimisticAddGuests(roomId, [guest]);
    setDraggedGuest(null);
    try {
      await allocateGuestToRoom(roomId, guestId);
    } catch (e) {
      console.error(e);
      rollback();
      alert("Failed to allocate guest. Reverting.");
    }
  };
  
  const removeOccupant = async (index: number) => {
    if (!selectedRoom) return;
    const occupant = selectedRoom.currentOccupants[index];
    if (!occupant) return;
    const rollback = optimisticRemoveGuest(selectedRoom.id, occupant);
    try {
      await removeGuestFromRoom(selectedRoom.id, occupant.id);
    } catch (e) {
      console.error(e);
      rollback();
      alert("Failed to remove guest. Reverting.");
    }
  };

  const addSelectedGuestsToRoom = async () => {
    if (guestsToAdd.length === 0 || !selectedRoom) return;
    const chosenGuests = [...guestsToAdd];
    const rollback = optimisticAddGuests(selectedRoom.id, chosenGuests);
    setGuestsToAdd([]);
    setIsGuestDropdownOpen(false);
    setGuestSearch("");
    try {
      await addGuestsToRoom(selectedRoom.id, chosenGuests.map(g => g.id));
    } catch (e: unknown) { // FIX: Use unknown for type safety
      console.error(e);
      rollback();
      alert((await extractErrorMessage(e)) || "Failed to add guests. Reverting.");
    }
  };

  const handleSelectGuest = (guest: Guest) => {
    setGuestsToAdd([...guestsToAdd, guest]);
    setGuestSearch("");
  };

  const handleDeselectGuest = (guestToRemove: Guest) => {
    setGuestsToAdd(guestsToAdd.filter(guest => guest.name !== guestToRemove.name));
  };

  const handleKeyProviderChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const personName = e.target.value;
    if (!selectedRoom) return;
    if (personName === "Unlisted Guest") {
      setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
      setShowUnlistedGuestModal(true);
    } else {
      const rollback = optimisticSetKeysProvider(selectedRoom.id, personName);
      try {
        await setKeysProvider(selectedRoom.id, personName);
      } catch (e) {
        console.error(e);
        rollback();
        alert("Failed to set keys provider. Reverting.");
      }
    }
  };

  const handleSaveUnlistedGuest = async () => {
    if (!unlistedGuestInfo.name.trim() || !selectedRoom) return;
    const formData = new FormData();
    formData.append('roomId', selectedRoom.id);
    formData.append('name', unlistedGuestInfo.name);
    formData.append('contact', unlistedGuestInfo.contact);
    formData.append('externalId', unlistedGuestInfo.id);
    formData.append('idVerified', String(unlistedGuestInfo.idVerified));
    if (unlistedGuestInfo.idDocument) {
      formData.append('idDocument', unlistedGuestInfo.idDocument);
    }
    
    const rollback = optimisticSetKeysProvider(selectedRoom.id, unlistedGuestInfo.name);

    try {
      const headers = getAuthHeaders(true); 
      if (!headers) throw new Error("Not authenticated");

      const response = await fetch(`${API_BASE}/api/room/keys-provider`, {
        method: "POST",
        headers,
        body: formData, 
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Failed to save unlisted guest: ${errText}`);
      }
      
      const updatedRooms = await loadRoomsForResort(selectedResortId);
      if (updatedRooms) {
          const newlyUpdatedRoom = updatedRooms.find(r => r.id === selectedRoom.id);
          if (newlyUpdatedRoom) {
              setSelectedRoom(newlyUpdatedRoom);
          }
      }

    } catch (e) {
      console.error(e);
      rollback();
      alert("Failed to save unlisted guest. Reverting.");
      return;
    }
    
    setShowUnlistedGuestModal(false);
    setUnlistedGuestInfo({ name: "", contact: "", id: "", idVerified: false, idDocument: null });
  };
  
  const handleCancelUnlistedGuest = () => {
    setShowUnlistedGuestModal(false);
    setUnlistedGuestInfo({ name: '', contact: '', id: '', idVerified: false, idDocument: null });
  };
  
  const handleVerifyId = (occupant: Guest) => {
    setVerifyingGuest(occupant);
    if (fileInputRef.current) {
      try { 
        // FIX: Replaced the type assertion '(fileInputRef.current as any).capture' 
        // with the type-safe 'setAttribute' method. This resolves the 'no-explicit-any' error.
        fileInputRef.current.setAttribute('capture', 'environment'); 
      } catch {}
      fileInputRef.current.click();
    }
  };
  
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      if (e.target) e.target.value = '';
      return;
    }

    if (showUnlistedGuestModal) {
      setUnlistedGuestInfo(prev => ({
        ...prev,
        idDocument: file,
        idVerified: true,
      }));
      if (e.target) e.target.value = '';
      return;
    }

    if (verifyingGuest) {
        const formData = new FormData();
        formData.append('idDocument', file);

        const prevSelected = selectedRoom;
        const prevRooms = rooms;
        if (selectedRoom) {
            const updatedOccupants = selectedRoom.currentOccupants.map(occ =>
                occ.id === verifyingGuest.id ? { ...occ, isVerified: true } : occ
            );
            const updatedRoom = { ...selectedRoom, currentOccupants: updatedOccupants };
            setSelectedRoom(updatedRoom);
            setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
        }

        const headers = getAuthHeaders(true);
        if (!headers) {
            alert('Authentication error.');
            setSelectedRoom(prevSelected);
            setRooms(prevRooms);
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/eventguest/verify/${verifyingGuest.id}`, {
                method: 'POST',
                headers,
                body: formData,
            });
            if (!response.ok) {
                throw new Error("Server failed to verify ID.");
            }
        } catch (err) {
            console.error(err);
            setSelectedRoom(prevSelected);
            setRooms(prevRooms);
            alert('Failed to verify ID. Reverting.');
        } finally {
            setVerifyingGuest(null);
            if (e.target) e.target.value = '';
        }
    }
  };

  // --- UTILS & HELPERS ---
  const availableGuestsForSelection = unallocatedGuests.filter(
    ug => !guestsToAdd.some(sg => sg.id === ug.id)
  );
  const filteredAvailableGuests = availableGuestsForSelection.filter(guest =>
    guest.name.toLowerCase().includes(guestSearch.toLowerCase())
  );

  function optimisticAddGuests(roomId: string, guests: Guest[]) {
    const prevRooms = rooms;
    const prevSelected = selectedRoom;
    const prevAllEventGuests = allEventGuests;

    const updatedRooms = rooms.map(r => {
      if (r.id !== roomId) return r;
      const newOccupants = [...r.currentOccupants, ...guests];
      return {
        ...r,
        currentOccupants: newOccupants,
        occupancy: newOccupants.length,
        available: newOccupants.length < r.capacity,
      };
    });
    setRooms(updatedRooms);

    if (selectedRoom && selectedRoom.id === roomId) {
      const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
      setSelectedRoom(sr);
    }
    
    const guestIdsToAdd = new Set(guests.map(g => g.id));
    setAllEventGuests(prev => prev.map(guest => 
      guestIdsToAdd.has(guest.id) 
        ? { ...guest, accommodationStatus: 'Arranged' } 
        : guest
    ));

    return () => {
      setRooms(prevRooms);
      setSelectedRoom(prevSelected);
      setAllEventGuests(prevAllEventGuests);
    };
  }

  function optimisticRemoveGuest(roomId: string, guest: Guest) {
    const prevRooms = rooms;
    const prevSelected = selectedRoom;
    const prevAllEventGuests = allEventGuests;

    const updatedRooms = rooms.map(r => {
      if (r.id !== roomId) return r;
      const newOccupants = r.currentOccupants.filter(o => o.id !== guest.id);
      return {
        ...r,
        currentOccupants: newOccupants,
        occupancy: newOccupants.length,
        available: true,
      };
    });
    setRooms(updatedRooms);
    if (selectedRoom && selectedRoom.id === roomId) {
      const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
      setSelectedRoom(sr);
    }
    
    setAllEventGuests(prev => prev.map(g => 
      g.id === guest.id 
        ? { ...guest, accommodationStatus: 'Not Arranged' } 
        : g
    ));

    return () => {
      setRooms(prevRooms);
      setSelectedRoom(prevSelected);
      setAllEventGuests(prevAllEventGuests);
    };
  }

  function optimisticSetKeysProvider(roomId: string, keysProvidedTo: string) {
    const prevRooms = rooms;
    const prevSelected = selectedRoom;
    const updatedRooms = rooms.map(r => r.id === roomId ? { ...r, keysProvidedTo } : r);
    setRooms(updatedRooms);
    if (selectedRoom && selectedRoom.id === roomId) {
      const sr = updatedRooms.find(r => r.id === roomId) || selectedRoom;
      setSelectedRoom(sr);
    }
    return () => {
      setRooms(prevRooms);
      setSelectedRoom(prevSelected);
    };
  }

  async function extractErrorMessage(e: unknown): Promise<string | null> { // FIX: Use unknown type
    try {
      if (e && typeof e === 'object' && 'response' in e) {
        const response = e.response as Response;
        if (typeof response.json === 'function') {
            const data = await response.json();
            return data?.details || data?.error || null;
        }
      }
      return null;
    } catch {
      return null;
    }
  }

  // --- RENDER LOGIC ---
  if (isLoading) {
      return (
          <div className="flex justify-center items-center min-h-screen" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
              <p className="text-lg text-gray-600">Loading Allocations...</p>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginLeft: !isMobile ? "var(--drawer-width, 240px)" : "0" }}>
      <div className={`${isMobile ? 'p-4' : 'p-6'} flex ${isMobile ? 'flex-col' : 'flex-row'} h-screen`}>
        {/* Main Content */}
        <div className={`${isMobile ? 'flex-1' : 'flex-1 pr-6'} flex flex-col`}>
          {/* Header */}
          <div className="flex items-center mb-6">
            <button className="mr-3 p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold text-gray-900`}>
              Room Allocation
            </h1>
            <div className="ml-auto flex items-center gap-2">
            {resorts.length > 0 && (
              <select
                value={selectedResortId}
                onChange={async (e) => {
                  const newResortId = e.target.value;
                  setSelectedResortId(newResortId);
                  setPage(1);
                  await loadRoomsForResort(newResortId);
                }}
                className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 hover:shadow-md"
              >
                {resorts.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.resort_name}
                  </option>
                ))}
              </select>
            )}
            </div>
          </div>

          <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-4`}>Rooms</h2>
          {/* Rooms Section */}
          <div className="flex-1 overflow-y-auto pr-2">
            <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'md:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
              {rooms.slice((page - 1) * pageSize, page * pageSize).map((room) => (
                <div key={room.id} onClick={() => handleRoomClick(room)} onDragOver={handleDragOver} onDragEnter={(e) => handleDragEnter(e, room.id)} onDragLeave={handleDragLeave} onDrop={(e) => handleDrop(e, room.id)} className={`bg-white rounded-lg shadow-sm border-2 overflow-hidden transition-all duration-200 cursor-pointer ${dragOverRoom === room.id ? 'border-blue-500 bg-blue-50 shadow-lg transform scale-105' : draggedGuest ? 'border-dashed border-gray-300 hover:border-blue-400' : 'border-gray-200 hover:shadow-md'}`}>
                  {dragOverRoom === room.id && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-lg flex items-center justify-center z-10">
                        <div className="bg-white rounded-full px-4 py-2 shadow-lg border-2 border-blue-500 flex items-center gap-2">
                            <UserPlus className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-800">Drop here to assign</span>
                        </div>
                    </div>
                  )}
                  <div className={`aspect-video bg-gray-100 relative ${isMobile ? 'aspect-[16/10]' : ''}`}>
                    {/* FIX: Replaced <img> with <Image> */}
                    <Image src={room.image || '/placeholder-image.png'} alt={`Room ${room.roomNo}`} fill style={{ objectFit: 'cover' }} onError={(e) => e.currentTarget.src = '/placeholder-image.png'}/>
                    <div className="absolute top-3 right-3">
                      {!room.available ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full shadow-sm">FULL</span>) : room.currentOccupants.length > 0 ? (<span className="inline-flex px-2 py-1 text-xs font-bold bg-amber-500 text-white rounded-full shadow-sm">PARTIAL</span>) : (<span className="inline-flex px-2 py-1 text-xs font-bold bg-green-500 text-white rounded-full shadow-sm">EMPTY</span>)}
                    </div>
                  </div>
                  <div className={`${isMobile ? 'p-3' : 'p-4'}`}>
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <Bed className="w-4 h-4 text-gray-500" /> Room {room.roomNo}
                    </h3>
                    {room.isVerified && (<span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">Verified</span>)}
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" /> <span>{room.occupancy}/{room.capacity}</span>
                      </div>
                      <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-full">{room.type}</span>
                    </div>
                    {room.currentOccupants.length > 0 ? (
                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {/* FIX: Replaced <img> with <Image> */}
                          {room.currentOccupants.slice(0, 3).map((occupant, idx) => (<Image key={idx} src={occupant.avatar} alt={occupant.name} width={32} height={32} className="rounded-full border-2 border-white shadow-sm" title={occupant.name} />))}
                          {room.currentOccupants.length > 3 && (<div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600 shadow-sm">+{room.currentOccupants.length - 3}</div>)}
                        </div>
                        <span className="text-xs text-gray-500 font-medium">{room.currentOccupants.length} guest{room.currentOccupants.length !== 1 ? 's' : ''}</span>
                      </div>
                    ) : (
                      <div className="text-center py-3">
                        <Users className="w-8 h-8 text-gray-300 mx-auto mb-1" />
                        <p className="text-xs text-gray-400 font-medium">No guests assigned</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unallocated Guests Sidebar */}
        <div className={`${isMobile ? 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-h-96' : 'w-80 bg-white border-l border-gray-200'} ${isMobile ? 'p-4' : 'p-6'} flex flex-col h-full`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold text-gray-900`}>Unallocated Guests ({unallocatedGuests.length})</h2>
          </div>
          <div className="space-y-3 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-4 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`} />
            </div>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <select value={rsvpFilter} onChange={(e) => setRsvpFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <option>RSVP</option> <option>Confirmed</option> <option>Pending</option> <option>Declined</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <div className="relative flex-1">
                <select value={sideFilter} onChange={(e) => setSideFilter(e.target.value)} className={`w-full px-3 ${isMobile ? 'py-2 text-sm' : 'py-2'} border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <option>Side</option> <option>Bride</option> <option>Groom</option> <option>Both</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className={`flex-1 overflow-y-auto space-y-2 pr-2 ${isMobile ? 'max-h-48' : ''}`}>
            {filteredGuests.map((guest, index) => (
              <div key={index} draggable={!isMobile} onClick={() => isMobile ? handleMobileGuestClick(guest) : null} onDragStart={(e) => !isMobile && handleDragStart(e, guest)} onDragEnd={handleDragEnd} className={`flex items-center justify-between p-3 border-2 rounded-lg transition-all duration-200 ${draggedGuest?.name === guest.name ? 'border-blue-500 bg-blue-50 opacity-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'} ${!isMobile ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer active:bg-gray-100'}`}>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className={`${isMobile ? 'w-8 h-8' : 'w-10 h-10'} bg-gray-300 rounded-full overflow-hidden ring-2 ring-white shadow-sm relative`}>
                      {/* FIX: Replaced <img> with <Image> */}
                      <Image src={guest.avatar} alt={guest.name} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${guest.rsvp === 'Confirmed' ? 'bg-green-500' : guest.rsvp === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                  </div>
                  <div>
                    <h4 className={`${isMobile ? 'text-sm' : 'text-sm'} font-semibold text-gray-900`}>{guest.name}</h4>
                    <p className="text-xs text-gray-500">{guest.rsvp} • {guest.side}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-400 font-medium">{isMobile ? 'Tap' : 'Drag'}</div>
              </div>
            ))}
            {filteredGuests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className={isMobile ? 'text-sm' : ''}>No guests found.</p>
                {unallocatedGuests.length === 0 && (<p className={`${isMobile ? 'text-sm' : ''} mt-2 text-green-600`}>🎉 All guests allocated!</p>)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}
      {isMobile && showMobileGuestModal && selectedGuestForMobile && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-xl w-full max-h-[80vh] flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">Assign Guest to Room</h3>
                <button onClick={() => { setShowMobileGuestModal(false); setSelectedGuestForMobile(null); }} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                {/* FIX: Replaced <img> with <Image> */}
                <Image src={selectedGuestForMobile.avatar} alt={selectedGuestForMobile.name} width={48} height={48} className="rounded-full border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-semibold text-gray-900">{selectedGuestForMobile.name}</h4>
                  <p className="text-sm text-gray-600">{selectedGuestForMobile.rsvp} • {selectedGuestForMobile.side}</p>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <h4 className="font-medium text-gray-900 mb-3">Select a room:</h4>
              <div className="grid grid-cols-1 gap-3">
                {rooms.map((room) => (
                  <button key={room.id} onClick={() => handleMobileRoomSelection(room)} className="flex items-center space-x-3 p-4 rounded-lg border-2 text-left transition-all border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer">
                    <div className="w-16 h-12 bg-gray-200 rounded-md overflow-hidden relative">
                      {/* FIX: Replaced <img> with <Image> */}
                      <Image src={room.image || '/placeholder-image.png'} alt={`Room ${room.roomNo}`} fill style={{ objectFit: 'cover' }} onError={(e) => e.currentTarget.src = '/placeholder-image.png'} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="font-semibold text-gray-900">Room {room.roomNo}</h5>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${!room.available ? 'bg-red-100 text-red-700' : room.currentOccupants.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{room.occupancy}/{room.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{room.type}</span>
                        {room.currentOccupants.length > 0 && (
                          <div className="flex -space-x-1">
                            {/* FIX: Replaced <img> with <Image> */}
                            {room.currentOccupants.slice(0, 2).map((occupant, idx) => (<Image key={idx} src={occupant.avatar} alt={occupant.name} width={20} height={20} className="rounded-full border border-white" title={occupant.name} />))}
                            {room.currentOccupants.length > 2 && (<div className="w-5 h-5 rounded-full bg-gray-300 border border-white flex items-center justify-center text-xs font-medium text-gray-600">+{room.currentOccupants.length - 2}</div>)}
                          </div>
                        )}
                      </div>
                      {room.currentOccupants.length >= room.capacity && (<p className="text-xs text-red-600 mt-1">Room is full</p>)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
            
            <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Room {selectedRoom.roomNo}</h2>
              <button onClick={closeRoomModal} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex flex-col md:flex-row md:gap-6">
                
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
                      {/* FIX: Replaced <img> with <Image> */}
                      <Image src={selectedRoom.image || '/placeholder-image.png'} alt={`Room ${selectedRoom.id}`} fill style={{ objectFit: 'cover' }} onError={(e) => e.currentTarget.src = '/placeholder-image.png'} />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Bed className="w-5 h-5 text-gray-600" />Room Information</h3>
                      <div className="space-y-3">
                          <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Type:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.type}</span></div>
                          <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Capacity:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.capacity}</span></div>
                          <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Occupancy:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.currentOccupants.length}/{selectedRoom.capacity}</span></div>
                          <div className="flex justify-between items-center"><span className="text-sm text-gray-600">Special Requirements:</span><span className="text-sm font-semibold text-gray-900">{selectedRoom.specialRequirements}</span></div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Keys To:</span>
                              <span className="text-sm font-semibold text-gray-900 truncate" title={selectedRoom.keysProvidedTo}>
                                  {selectedRoom.keysProvidedTo || 'None'}
                                  {selectedRoom.unlistedKeyHolder && selectedRoom.keysProvidedTo === selectedRoom.unlistedKeyHolder.name && <span className="text-gray-500 font-normal ml-1">(Unlisted)</span>}
                              </span>
                          </div>
                      </div>
                  </div>

                  {selectedRoom.unlistedKeyHolder && selectedRoom.keysProvidedTo === selectedRoom.unlistedKeyHolder.name && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <UserPlus className="w-5 h-5 text-blue-600" />
                            Unlisted Key Holder Info
                        </h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Name:</span>
                                <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Contact:</span>
                                <span className="text-sm font-semibold text-gray-900">{selectedRoom.unlistedKeyHolder.contact || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Verification:</span>
                                {selectedRoom.unlistedKeyHolder.idVerified ? (
                                    <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                                        <CheckCircle className="w-4 h-4" /> Verified
                                    </span>
                                ) : (
                                    <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
                                        Not Verified
                                    </span>
                                )}
                            </div>
                            {selectedRoom.unlistedKeyHolder.idDocumentUrl && (
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">ID Document:</span>
                                    <a 
                                      href={`${API_BASE}${selectedRoom.unlistedKeyHolder.idDocumentUrl}`} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-sm font-semibold text-blue-600 hover:underline"
                                    >
                                      View Document
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                  )}

                </div>

                <div className="w-full mt-6 md:mt-0 md:w-1/2">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-gray-600" />Current Occupants ({selectedRoom.currentOccupants.length})</h3>
                      {selectedRoom.currentOccupants.length > 0 ? (
                          <div className="space-y-3">
                              {selectedRoom.currentOccupants.map((occupant, index) => (
                                  <div key={occupant.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                                      <div className="flex items-center space-x-3">
                                          {/* FIX: Replaced <img> with <Image> */}
                                          <Image src={occupant.avatar} alt={occupant.name} width={40} height={40} className="rounded-full" />
                                          <div>
                                              <p className="text-sm font-semibold text-gray-900">{occupant.name}</p>
                                              <p className="text-xs text-gray-500">{occupant.role}</p>
                                          </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                          {occupant.isVerified ? (
                                              <div className="text-right">
                                                  <span className="flex items-center justify-end gap-1 text-sm text-green-600 font-semibold"><CheckCircle className="h-5 w-5" />Verified</span>
                                                  {occupant.idDocument && <p className="text-xs text-gray-500 mt-0.5 truncate" title={occupant.idDocument.name}>{occupant.idDocument.name}</p>}
                                              </div>
                                          ) : (
                                              <button onClick={() => handleVerifyId(occupant)} className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100">Verify ID</button>
                                          )}
                                          <button onClick={() => removeOccupant(index)} className="px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100">Remove</button>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      ) : (<div className="text-center py-6 text-gray-500"><Users className="w-10 h-10 text-gray-300 mx-auto mb-2" /><p className="text-sm">No occupants assigned.</p></div>)}
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
                      <h3 className="font-semibold text-gray-900 text-lg mb-4 flex items-center gap-2"><Plus className="w-5 h-5 text-blue-600" />Add Guest(s)</h3>
                      {availableGuestsForSelection.length > 0 || guestsToAdd.length > 0 ? (
                          <div className={`${isMobile ? 'space-y-3' : 'flex gap-3 items-start'}`}>
                              <div className={`relative flex-1 ${isMobile && isGuestDropdownOpen ? "pb-60" : ""}`}>
                                  <div onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)} className="flex flex-wrap items-center gap-2 p-2 min-h-[42px] w-full border border-gray-300 rounded-lg bg-white cursor-text focus-within:ring-2 focus-within:ring-indigo-500">
                                      {guestsToAdd.map(guest => (
                                          <div key={guest.name} className="flex items-center gap-1.5 bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded-full">
                                              {/* FIX: Replaced <img> with <Image> */}
                                              <Image src={guest.avatar} className="w-4 h-4 rounded-full" alt={guest.name} width={16} height={16}/>
                                              <span>{guest.name}</span>
                                              <button onClick={e => { e.stopPropagation(); handleDeselectGuest(guest); }} className="text-blue-600 hover:text-blue-800"><X className="w-3 h-3" /></button>
                                          </div>
                                      ))}
                                      {guestsToAdd.length === 0 && <span className="text-gray-400 text-sm ml-1">Select guests...</span>}
                                  </div>
                                  {isGuestDropdownOpen && (
                                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 flex flex-col">
                                          <div className="p-2 border-b border-gray-200">
                                              <input type="text" placeholder="Search for a guest..." value={guestSearch} onChange={e => { e.stopPropagation(); setGuestSearch(e.target.value); }} onClick={e => e.stopPropagation()} className="w-full px-3 py-1.5 text-sm border-gray-200 rounded-md focus:ring-1 focus:ring-indigo-500" />
                                          </div>
                                          <div className="overflow-y-auto">
                                              {filteredAvailableGuests.length > 0 ? filteredAvailableGuests.map(guest => (
                                                  <div key={guest.name} onClick={() => handleSelectGuest(guest)} className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100">
                                                      {/* FIX: Replaced <img> with <Image> */}
                                                      <Image src={guest.avatar} alt={guest.name} className="w-8 h-8 rounded-full" width={32} height={32} />
                                                      <div>
                                                          <p className="font-semibold text-sm text-gray-800">{guest.name}</p>
                                                          <p className="text-xs text-gray-500">{guest.side} • {guest.rsvp}</p>
                                                      </div>
                                                  </div>
                                              )) : <div className="p-4 text-center text-sm text-gray-500">No matching guests found.</div>}
                                          </div>
                                      </div>
                                  )}
                              </div>
                              <button onClick={addSelectedGuestsToRoom} disabled={guestsToAdd.length === 0} className={`${isMobile ? 'w-full py-3' : 'px-4 py-2'} bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all font-semibold text-sm flex items-center justify-center gap-2`}>
                                  <Plus className="w-4 h-4" />Add {guestsToAdd.length > 0 ? `${guestsToAdd.length} Guest(s)` : 'Guest'}
                              </button>
                          </div>
                      ) : (<div className="text-center py-4 text-sm font-semibold text-green-700">All guests are allocated! 🎉</div>)}
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mt-4">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">🔑 Key Management</h3>
                      <div className="flex flex-col gap-2">
                          <label htmlFor="key-provider" className="text-sm font-medium text-gray-700">Keys Provided To</label>
                          <select 
                            id="key-provider" 
                            value={selectedRoom.keysProvidedTo || ""} 
                            onChange={handleKeyProviderChange} 
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                          >
                              <option value="">Select a person...</option>
                              {selectedRoom.currentOccupants.length > 0 && selectedRoom.currentOccupants.map((occupant) => (
                                <option key={occupant.id} value={occupant.name}>{occupant.name} (Occupant)</option>
                              ))}
                              <option value="Unlisted Guest">Unlisted Guest...</option>
                          </select>
                      </div>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="flex-shrink-0 flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
              <button onClick={closeRoomModal} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Close</button>
            </div>
          </div>
        </div>
      )}

      {showUnlistedGuestModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900">Unlisted Guest Information</h3>
              <p className="text-sm text-gray-500 mt-1">Provide details for the person receiving the keys.</p>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div>
                <label htmlFor="unlisted-name" className="text-sm font-medium text-gray-700">Full Name</label>
                <input id="unlisted-name" type="text" value={unlistedGuestInfo.name} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., John Doe" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label htmlFor="unlisted-contact" className="text-sm font-medium text-gray-700">Contact Number</label>
                <input id="unlisted-contact" type="tel" value={unlistedGuestInfo.contact} onChange={e => setUnlistedGuestInfo(prev => ({ ...prev, contact: e.target.value }))} placeholder="e.g., 9876543210" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div className="px-6 pb-4">
              <label className="text-sm font-medium text-gray-700">Verification</label>
              <div className="mt-2 flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                  <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800">{unlistedGuestInfo.idVerified ? "ID Verified" : "Awaiting Verification"}</p>
                      {unlistedGuestInfo.idDocument ? <p className="text-xs text-green-700 truncate" title={unlistedGuestInfo.idDocument.name}>{unlistedGuestInfo.idDocument.name}</p> : <p className="text-xs text-gray-500">No document uploaded.</p>}
                  </div>
                  <button onClick={() => fileInputRef.current?.click()} className="ml-4 px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-500" disabled={!unlistedGuestInfo.name.trim()}>
                      {unlistedGuestInfo.idDocument ? 'Change' : 'Upload ID'}
                  </button>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-4 bg-gray-50 rounded-b-xl border-t">
              <button onClick={handleCancelUnlistedGuest} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleSaveUnlistedGuest} disabled={!unlistedGuestInfo.name.trim() || !unlistedGuestInfo.idVerified} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">Save Guest</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default withAuth(RoomAllocationPage);
