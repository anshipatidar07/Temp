 


// import ExcelJS from 'exceljs';
// import { NextRequest, NextResponse } from "next/server";
// import chromium from "@sparticuz/chromium";
// import puppeteer from "puppeteer-core";

// export const dynamic = 'force-dynamic';

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

// // --- HELPER FUNCTION TO LAUNCH BROWSER ---
// // This handles the logic for Local (Windows/Mac) vs Production (Vercel/AWS)
// // --- HELPER FUNCTION TO LAUNCH BROWSER ---
// async function launchBrowser() {
//   let executablePath;

//   if (process.env.NODE_ENV === 'development') {
//     // Local Development Path
//     executablePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; 
//   } else {
//     // Production Path
//     executablePath = await chromium.executablePath();
//   }

//   return puppeteer.launch({
//     args: chromium.args,
//     // CAST TO 'any' TO FIX TYPESCRIPT ERRORS:
//     defaultViewport: (chromium as any).defaultViewport,
//     executablePath: executablePath,
//     headless: (chromium as any).headless,
//     // Optional: If you use fonts in production later
//     // ignoreHTTPSErrors: true, 
//   });
// }
// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const eventId = searchParams.get('eventId');
//     const accessToken = searchParams.get('accessToken');
//     const reportType = searchParams.get('reportType');
//     const exportPdf = searchParams.get('exportPdf') === 'true';
//     const exportExcel = searchParams.get('exportExcel') === 'true';
//     const showRsvpStatus = searchParams.get('showRsvpStatus') === 'true';
//     const showGender = searchParams.get('showGender') === 'true';
//     const showGuestSide = searchParams.get('showGuestSide') === 'true';
//     const showTransports = searchParams.get('showTransports') === 'true';

//     if (!eventId || !accessToken || !reportType) {
//       return new NextResponse("Missing eventId, accessToken, or reportType", { status: 400 });
//     }

//     if (!exportPdf && !exportExcel) {
//       return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
//     }

//     let filename = `${reportType.replace(/([A-Z])/g, '-$1').toLowerCase()}_report`;

//     // ------------------- Guest List Report -------------------
//     if (reportType === 'guestList') {
//        const guestsResponse = await fetch(`${API_BASE_URL}/api/eventguest/event/${eventId}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${accessToken}`,
//         },
//       });

//       if (!guestsResponse.ok) {
//         const errorText = await guestsResponse.text();
//         console.error("Failed to fetch guest list:", errorText);
//         return new NextResponse(`Failed to fetch guest list: ${guestsResponse.statusText}`, { status: guestsResponse.status });
//       }

//       const { guests: guestsData }: { guests: any[] } = await guestsResponse.json();

//       // --- Excel export ---
//       if (exportExcel) {
//         const workbook = new ExcelJS.Workbook();
//         const worksheet = workbook.addWorksheet('Guest List');

//         const columns: any[] = [
//           { header: 'Name', key: 'name', width: 30 },
//           { header: 'Phone', key: 'phoneNo', width: 15 },
//         ];
//         if (showRsvpStatus) columns.push({ header: 'RSVP Status', key: 'rsvpStatus', width: 15 });
//         if (showGender) columns.push({ header: 'Gender', key: 'gender', width: 10 });
//         if (showGuestSide) columns.push({ header: 'Guest Side', key: 'guestSide', width: 15 });
//         if (showTransports) columns.push({ header: 'Transports', key: 'transports', width: 40 });

//         worksheet.columns = columns;

//         guestsData.forEach(guest => {
//           const transportsDisplay = guest.transports?.length
//             ? guest.transports.map((t: any) => `${t.transportMode || ''}${t.transportId ? ':' + t.transportId : ''}`).join(', ')
//             : 'N/A';

//           worksheet.addRow({
//             name: `${guest.first_name || ''} ${guest.last_name || ''}`,
//             phoneNo: guest.phoneNo || '',
//             rsvpStatus: showRsvpStatus ? guest.rsvpStatus || 'Pending' : undefined,
//             gender: showGender ? guest.gender || '' : undefined,
//             guestSide: showGuestSide ? guest.side || '' : undefined,
//             transports: showTransports ? transportsDisplay : undefined,
//           });
//         });

