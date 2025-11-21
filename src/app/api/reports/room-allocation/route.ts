// // app/api/reports/room-allocation/route.ts
// import ExcelJS from 'exceljs';
// import { NextRequest, NextResponse } from "next/server";
// import { launchBrowser, API_BASE_URL } from "@/lib/report-utils";

// export const dynamic = 'force-dynamic';

// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const eventId = searchParams.get('eventId');
//     const accessToken = searchParams.get('accessToken');
//     const exportPdf = searchParams.get('exportPdf') === 'true';
//     const exportExcel = searchParams.get('exportExcel') === 'true';

//     if (!eventId || !accessToken) {
//       return new NextResponse("Missing eventId or accessToken", { status: 400 });
//     }
//     if (!exportPdf && !exportExcel) {
//       return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
//     }

//     let filename = `room_allocation_report`;

//     // 1. Fetch Resorts
//     const resortsResponse = await fetch(`${API_BASE_URL}/api/resort/by-event/${eventId}`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${accessToken}`,
//       },
//     });

//     if (!resortsResponse.ok) {
//       return new NextResponse(`Failed to fetch resorts`, { status: resortsResponse.status });
//     }

//     const rawResortsData = await resortsResponse.json();

//     // 2. Fetch Rooms
//     const resortsData = await Promise.all(
//       rawResortsData.map(async (resort: any) => {
//           try {
//               const roomsResponse = await fetch(`${API_BASE_URL}/api/room/by-resort/${resort.id}?eventId=${eventId}`, {
//                   method: "GET",
//                   headers: {
//                       "Content-Type": "application/json",
//                       "Authorization": `Bearer ${accessToken}`,
//                   },
//               });

//               if (roomsResponse.ok) {
//                   const roomsData = await roomsResponse.json();
//                   return { ...resort, rooms: roomsData }; 
//               } else {
//                   return { ...resort, rooms: [] };
//               }
//           } catch (err) {
//               return { ...resort, rooms: [] };
//           }
//       })
//     );

//     // --- Excel Export ---
//     if (exportExcel) {
//       const workbook = new ExcelJS.Workbook();
//       const worksheet = workbook.addWorksheet('Room Allocation');

//       worksheet.columns = [
//         { header: 'Resort Name', key: 'resortName', width: 30 },
//         { header: 'Room No', key: 'roomNo', width: 15 },
//         { header: 'Type', key: 'type', width: 15 },
//         { header: 'Capacity', key: 'capacity', width: 10 },
//         { header: 'Occupants', key: 'occupants', width: 40 },
//         { header: 'Keys Provided To', key: 'keysProvidedTo', width: 30 },
//       ];
      
//       resortsData.forEach((resort: any) => {
//           if (resort.rooms && resort.rooms.length > 0) {
//               resort.rooms.forEach((room: any) => {
//                   const occupants = room.currentOccupants && room.currentOccupants.length > 0
//                       ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join(', ')
//                       : 'No occupants';
//                   const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

//                   worksheet.addRow({
//                       resortName: resort.resort_name,
//                       roomNo: room.roomNo,
//                       type: room.type,
//                       capacity: room.capacity,
//                       occupants: occupants,
//                       keysProvidedTo: keysProvider,
//                   });
//               });
//           }
//       });

//       const buffer = await workbook.xlsx.writeBuffer();
//       return new NextResponse(buffer as any, {
//           headers: {
//             'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//             'Content-Disposition': `attachment; filename="${filename}.xlsx"`,
//           },
//       });
//     }

//     // --- PDF Export ---
//     if (exportPdf) {
//       let roomAllocationHtml = `
//         <!DOCTYPE html>
//         <html>
//         <head>
//             <title>Room Allocation Report</title>
//             <style>
//                 body { font-family: Arial, sans-serif; margin: 20px; }
//                 h1 { color: #333; text-align: center; }
//                 h2 { color: #555; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
//                 table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; }
//                 th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
//                 th { background-color: #f2f2f2; }
//                 .no-rooms { font-style: italic; color: #777; }
//             </style>
//         </head>
//         <body>
//             <h1>Room Allocation Report</h1>
//       `;
      
