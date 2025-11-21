// // app/api/reports/transport/route.ts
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

//     let filename = `transport_report`;

//     const transportResponse = await fetch(`${API_BASE_URL}/api/transport/event/${eventId}`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${accessToken}`,
//       },
//     });

//     if (!transportResponse.ok) {
//       return new NextResponse(`Failed to fetch transports`, { status: transportResponse.status });
//     }

//     const transportData = await transportResponse.json();
//     const cabTransports = transportData.filter((t: any) => t.transportMode === 'cab');

//     // --- Excel Export ---
//     if (exportExcel) {
//       const workbook = new ExcelJS.Workbook();
//       const worksheet = workbook.addWorksheet('Transportation Schedules');

//       worksheet.columns = [
//         { header: 'Guest Name', key: 'guestName', width: 30 },
//         { header: 'Phone', key: 'phoneNo', width: 15 },
//         { header: 'Pickup Point', key: 'pickupPoint', width: 25 },
//         { header: 'Drop Point', key: 'dropPoint', width: 25 },
//         { header: 'Pickup Date', key: 'pickupDate', width: 15 },
//         { header: 'Pickup Time', key: 'pickupTime', width: 15 },
//         { header: 'Vehicle Assigned', key: 'vehicleId', width: 20 },
//       ];

//       cabTransports.forEach((transport: any) => {
//         const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
//         const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
        
//         if (transport.guests && transport.guests.length > 0) {
//           transport.guests.forEach((guest: any) => {
//             worksheet.addRow({
//               guestName: `${guest.first_name || ''} ${guest.last_name || ''}`,
//               phoneNo: guest.phoneNo || 'N/A',
//               pickupPoint: transport.pickupPoint || 'N/A',
//               dropPoint: transport.dropPoint || 'N/A',
//               pickupDate: pickupDate,
//               pickupTime: pickupTime,
//               vehicleId: transport.transportId || 'N/A',
//             });
//           });
//         } else {
//           worksheet.addRow({
//             guestName: 'No guests assigned',
//             phoneNo: 'N/A',
//             pickupPoint: transport.pickupPoint || 'N/A',
//             dropPoint: transport.dropPoint || 'N/A',
//             pickupDate: pickupDate,
//             pickupTime: pickupTime,
//             vehicleId: transport.transportId || 'N/A',
//           });
//         }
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
//       let transportationHtml = `
//         <!DOCTYPE html>
//         <html>
//         <head>
//             <title>Transportation Report</title>
//             <style>
//                 body { font-family: Arial, sans-serif; margin: 20px; }
//                 h1 { color: #333; text-align: center; }
//                 table { width: 100%; border-collapse: collapse; margin-top: 20px; }
//                 th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
//                 th { background-color: #f2f2f2; }
//             </style>
//         </head>
//         <body>
//             <h1>Transportation Report</h1>
//             <table>
//                 <thead>
//                     <tr>
//                         <th>Guest Name</th>
//                         <th>Phone</th>
//                         <th>Pickup Point</th>
//                         <th>Drop Point</th>
//                         <th>Pickup Date</th>
//                         <th>Pickup Time</th>
//                         <th>Vehicle Assigned</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//       `;
//       cabTransports.forEach((transport: any) => {
//         const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
//         const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
//         if (transport.guests && transport.guests.length > 0) {
//           transport.guests.forEach((guest: any) => {
//             transportationHtml += `
//               <tr>
//                   <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
//                   <td>${guest.phoneNo || 'N/A'}</td>
//                   <td>${transport.pickupPoint || 'N/A'}</td>
//                   <td>${transport.dropPoint || 'N/A'}</td>
//                   <td>${pickupDate}</td>
//                   <td>${pickupTime}</td>
//                   <td>${transport.transportId || 'N/A'}</td>
//               </tr>
//             `;
//           });
//         } else {
//           transportationHtml += `
//               <tr>
//                   <td>No guests assigned</td>
//                   <td>N/A</td>
//                   <td>${transport.pickupPoint || 'N/A'}</td>
//                   <td>${transport.dropPoint || 'N/A'}</td>
//                   <td>${pickupDate}</td>
//                   <td>${pickupTime}</td>
//                   <td>${transport.transportId || 'N/A'}</td>
//               </tr>
//           `;
//         }
//       });
//       transportationHtml += `</tbody></table></body></html>`;

//       const browser = await launchBrowser();
//       const page = await browser.newPage();
//       await page.setContent(transportationHtml, { waitUntil: 'networkidle0' });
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