//         const buffer = await workbook.xlsx.writeBuffer();
//         filename += '.xlsx';
//         return new NextResponse(buffer, {
//           headers: {
//             'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//             'Content-Disposition': `attachment; filename="${filename}"`,
//           },
//         });
//       }

//       // --- PDF export ---
//       if (exportPdf) {
//         let guestListHtml = `
//           <!DOCTYPE html>
//           <html>
//           <head>
//             <title>Guest List Report</title>
//             <style>
//               body { font-family: Arial, sans-serif; margin: 20px; }
//               h1 { text-align: center; }
//               table { width: 100%; border-collapse: collapse; margin-top: 20px; }
//               th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
//               th { background-color: #f2f2f2; }
//               .status-confirmed { color: green; font-weight: bold; }
//               .status-declined { color: red; font-weight: bold; }
//               .status-pending { color: orange; font-weight: bold; }
//             </style>
//           </head>
//           <body>
//             <h1>Guest List Report</h1>
//             <table>
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Phone</th>
//                   ${showRsvpStatus ? '<th>RSVP Status</th>' : ''}
//                   ${showGender ? '<th>Gender</th>' : ''}
//                   ${showGuestSide ? '<th>Guest Side</th>' : ''}
//                   ${showTransports ? '<th>Transports</th>' : ''}
//                 </tr>
//               </thead>
//               <tbody>
//         `;
//         guestsData.forEach(guest => {
//           const rsvpStatusClass = `status-${guest.rsvpStatus ? guest.rsvpStatus.toLowerCase() : 'pending'}`;
//           const transportsDisplay = guest.transports?.length
//             ? guest.transports.map((t: any) => `${t.transportMode || ''} ${t.transportId ? ':' + t.transportId : ''}`).join('<br>')
//             : 'N/A';

//           guestListHtml += `
//             <tr>
//               <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
//               <td>${guest.phoneNo || ''}</td>
//               ${showRsvpStatus ? `<td class="${rsvpStatusClass}">${guest.rsvpStatus || 'Pending'}</td>` : ''}
//               ${showGender ? `<td>${guest.gender || ''}</td>` : ''}
//               ${showGuestSide ? `<td>${guest.side || ''}</td>` : ''}
//               ${showTransports ? `<td>${transportsDisplay}</td>` : ''}
//             </tr>
//           `;
//         });
//         guestListHtml += `</tbody></table></body></html>`;

//         // *** FIX APPLIED HERE ***
//         const browser = await launchBrowser();
        
//         const page = await browser.newPage();
//         await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
//         const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
//         await browser.close();

//         filename += '.pdf';
//         return new NextResponse(Buffer.from(pdfBytes), {
//           headers: {
//             "Content-Type": "application/pdf",
//             "Content-Disposition": `attachment; filename="${filename}"`,
//           },
//         });
//       }
//     }

//     // ------------------- Transportation Report -------------------
//     else if (reportType === 'transportationSchedules') {
//       console.log(`Fetching transports for event: ${eventId}`);
//       const transportResponse = await fetch(`${API_BASE_URL}/api/transport/event/${eventId}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${accessToken}`,
//         },
//       });

//       if (!transportResponse.ok) {
//         const errorText = await transportResponse.text();
//         console.error("Failed to fetch transports:", errorText);
//         return new NextResponse(`Failed to fetch transports: ${transportResponse.statusText}`, { status: transportResponse.status });
//       }

//       const transportData = await transportResponse.json();
   
//       const cabTransports = transportData.filter((t: any) => t.transportMode === 'cab');

//       if (exportExcel) {
//         const workbook = new ExcelJS.Workbook();
//         const worksheet = workbook.addWorksheet('Transportation Schedules');

//         worksheet.columns = [
//           { header: 'Guest Name', key: 'guestName', width: 30 },
//           { header: 'Phone', key: 'phoneNo', width: 15 },
//           { header: 'Pickup Point', key: 'pickupPoint', width: 25 },
//           { header: 'Drop Point', key: 'dropPoint', width: 25 },
//           { header: 'Pickup Date', key: 'pickupDate', width: 15 },
//           { header: 'Pickup Time', key: 'pickupTime', width: 15 },
//           { header: 'Vehicle Assigned', key: 'vehicleId', width: 20 },
//         ];

