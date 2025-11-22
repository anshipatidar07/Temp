// // app/api/reports/guest-list/route.ts
// import ExcelJS from 'exceljs';
// import { NextRequest, NextResponse } from "next/server";
// import { launchBrowser, API_BASE_URL } from "@/lib/report-utils"; // Adjust path as needed

// export const dynamic = 'force-dynamic';

// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const eventId = searchParams.get('eventId');
//     const accessToken = searchParams.get('accessToken');
//     const exportPdf = searchParams.get('exportPdf') === 'true';
//     const exportExcel = searchParams.get('exportExcel') === 'true';
    
//     // Specific params for Guest List
//     const showRsvpStatus = searchParams.get('showRsvpStatus') === 'true';
//     const showGender = searchParams.get('showGender') === 'true';
//     const showGuestSide = searchParams.get('showGuestSide') === 'true';
//     const showTransports = searchParams.get('showTransports') === 'true';

//     if (!eventId || !accessToken) {
//       return new NextResponse("Missing eventId or accessToken", { status: 400 });
//     }
//     if (!exportPdf && !exportExcel) {
//       return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
//     }

//     let filename = `guest-list_report`;

//     const guestsResponse = await fetch(`${API_BASE_URL}/api/eventguest/event/${eventId}`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${accessToken}`,
//       },
//     });

//     if (!guestsResponse.ok) {
//       return new NextResponse(`Failed to fetch guest list: ${guestsResponse.statusText}`, { status: guestsResponse.status });
//     }

//     const { guests: guestsData }: { guests: any[] } = await guestsResponse.json();

//     // --- Excel Export ---
//     if (exportExcel) {
//       const workbook = new ExcelJS.Workbook();
//       const worksheet = workbook.addWorksheet('Guest List');
      
//       const columns: any[] = [
//         { header: 'Name', key: 'name', width: 30 },
//         { header: 'Phone', key: 'phoneNo', width: 15 },
//       ];
//       if (showRsvpStatus) columns.push({ header: 'RSVP Status', key: 'rsvpStatus', width: 15 });
//       if (showGender) columns.push({ header: 'Gender', key: 'gender', width: 10 });
 
//       if (showTransports) columns.push({ header: 'Transports', key: 'transports', width: 40 });

//       worksheet.columns = columns;

//       guestsData.forEach(guest => {
//         const transportsDisplay = guest.transports?.length
//           ? guest.transports.map((t: any) => `${t.transportMode || ''}${t.transportId ? ':' + t.transportId : ''}`).join(', ')
//           : 'N/A';

//         worksheet.addRow({
//           name: `${guest.first_name || ''} ${guest.last_name || ''}`,
//           phoneNo: guest.phoneNo || '',
//           rsvpStatus: showRsvpStatus ? guest.rsvpStatus || 'Pending' : undefined,
//           gender: showGender ? guest.gender || '' : undefined,
//           guestSide: showGuestSide ? guest.side || '' : undefined,
//           transports: showTransports ? transportsDisplay : undefined,
//         });
//       });

//       const buffer = await workbook.xlsx.writeBuffer();
//       return new NextResponse(buffer as any, {
//         headers: {
//           'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//           'Content-Disposition': `attachment; filename="${filename}.xlsx"`,
//         },
//       });
//     }

//     // --- PDF Export ---
//     if (exportPdf) {
//       let guestListHtml = `
//         <!DOCTYPE html>
//         <html>
//         <head>
//           <title>Guest List Report</title>
//           <style>
//             body { font-family: Arial, sans-serif; margin: 20px; }
//             h1 { text-align: center; }
//             table { width: 100%; border-collapse: collapse; margin-top: 20px; }
//             th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
//             th { background-color: #f2f2f2; }
//             .status-confirmed { color: green; font-weight: bold; }
//             .status-declined { color: red; font-weight: bold; }
//             .status-pending { color: orange; font-weight: bold; }
//           </style>
//         </head>
//         <body>
//           <h1>Guest List Report</h1>
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Phone</th>
//                 ${showRsvpStatus ? '<th>RSVP Status</th>' : ''}
//                 ${showGender ? '<th>Gender</th>' : ''}
//                 ${showTransports ? '<th>Transports</th>' : ''}
//               </tr>
//             </thead>
//             <tbody>
//       `;
//       guestsData.forEach(guest => {
//         const rsvpStatusClass = `status-${guest.rsvpStatus ? guest.rsvpStatus.toLowerCase() : 'pending'}`;
//         const transportsDisplay = guest.transports?.length
//           ? guest.transports.map((t: any) => `${t.transportMode || ''} ${t.transportId ? ':' + t.transportId : ''}`).join('<br>')
//           : 'N/A';

//         guestListHtml += `
//           <tr>
//             <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
//             <td>${guest.phoneNo || ''}</td>
//             ${showRsvpStatus ? `<td class="${rsvpStatusClass}">${guest.rsvpStatus || 'Pending'}</td>` : ''}
//             ${showGender ? `<td>${guest.gender || ''}</td>` : ''}
//             ${showGuestSide ? `<td>${guest.side || ''}</td>` : ''}
//             ${showTransports ? `<td>${transportsDisplay}</td>` : ''}
//           </tr>
//         `;
//       });
//       guestListHtml += `</tbody></table></body></html>`;