//       resortsData.forEach((resort: any) => {
//         roomAllocationHtml += `<h2>Resort: ${resort.resort_name}</h2>`;
//         if (resort.rooms && resort.rooms.length > 0) {
//           roomAllocationHtml += `
//               <table>
//                   <thead>
//                       <tr>
//                           <th>Room No</th>
//                           <th>Type</th>
//                           <th>Capacity</th>
//                           <th>Occupants</th>
//                           <th>Keys Provided To</th>
//                       </tr>
//                   </thead>
//                   <tbody>
//           `;
//           resort.rooms.forEach((room: any) => {
//             const occupants = room.currentOccupants && room.currentOccupants.length > 0
//               ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join('<br>')
//               : 'No occupants';
//             const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

//             roomAllocationHtml += `
//               <tr>
//                   <td>${room.roomNo}</td>
//                   <td>${room.type}</td>
//                   <td>${room.capacity}</td>
//                   <td>${occupants}</td>
//                   <td>${keysProvider}</td>
//               </tr>
//             `;
//           });
//           roomAllocationHtml += `</tbody></table>`;
//         } else {
//           roomAllocationHtml += `<p class="no-rooms">No rooms found or allocated for this resort.</p>`;
//         }
//       });
      
//       roomAllocationHtml += `</body></html>`;

//       const browser = await launchBrowser();
//       const page = await browser.newPage();
//       await page.setContent(roomAllocationHtml, { waitUntil: 'networkidle0' });
//       const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
//       await browser.close();

//       return new NextResponse(Buffer.from(pdfBytes), {
//         headers: {
//           "Content-Type": "application/pdf",
//           "Content-Disposition": `attachment; filename="${filename}.pdf"`,
//         },
//       });
//     }

//     return new NextResponse("Bad Request", { status: 400 });

//   } catch (error: any) {
//     console.error("Error:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