//         cabTransports.forEach((transport: any) => {
//           const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
//           const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
          
//           if (transport.guests && transport.guests.length > 0) {
//             transport.guests.forEach((guest: any) => {
//               worksheet.addRow({
//                 guestName: `${guest.first_name || ''} ${guest.last_name || ''}`,
//                 phoneNo: guest.phoneNo || 'N/A',
//                 pickupPoint: transport.pickupPoint || 'N/A',
//                 dropPoint: transport.dropPoint || 'N/A',
//                 pickupDate: pickupDate,
//                 pickupTime: pickupTime,
//                 vehicleId: transport.transportId || 'N/A',
//               });
//             });
//           } else {
//             worksheet.addRow({
//               guestName: 'No guests assigned',
//               phoneNo: 'N/A',
//               pickupPoint: transport.pickupPoint || 'N/A',
//               dropPoint: transport.dropPoint || 'N/A',
//               pickupDate: pickupDate,
//               pickupTime: pickupTime,
//               vehicleId: transport.transportId || 'N/A',
//             });
//           }
//         });

//         const buffer = await workbook.xlsx.writeBuffer();
//         filename += '.xlsx';

//         return new NextResponse(buffer, {
//           headers: {
//             'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//             'Content-Disposition': `attachment; filename="${filename}"`,
//           },
//         });
//       }

//       if (exportPdf) {
//         let transportationHtml = `
//           <!DOCTYPE html>
//           <html>
//           <head>
//               <title>Transportation Report</title>
//               <style>
//                   body { font-family: Arial, sans-serif; margin: 20px; }
//                   h1 { color: #333; text-align: center; }
//                   table { width: 100%; border-collapse: collapse; margin-top: 20px; }
//                   th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
//                   th { background-color: #f2f2f2; }
//               </style>
//           </head>
//           <body>
//               <h1>Transportation Report</h1>
//               <table>
//                   <thead>
//                       <tr>
//                           <th>Guest Name</th>
//                           <th>Phone</th>
//                           <th>Pickup Point</th>
//                           <th>Drop Point</th>
//                           <th>Pickup Date</th>
//                           <th>Pickup Time</th>
//                           <th>Vehicle Assigned</th>
//                       </tr>
//                   </thead>
//                   <tbody>
//           `;
//           cabTransports.forEach((transport: any) => {
//             const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
//             const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
//             if (transport.guests && transport.guests.length > 0) {
//               transport.guests.forEach((guest: any) => {
//                 transportationHtml += `
//                   <tr>
//                       <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
//                       <td>${guest.phoneNo || 'N/A'}</td>
//                       <td>${transport.pickupPoint || 'N/A'}</td>
//                       <td>${transport.dropPoint || 'N/A'}</td>
//                       <td>${pickupDate}</td>
//                       <td>${pickupTime}</td>
//                       <td>${transport.transportId || 'N/A'}</td>
//                   </tr>
//                 `;
//               });
//             } else {
//               transportationHtml += `
//                   <tr>
//                       <td>No guests assigned</td>
//                       <td>N/A</td>
//                       <td>${transport.pickupPoint || 'N/A'}</td>
//                       <td>${transport.dropPoint || 'N/A'}</td>
//                       <td>${pickupDate}</td>
//                       <td>${pickupTime}</td>
//                       <td>${transport.transportId || 'N/A'}</td>
//                   </tr>
//               `;
//             }
//           });
//           transportationHtml += `
//                   </tbody>
//               </table>
//           </body>
//           </html>
//           `;

//         // *** FIX APPLIED HERE ***
//         const browser = await launchBrowser();

//         const page = await browser.newPage();
//         await page.setContent(transportationHtml, { waitUntil: 'networkidle0' });
//         const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
//         await browser.close();
//         filename += '.pdf';

//         return new NextResponse(Buffer.from(pdfBytes), {
//           headers: {
//             "Content-Type": "application/pdf",
//             "Content-Disposition": `attachment; filename="${filename}"`,
//           },
//         });
//       }
//     }