//       const browser = await launchBrowser();
//       const page = await browser.newPage();
//       await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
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

// app/api/reports/guest-list/route.ts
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
    
    // Specific params for Guest List
    const showRsvpStatus = searchParams.get('showRsvpStatus') === 'true';
    const showGender = searchParams.get('showGender') === 'true';
    const showGuestSide = searchParams.get('showGuestSide') === 'true';
    const showTransports = searchParams.get('showTransports') === 'true';
    
    // NEW: Get the side selection (bride, groom, or combined)
    const guestSideSelection = searchParams.get('guestSideSelection') || 'combined';
    const shouldShowSideColumn = guestSideSelection === "combined" && showGuestSide;
    if (!eventId || !accessToken) {
      return new NextResponse("Missing eventId or accessToken", { status: 400 });
    }
    if (!exportPdf && !exportExcel) {
      return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
    }

    // Fetch ALL guests first
    const guestsResponse = await fetch(`${API_BASE_URL}/api/eventguest/event/${eventId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
    });

    if (!guestsResponse.ok) {
      return new NextResponse(`Failed to fetch guest list: ${guestsResponse.statusText}`, { status: guestsResponse.status });
    }

    const { guests: allGuestsData }: { guests: any[] } = await guestsResponse.json();

    // --- FILTERING LOGIC ---
    let filteredGuests = allGuestsData;
    let reportTitle = "Guest List Report";
    let filenamePrefix = "guest-list";

    if (guestSideSelection === 'bride') {
      // Filter for Bride side (case-insensitive check)
      filteredGuests = allGuestsData.filter(g => g.side?.toLowerCase() === 'bride');
      reportTitle = "Bride Side Guest List";
      filenamePrefix = "bride-guest-list";
    } else if (guestSideSelection === 'groom') {
      // Filter for Groom side
      filteredGuests = allGuestsData.filter(g => g.side?.toLowerCase() === 'groom');
      reportTitle = "Groom Side Guest List";
      filenamePrefix = "groom-guest-list";
    } else {
      // Combined
      reportTitle = "Combined Guest List Report";
      filenamePrefix = "combined-guest-list";
    }

    // --- Excel Export ---
    if (exportExcel) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Guest List');
      
      const columns: any[] = [
        { header: 'Name', key: 'name', width: 30 },
        { header: 'Phone', key: 'phoneNo', width: 15 },
      ];
      if (showRsvpStatus) columns.push({ header: 'RSVP Status', key: 'rsvpStatus', width: 15 });
      if (showGender) columns.push({ header: 'Gender', key: 'gender', width: 10 });
      // Even if filtering by side, user might still want the column explicitly shown
     if (shouldShowSideColumn) {
  columns.push({ header: 'Side', key: 'guestSide', width: 15 });
}
      if (showTransports) columns.push({ header: 'Transports', key: 'transports', width: 40 });

      worksheet.columns = columns;

      // Use filteredGuests here
      filteredGuests.forEach(guest => {
        const transportsDisplay = guest.transports?.length
          ? guest.transports.map((t: any) => `${t.transportMode || ''}${t.transportId ? ':' + t.transportId : ''}`).join(', ')
          : 'N/A';

        worksheet.addRow({
          name: `${guest.first_name || ''} ${guest.last_name || ''}`,
          phoneNo: guest.phoneNo || '',
          rsvpStatus: showRsvpStatus ? guest.rsvpStatus || 'Pending' : undefined,
          gender: showGender ? guest.gender || '' : undefined,
          guestSide: shouldShowSideColumn ? guest.side || '' : undefined,
          transports: showTransports ? transportsDisplay : undefined,
        });
      });

      const buffer = await workbook.xlsx.writeBuffer();
      return new NextResponse(buffer as any, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${filenamePrefix}.xlsx"`,
        },
      });
    }

    // --- PDF Export ---
    if (exportPdf) {
      let guestListHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>${reportTitle}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { text-align: center; margin-bottom: 10px; }
            .subtitle { text-align: center; color: #666; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .status-confirmed { color: green; font-weight: bold; }
            .status-declined { color: red; font-weight: bold; }
            .status-pending { color: orange; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>${reportTitle}</h1>
          <div class="subtitle">Total Guests: ${filteredGuests.length}</div>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                ${showRsvpStatus ? '<th>RSVP Status</th>' : ''}
                ${showGender ? '<th>Gender</th>' : ''}
             ${shouldShowSideColumn ? '<th>Side</th>' : ''}

                ${showTransports ? '<th>Transports</th>' : ''}
              </tr>
            </thead>
            <tbody>
      `;
      
      // Use filteredGuests here
      filteredGuests.forEach(guest => {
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
        ${shouldShowSideColumn ? `<td>${guest.side || ''}</td>` : ''}

            ${showTransports ? `<td>${transportsDisplay}</td>` : ''}
          </tr>
        `;
      });
      guestListHtml += `</tbody></table></body></html>`;

      const browser = await launchBrowser();
      const page = await browser.newPage();
      await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
      const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
      await browser.close();

      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filenamePrefix}.pdf"`,
        },
      });
    }
    
    return new NextResponse("Bad Request", { status: 400 });

  } catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}