// app/api/reports/room-allocation/route.ts
import ExcelJS from 'exceljs';
import { NextRequest, NextResponse } from "next/server";
import { launchBrowser, API_BASE_URL } from "@/lib/report-utils";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId');
    const accessToken = searchParams.get('accessToken');
    const exportPdf = searchParams.get('exportPdf') === 'true';
    const exportExcel = searchParams.get('exportExcel') === 'true';
    const guestSideSelection = searchParams.get('guestSideSelection') || 'combined';

    if (!eventId || !accessToken) {
      return new NextResponse("Missing eventId or accessToken", { status: 400 });
    }
    if (!exportPdf && !exportExcel) {
      return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
    }

    let filename = `room_allocation_report_${guestSideSelection}`;

    // 1. Fetch Resorts
    const resortsResponse = await fetch(`${API_BASE_URL}/api/resort/by-event/${eventId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
    });

    if (!resortsResponse.ok) {
      return new NextResponse(`Failed to fetch resorts`, { status: resortsResponse.status });
    }

    const rawResortsData = await resortsResponse.json();

    // 2. Fetch Rooms and apply filtering immediately
    const resortsData = await Promise.all(
      rawResortsData.map(async (resort: any) => {
          try {
              const roomsResponse = await fetch(`${API_BASE_URL}/api/room/by-resort/${resort.id}?eventId=${eventId}`, {
                  method: "GET",
                  headers: {
                      "Content-Type": "application/json",
                      "Authorization": `Bearer ${accessToken}`,
                  },
              });

              if (roomsResponse.ok) {
                  const roomsData = await roomsResponse.json();
                  
                  // --- FILTERING LOGIC ---
                  const filteredRooms = roomsData.filter((room: any) => {
                    const occupants = room.currentOccupants || [];

                    // Rule 1: Remove unoccupied rooms
                    if (occupants.length === 0) return false;

                    // Rule 2: Side selection logic
                    if (guestSideSelection === 'combined') return true;

                    if (guestSideSelection === 'bride') {
                        // Keep room if it contains AT LEAST ONE bride guest
                        // This naturally removes "All Groom" rooms
                        return occupants.some((g: any) => g.side && g.side.toLowerCase() === 'bride');
                    }

                    if (guestSideSelection === 'groom') {
                        // Keep room if it contains AT LEAST ONE groom guest
                        // This naturally removes "All Bride" rooms
                        return occupants.some((g: any) => g.side && g.side.toLowerCase() === 'groom');
                    }

                    return true;
                  });

                  return { ...resort, rooms: filteredRooms }; 
              } else {
                  return { ...resort, rooms: [] };
              }
          } catch (err) {
              return { ...resort, rooms: [] };
          }
      })
    );

    // Filter out resorts that ended up with 0 rooms after the filtering above
    // This ensures the report doesn't show empty headers for resorts with no relevant guests
    const finalResortsData = resortsData.filter((r: any) => r.rooms.length > 0);


    // --- Excel Export ---
    if (exportExcel) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Room Allocation');

      worksheet.columns = [
        { header: 'Resort Name', key: 'resortName', width: 30 },
        { header: 'Room No', key: 'roomNo', width: 15 },
        { header: 'Type', key: 'type', width: 15 },
        { header: 'Capacity', key: 'capacity', width: 10 },
        { header: 'Occupants', key: 'occupants', width: 50 },
        { header: 'Keys Provided To', key: 'keysProvidedTo', width: 30 },
      ];
      
      finalResortsData.forEach((resort: any) => {
          resort.rooms.forEach((room: any) => {
              const occupants = room.currentOccupants.map((guest: any) => {
                  const sideLabel = guest.side ? ` (${guest.side.charAt(0).toUpperCase() + guest.side.slice(1)})` : '';
                  return `${guest.first_name || ''} ${guest.last_name || ''}${sideLabel}`;
              }).join(', ');
              
              const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

              worksheet.addRow({
                  resortName: resort.resort_name,
                  roomNo: room.roomNo,
                  type: room.type,
                  capacity: room.capacity,
                  occupants: occupants,
                  keysProvidedTo: keysProvider,
              });
          });
      });

      const buffer = await workbook.xlsx.writeBuffer();
      return new NextResponse(buffer as any, {
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': `attachment; filename="${filename}.xlsx"`,
          },
      });
    }

    // --- PDF Export ---
    if (exportPdf) {
      let roomAllocationHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Room Allocation Report - ${guestSideSelection.toUpperCase()}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #333; text-align: center; text-transform: capitalize; }
                h2 { color: #555; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; font-size: 18px; }
                table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; font-size: 12px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
                th { background-color: #f2f2f2; }
                .occupant-list { list-style-type: none; padding: 0; margin: 0; }
                .occupant-list li { margin-bottom: 2px; }
                .side-tag { font-size: 0.85em; color: #666; }
                .no-rooms { font-style: italic; color: #777; text-align: center; margin-top: 50px;}
            </style>
        </head>
        <body>
            <h1>Room Allocation Report (${guestSideSelection})</h1>
      `;
      
      if (finalResortsData.length === 0) {
          roomAllocationHtml += `<p class="no-rooms">No occupied rooms found for the selected criteria.</p>`;
      } else {
          finalResortsData.forEach((resort: any) => {
            roomAllocationHtml += `<h2>Resort: ${resort.resort_name}</h2>`;
            roomAllocationHtml += `
                <table>
                    <thead>
                        <tr>
                            <th style="width: 10%">Room No</th>
                            <th style="width: 15%">Type</th>
                            <th style="width: 10%">Capacity</th>
                            <th style="width: 45%">Occupants</th>
                            <th style="width: 20%">Keys Provided To</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            resort.rooms.forEach((room: any) => {
                const occupantsList = room.currentOccupants.map((guest: any) => {
                    const sideLabel = guest.side ? `<span class="side-tag">(${guest.side.charAt(0).toUpperCase() + guest.side.slice(1)})</span>` : '';
                    return `<li>${guest.first_name || ''} ${guest.last_name || ''} ${sideLabel}</li>`;
                }).join('');

                const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

                roomAllocationHtml += `
                    <tr>
                        <td>${room.roomNo}</td>
                        <td>${room.type}</td>
                        <td>${room.capacity}</td>
                        <td><ul class="occupant-list">${occupantsList}</ul></td>
                        <td>${keysProvider}</td>
                    </tr>
                `;
            });
            roomAllocationHtml += `</tbody></table>`;
          });
      }
      
      roomAllocationHtml += `</body></html>`;

      const browser = await launchBrowser();
      const page = await browser.newPage();
      await page.setContent(roomAllocationHtml, { waitUntil: 'networkidle0' });
      const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
      await browser.close();

      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}.pdf"`,
        },
      });
    }

    return new NextResponse("Bad Request", { status: 400 });

  } catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}