//     // ------------------- Room Allocation Report -------------------
//     else if (reportType === 'roomAllocation') {
//       const resortsResponse = await fetch(`${API_BASE_URL}/api/resort/by-event/${eventId}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${accessToken}`,
//         },
//       });

//       if (!resortsResponse.ok) {
//         const errorText = await resortsResponse.text();
//         console.error("Failed to fetch resorts for room allocation:", errorText);
//         return new NextResponse(`Failed to fetch resorts: ${resortsResponse.statusText}`, { status: resortsResponse.status });
//       }

//       const resortsData = await resortsResponse.json();

//       // console.log("resort data is: ",resortsData);
//       if (exportExcel) {
//         const workbook = new ExcelJS.Workbook();
//         const worksheet = workbook.addWorksheet('Room Allocation');

//         worksheet.columns = [
//           { header: 'Resort Name', key: 'resortName', width: 30 },
//           { header: 'Room No', key: 'roomNo', width: 15 },
//           { header: 'Type', key: 'type', width: 15 },
//           { header: 'Capacity', key: 'capacity', width: 10 },
//           { header: 'Occupants', key: 'occupants', width: 40 },
//           { header: 'Keys Provided To', key: 'keysProvidedTo', width: 30 },
//         ];
        
//         resortsData.forEach((resort: any) => {
//             if (resort.rooms && resort.rooms.length > 0) {
//                 resort.rooms.forEach((room: any) => {
//                     const occupants = room.currentOccupants && room.currentOccupants.length > 0
//                         ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join(', ')
//                         : 'No occupants';
//                     const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

//                     worksheet.addRow({
//                         resortName: resort.resort_name,
//                         roomNo: room.roomNo,
//                         type: room.type,
//                         capacity: room.capacity,
//                         occupants: occupants,
//                         keysProvidedTo: keysProvider,
//                     });
//                 });
//             }
//         });

//         const buffer = await workbook.xlsx.writeBuffer();
//         filename += '.xlsx';

//         return new NextResponse(buffer, {
//             headers: {
//                 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//                 'Content-Disposition': `attachment; filename="${filename}"`,
//             },
//         });
//       }

//       if (exportPdf) {
//         let roomAllocationHtml = `
//           <!DOCTYPE html>
//           <html>
//           <head>
//               <title>Room Allocation Report</title>
//               <style>
//                   body { font-family: Arial, sans-serif; margin: 20px; }
//                   h1 { color: #333; text-align: center; }
//                   h2 { color: #555; margin-top: 30px; }
//                   table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; }
//                   th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
//                   th { background-color: #f2f2f2; }
//                   .room-info { font-weight: bold; }
//               </style>
//           </head>
//           <body>
//               <h1>Room Allocation Report</h1>
//           `;
//           resortsData.forEach((resort: any) => {
//             roomAllocationHtml += `<h2>Resort: ${resort.resort_name}</h2>`;
//             if (resort.rooms && resort.rooms.length > 0) {
//               roomAllocationHtml += `
//                   <table>
//                       <thead>
//                           <tr>
//                               <th>Room No</th>
//                               <th>Type</th>
//                               <th>Capacity</th>
//                               <th>Occupants</th>
//                               <th>Keys Provided To</th>
//                           </tr>
//                       </thead>
//                       <tbody>
//               `;
//               resort.rooms.forEach((room: any) => {
//                 const occupants = room.currentOccupants && room.currentOccupants.length > 0
//                   ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join('<br>')
//                   : 'No occupants';
//                 const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

//                 roomAllocationHtml += `
//                   <tr>
//                       <td>${room.roomNo}</td>
//                       <td>${room.type}</td>
//                       <td>${room.capacity}</td>
//                       <td>${occupants}</td>
//                       <td>${keysProvider}</td>
//                   </tr>
//                 `;
//               });
//               roomAllocationHtml += `
//                       </tbody>
//                   </table>
//               `;
//             } else {
//               roomAllocationHtml += `<p>No rooms allocated for this resort.</p>`;
//             }
//           });
//           roomAllocationHtml += `
//               </body>
//               </html>
//           `;

//         filename = `room_allocation_report.pdf`;

//         // *** FIX APPLIED HERE ***
//         const browser = await launchBrowser();