// app/api/reports/transport/route.ts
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
    // Default to 'combined' if not provided
    const guestSideSelection = searchParams.get('guestSideSelection') || 'combined'; 

    if (!eventId || !accessToken) {
      return new NextResponse("Missing eventId or accessToken", { status: 400 });
    }
    if (!exportPdf && !exportExcel) {
      return new NextResponse("At least one export format (PDF or Excel) must be selected.", { status: 400 });
    }

    // Update filename to reflect the side
    let filename = `transport_report_${guestSideSelection}`;

    const transportResponse = await fetch(`${API_BASE_URL}/api/transport/event/${eventId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
    });

    if (!transportResponse.ok) {
      return new NextResponse(`Failed to fetch transports`, { status: transportResponse.status });
    }

    const transportData = await transportResponse.json();
    
    // 1. Filter for Cabs only
    let relevantTransports = transportData.filter((t: any) => t.transportMode === 'cab');

    // 2. Apply Guest Side Filtering
    if (guestSideSelection !== 'combined') {
      relevantTransports = relevantTransports.reduce((acc: any[], transport: any) => {
        const guests = transport.guests || [];
        
        // Filter the guests inside the transport based on the side (case-insensitive)
        const filteredGuests = guests.filter((g: any) => 
          g.side && g.side.toLowerCase() === guestSideSelection.toLowerCase()
        );

        // Only include this transport in the report if it has guests matching the selected side.
        // This prevents a car full of "Groom" guests from appearing on the "Bride" report.
        if (filteredGuests.length > 0) {
          acc.push({
            ...transport,
            guests: filteredGuests
          });
        }
        return acc;
      }, []);
    } 
    // Note: If 'combined', we keep the original array, which includes empty cars.

    // --- Excel Export ---
    if (exportExcel) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Transportation Schedules');

      worksheet.columns = [
        { header: 'Guest Name', key: 'guestName', width: 30 },
        { header: 'Side', key: 'guestSide', width: 15 }, // Added Side Column
        { header: 'Phone', key: 'phoneNo', width: 15 },
        { header: 'Pickup Point', key: 'pickupPoint', width: 25 },
        { header: 'Drop Point', key: 'dropPoint', width: 25 },
        { header: 'Pickup Date', key: 'pickupDate', width: 15 },
        { header: 'Pickup Time', key: 'pickupTime', width: 15 },
        { header: 'Vehicle Assigned', key: 'vehicleId', width: 20 },
      ];

      relevantTransports.forEach((transport: any) => {
        const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
        const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
        
        if (transport.guests && transport.guests.length > 0) {
          transport.guests.forEach((guest: any) => {
            worksheet.addRow({
              guestName: `${guest.first_name || ''} ${guest.last_name || ''}`,
              guestSide: guest.side || 'N/A',
              phoneNo: guest.phoneNo || 'N/A',
              pickupPoint: transport.pickupPoint || 'N/A',
              dropPoint: transport.dropPoint || 'N/A',
              pickupDate: pickupDate,
              pickupTime: pickupTime,
              vehicleId: transport.transportId || 'N/A',
            });
          });
        } else {
            // Only hit this in 'combined' mode for empty cars
            worksheet.addRow({
              guestName: 'No guests assigned',
              guestSide: '-',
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
      return new NextResponse(buffer as any, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${filename}.xlsx"`,
        },
      });
    }

    // --- PDF Export ---
    if (exportPdf) {
      let transportationHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Transportation Report - ${guestSideSelection.toUpperCase()}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #333; text-align: center; text-transform: capitalize; }
                .meta { text-align: center; color: #666; margin-bottom: 20px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
                th { background-color: #f2f2f2; }
                tr:nth-child(even) { background-color: #f9f9f9; }
            </style>
        </head>
        <body>
            <h1>Transportation Report (${guestSideSelection})</h1>
            <table>
                <thead>
                    <tr>
                        <th>Guest Name</th>
                        <th>Side</th>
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

      relevantTransports.forEach((transport: any) => {
        const pickupDate = transport.pickupAt ? new Date(transport.pickupAt).toLocaleDateString() : 'N/A';
        const pickupTime = transport.pickupAt ? new Date(transport.pickupAt).toLocaleTimeString() : 'N/A';
        
        if (transport.guests && transport.guests.length > 0) {
          transport.guests.forEach((guest: any) => {
            transportationHtml += `
              <tr>
                  <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
                  <td>${guest.side || '-'}</td>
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
          // Only hit this in 'combined' mode for empty cars
          transportationHtml += `
              <tr>
                  <td style="font-style:italic; color: #777;">No guests assigned</td>
                  <td>-</td>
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
      transportationHtml += `</tbody></table></body></html>`;

      const browser = await launchBrowser();
      const page = await browser.newPage();
      await page.setContent(transportationHtml, { waitUntil: 'networkidle0' });
      const pdfBytes = await page.pdf({ format: 'A4', printBackground: true, landscape: true }); // Landscape usually better for transport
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