//         const page = await browser.newPage();
//         await page.setContent(roomAllocationHtml, { waitUntil: 'networkidle0' });
//         const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
//         await browser.close();

//         return new NextResponse(Buffer.from(pdfBytes), {
//           headers: {
//             "Content-Type": "application/pdf",
//             "Content-Disposition": `attachment; filename="${filename}"`,
//           },
//         });
//       }
//     }

//     else {
//       return new NextResponse("Invalid or unsupported reportType", { status: 400 });
//     }
//   } catch (error: any) {
//     console.error("An unexpected error occurred:", error);
//     return NextResponse.json(
//       { error: error.message, stack: error.stack },
//       { status: 500 }
//     );
//   }
// }

import ExcelJS from 'exceljs';
import { NextRequest, NextResponse } from "next/server";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const dynamic = 'force-dynamic';

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

// --- HELPER FUNCTION TO LAUNCH BROWSER ---
async function launchBrowser() {
  let executablePath;

  if (process.env.NODE_ENV === 'development') {
    executablePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; 
  } else {
    executablePath = await chromium.executablePath();
  }

  return puppeteer.launch({
    args: chromium.args,
    defaultViewport: (chromium as any).defaultViewport,
    executablePath: executablePath,
    headless: (chromium as any).headless,
  });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId');
    const accessToken = searchParams.get('accessToken');
    const reportType = searchParams.get('reportType');
    const exportPdf = searchParams.get('exportPdf') === 'true';
    const exportExcel = searchParams.get('exportExcel') === 'true';
        const showRsvpStatus = searchParams.get('showRsvpStatus') === 'true';
    const showGender = searchParams.get('showGender') === 'true';
    const showGuestSide = searchParams.get('showGuestSide') === 'true';
    const showTransports = searchParams.get('showTransports') === 'true';
    
    // ... (Other params: showRsvpStatus, etc.) ...

    if (!eventId || !accessToken || !reportType) {
      return new NextResponse("Missing eventId, accessToken, or reportType", { status: 400 });
    }

    if (!exportPdf && !exportExcel) {
      return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
    }

    let filename = `${reportType.replace(/([A-Z])/g, '-$1').toLowerCase()}_report`;

    // ------------------- Guest List Report -------------------
       if (reportType === 'guestList') {
       const guestsResponse = await fetch(`${API_BASE_URL}/api/eventguest/event/${eventId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
        },
      });

      if (!guestsResponse.ok) {
        const errorText = await guestsResponse.text();
        console.error("Failed to fetch guest list:", errorText);
        return new NextResponse(`Failed to fetch guest list: ${guestsResponse.statusText}`, { status: guestsResponse.status });
      }

      const { guests: guestsData }: { guests: any[] } = await guestsResponse.json();

      // --- Excel export ---
      if (exportExcel) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Guest List');

        const columns: any[] = [
          { header: 'Name', key: 'name', width: 30 },
          { header: 'Phone', key: 'phoneNo', width: 15 },
        ];
        if (showRsvpStatus) columns.push({ header: 'RSVP Status', key: 'rsvpStatus', width: 15 });
        if (showGender) columns.push({ header: 'Gender', key: 'gender', width: 10 });
        if (showGuestSide) columns.push({ header: 'Guest Side', key: 'guestSide', width: 15 });
        if (showTransports) columns.push({ header: 'Transports', key: 'transports', width: 40 });

        worksheet.columns = columns;

        guestsData.forEach(guest => {
          const transportsDisplay = guest.transports?.length
            ? guest.transports.map((t: any) => `${t.transportMode || ''}${t.transportId ? ':' + t.transportId : ''}`).join(', ')
            : 'N/A';

          worksheet.addRow({
            name: `${guest.first_name || ''} ${guest.last_name || ''}`,
            phoneNo: guest.phoneNo || '',
            rsvpStatus: showRsvpStatus ? guest.rsvpStatus || 'Pending' : undefined,
            gender: showGender ? guest.gender || '' : undefined,
            guestSide: showGuestSide ? guest.side || '' : undefined,
            transports: showTransports ? transportsDisplay : undefined,
          });
        });

        const buffer = await workbook.xlsx.writeBuffer();
        filename += '.xlsx';
        return new NextResponse(buffer, {
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': `attachment; filename="${filename}"`,
          },
        });
      }

      // --- PDF export ---
      if (exportPdf) {
        let guestListHtml = `
          <!DOCTYPE html>
          <html>
          <head>
            <title>Guest List Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { text-align: center; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
              .status-confirmed { color: green; font-weight: bold; }
              .status-declined { color: red; font-weight: bold; }
              .status-pending { color: orange; font-weight: bold; }
            </style>
          </head>
          <body>
            <h1>Guest List Report</h1>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  ${showRsvpStatus ? '<th>RSVP Status</th>' : ''}
                  ${showGender ? '<th>Gender</th>' : ''}
                  ${showGuestSide ? '<th>Guest Side</th>' : ''}
                  ${showTransports ? '<th>Transports</th>' : ''}
                </tr>
              </thead>
              <tbody>
        `;
        guestsData.forEach(guest => {
          const rsvpStatusClass = `status-${guest.rsvpStatus ? guest.rsvpStatus.toLowerCase() : 'pending'}`;
          const transportsDisplay = guest.transports?.length
            ? guest.transports.map((t: any) => `${t.transportMode || ''} ${t.transportId ? ':' + t.transportId : ''}`).join('<br>')
            : 'N/A';

          guestListHtml += `
            <tr>
              <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
              <td>${guest.phoneNo || ''}</td>
              ${showRsvpStatus ? `<td class="${rsvpStatusClass}">${guest.rsvpStatus || 'Pending'}</td>` : ''}
              ${showGender ? `<td>${guest.gender || ''}</td>` : ''}
              ${showGuestSide ? `<td>${guest.side || ''}</td>` : ''}
              ${showTransports ? `<td>${transportsDisplay}</td>` : ''}
            </tr>
          `;
        });
        guestListHtml += `</tbody></table></body></html>`;

        // *** FIX APPLIED HERE ***
        const browser = await launchBrowser();
        
        const page = await browser.newPage();
        await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
        const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
        await browser.close();

        filename += '.pdf';
        return new NextResponse(Buffer.from(pdfBytes), {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${filename}"`,
          },
        });
      }
    }

    // ------------------- Transportation Report -------------------
       else if (reportType === 'transportationSchedules') {
      // console.log(`Fetching transports for event: ${eventId}`);
      const transportResponse = await fetch(`${API_BASE_URL}/api/transport/event/${eventId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
        },
      });

      if (!transportResponse.ok) {
        const errorText = await transportResponse.text();
        console.error("Failed to fetch transports:", errorText);
        return new NextResponse(`Failed to fetch transports: ${transportResponse.statusText}`, { status: transportResponse.status });
      }

      const transportData = await transportResponse.json();
   
      const cabTransports = transportData.filter((t: any) => t.transportMode === 'cab');

      if (exportExcel) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Transportation Schedules');

        worksheet.columns = [
          { header: 'Guest Name', key: 'guestName', width: 30 },
          { header: 'Phone', key: 'phoneNo', width: 15 },
          { header: 'Pickup Point', key: 'pickupPoint', width: 25 },
          { header: 'Drop Point', key: 'dropPoint', width: 25 },
          { header: 'Pickup Date', key: 'pickupDate', width: 15 },
          { header: 'Pickup Time', key: 'pickupTime', width: 15 },
          { header: 'Vehicle Assigned', key: 'vehicleId', width: 20 },
        ];

        cabTransports.forEach((transport: any) => {
          const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
          const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
          
          if (transport.guests && transport.guests.length > 0) {
            transport.guests.forEach((guest: any) => {
              worksheet.addRow({
                guestName: `${guest.first_name || ''} ${guest.last_name || ''}`,
                phoneNo: guest.phoneNo || 'N/A',
                pickupPoint: transport.pickupPoint || 'N/A',
                dropPoint: transport.dropPoint || 'N/A',
                pickupDate: pickupDate,
                pickupTime: pickupTime,
                vehicleId: transport.transportId || 'N/A',
              });
            });
          } else {
            worksheet.addRow({
              guestName: 'No guests assigned',
              phoneNo: 'N/A',
              pickupPoint: transport.pickupPoint || 'N/A',
              dropPoint: transport.dropPoint || 'N/A',
              pickupDate: pickupDate,
              pickupTime: pickupTime,
              vehicleId: transport.transportId || 'N/A',
            });
          }
        });

        const buffer = await workbook.xlsx.writeBuffer();
        filename += '.xlsx';

        return new NextResponse(buffer, {
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': `attachment; filename="${filename}"`,
          },
        });
      }

      if (exportPdf) {
        let transportationHtml = `
          <!DOCTYPE html>
          <html>
          <head>
              <title>Transportation Report</title>
              <style>
                  body { font-family: Arial, sans-serif; margin: 20px; }
                  h1 { color: #333; text-align: center; }
                  table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
                  th { background-color: #f2f2f2; }
              </style>
          </head>
          <body>
              <h1>Transportation Report</h1>
              <table>
                  <thead>
                      <tr>
                          <th>Guest Name</th>
                          <th>Phone</th>
                          <th>Pickup Point</th>
                          <th>Drop Point</th>
                          <th>Pickup Date</th>
                          <th>Pickup Time</th>
                          <th>Vehicle Assigned</th>
                      </tr>
                  </thead>
                  <tbody>
          `;
          cabTransports.forEach((transport: any) => {
            const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
            const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
            if (transport.guests && transport.guests.length > 0) {
              transport.guests.forEach((guest: any) => {
                transportationHtml += `
                  <tr>
                      <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
                      <td>${guest.phoneNo || 'N/A'}</td>
                      <td>${transport.pickupPoint || 'N/A'}</td>
                      <td>${transport.dropPoint || 'N/A'}</td>
                      <td>${pickupDate}</td>
                      <td>${pickupTime}</td>
                      <td>${transport.transportId || 'N/A'}</td>
                  </tr>
                `;
              });
            } else {
              transportationHtml += `
                  <tr>
                      <td>No guests assigned</td>
                      <td>N/A</td>
                      <td>${transport.pickupPoint || 'N/A'}</td>
                      <td>${transport.dropPoint || 'N/A'}</td>
                      <td>${pickupDate}</td>
                      <td>${pickupTime}</td>
                      <td>${transport.transportId || 'N/A'}</td>
                  </tr>
              `;
            }
          });
          transportationHtml += `
                  </tbody>
              </table>
          </body>
          </html>
          `;

        // *** FIX APPLIED HERE ***
        const browser = await launchBrowser();

        const page = await browser.newPage();
        await page.setContent(transportationHtml, { waitUntil: 'networkidle0' });
        const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
        await browser.close();
        filename += '.pdf';

        return new NextResponse(Buffer.from(pdfBytes), {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${filename}"`,
          },
        });
      }
    }

    // ------------------- Room Allocation Report -------------------
    else if (reportType === 'roomAllocation') {
      
      // 1. Fetch Resorts associated with the Event
      const resortsResponse = await fetch(`${API_BASE_URL}/api/resort/by-event/${eventId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
        },
      });

      if (!resortsResponse.ok) {
        const errorText = await resortsResponse.text();
        console.error("Failed to fetch resorts:", errorText);
        return new NextResponse(`Failed to fetch resorts: ${resortsResponse.statusText}`, { status: resortsResponse.status });
      }

      const rawResortsData = await resortsResponse.json();

      // 2. Iterate over each resort and fetch specific Room details
      // We use Promise.all to fetch rooms for all resorts in parallel for better performance
      const resortsData = await Promise.all(
        rawResortsData.map(async (resort: any) => {
            try {
                // Calling the API that uses handleGetRoomsByResort
                // Ensure your route is correct. Based on controller: /api/room/resort/:resortId?eventId=...
                const roomsResponse = await fetch(`${API_BASE_URL}/api/room/by-resort/${resort.id}?eventId=${eventId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${accessToken}`,
                    },
                });

                if (roomsResponse.ok) {
                    const roomsData = await roomsResponse.json();
                    // Attach the fetched rooms to the resort object
                    return { ...resort, rooms: roomsData }; 
                } else {
                    console.warn(`Failed to fetch rooms for resort ${resort.id}`);
                    return { ...resort, rooms: [] }; // Fallback to empty rooms
                }
            } catch (err) {
                console.error(`Error fetching rooms for resort ${resort.id}`, err);
                return { ...resort, rooms: [] };
            }
        })
      );

      // console.log("Final Aggregated Data:", JSON.stringify(resortsData, null, 2));

      // --- Excel Export Logic (Using aggregated resortsData) ---
      if (exportExcel) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Room Allocation');

        worksheet.columns = [
          { header: 'Resort Name', key: 'resortName', width: 30 },
          { header: 'Room No', key: 'roomNo', width: 15 },
          { header: 'Type', key: 'type', width: 15 },
          { header: 'Capacity', key: 'capacity', width: 10 },
          { header: 'Occupants', key: 'occupants', width: 40 },
          { header: 'Keys Provided To', key: 'keysProvidedTo', width: 30 },
        ];
        
        resortsData.forEach((resort: any) => {
            if (resort.rooms && resort.rooms.length > 0) {
                resort.rooms.forEach((room: any) => {
                    const occupants = room.currentOccupants && room.currentOccupants.length > 0
                        ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join(', ')
                        : 'No occupants';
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
            }
        });

        const buffer = await workbook.xlsx.writeBuffer();
        filename += '.xlsx';

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition': `attachment; filename="${filename}"`,
            },
        });
      }

      // --- PDF Export Logic (Using aggregated resortsData) ---
      if (exportPdf) {
        let roomAllocationHtml = `
          <!DOCTYPE html>
          <html>
          <head>
              <title>Room Allocation Report</title>
              <style>
                  body { font-family: Arial, sans-serif; margin: 20px; }
                  h1 { color: #333; text-align: center; }
                  h2 { color: #555; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
                  table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
                  th { background-color: #f2f2f2; }
                  .room-info { font-weight: bold; }
                  .no-rooms { font-style: italic; color: #777; }
              </style>
          </head>
          <body>
              <h1>Room Allocation Report</h1>
          `;
          
          resortsData.forEach((resort: any) => {
            roomAllocationHtml += `<h2>Resort: ${resort.resort_name}</h2>`;
            if (resort.rooms && resort.rooms.length > 0) {
              roomAllocationHtml += `
                  <table>
                      <thead>
                          <tr>
                              <th>Room No</th>
                              <th>Type</th>
                              <th>Capacity</th>
                              <th>Occupants</th>
                              <th>Keys Provided To</th>
                          </tr>
                      </thead>
                      <tbody>
              `;
              resort.rooms.forEach((room: any) => {
                const occupants = room.currentOccupants && room.currentOccupants.length > 0
                  ? room.currentOccupants.map((guest: any) => `${guest.first_name || ''} ${guest.last_name || ''}`).join('<br>')
                  : 'No occupants';
                const keysProvider = room.keysProvidedTo || (room.unlistedKeyHolder ? `${room.unlistedKeyHolder.name} (Unlisted)` : 'N/A');

                roomAllocationHtml += `
                  <tr>
                      <td>${room.roomNo}</td>
                      <td>${room.type}</td>
                      <td>${room.capacity}</td>
                      <td>${occupants}</td>
                      <td>${keysProvider}</td>
                  </tr>
                `;
              });
              roomAllocationHtml += `
                      </tbody>
                  </table>
              `;
            } else {
              roomAllocationHtml += `<p class="no-rooms">No rooms found or allocated for this resort.</p>`;
            }
          });
          
          roomAllocationHtml += `
              </body>
              </html>
          `;

        filename = `room_allocation_report.pdf`;

        const browser = await launchBrowser();
        const page = await browser.newPage();
        await page.setContent(roomAllocationHtml, { waitUntil: 'networkidle0' });
        const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
        await browser.close();

        return new NextResponse(Buffer.from(pdfBytes), {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${filename}"`,
          },
        });
      }
    }

    else {
      return new NextResponse("Invalid or unsupported reportType", { status: 400 });
    }
  } catch (error: any) {
    console.error("An unexpected error occurred:", error);
    return NextResponse.json(
      { error: error.message, stack: error.stack },
      { status: 500 }
    );
  }
}