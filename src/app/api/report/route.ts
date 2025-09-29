// // ... existing code ...
// import { NextRequest, NextResponse } from "next/server";
// import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
// import puppeteer from 'puppeteer';

// export const dynamic = 'force-dynamic';

// const API_BASE_URL = "http://localhost:5000";

// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const eventId = searchParams.get('eventId');
//     const accessToken = searchParams.get('accessToken');
//     const reportType = searchParams.get('reportType');
//     const transportationDetail = searchParams.get('transportationDetail'); // "concise" or "detailed"
//     const exportPdf = searchParams.get('exportPdf') === 'true';
//     // const exportExcel = searchParams.get('exportExcel') === 'true'; // Not yet implemented
//     // const exportPrintFriendly = searchParams.get('exportPrintFriendly') === 'true'; // Not yet implemented
//     // const exportEmailDelivery = searchParams.get('exportEmailDelivery') === 'true'; // Not yet implemented

//     if (!eventId || !accessToken || !reportType) {
//       return new NextResponse("Missing eventId, accessToken, or reportType", { status: 400 });
//     }

//     if (!exportPdf) {
//       return new NextResponse("Only PDF export is currently supported.", { status: 400 });
//     }

//     let filename = `${reportType.replace(/([A-Z])/g, '-$1').toLowerCase()}_report.pdf`;

//     if (reportType === 'guestList') {
//       // --- Guest List Report using Puppeteer ---
//       const guestsResponse = await fetch(`${API_BASE_URL}/api/eventguest/event/${eventId}`, {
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
      
//       // FIX: Destructure the 'guests' array from the response object
//       const { guests: guestsData }: { guests: any[] } = await guestsResponse.json(); 

//       let guestListHtml = `
//         <!DOCTYPE html>
//         <html>
//         <head>
//             <title>Guest List Report</title>
//             <style>
//                 body { font-family: Arial, sans-serif; margin: 20px; }
//                 h1 { color: #333; text-align: center; }
//                 table { width: 100%; border-collapse: collapse; margin-top: 20px; }
//                 th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
//                 th { background-color: #f2f2f2; }
//                 .status-confirmed { color: green; font-weight: bold; }
//                 .status-declined { color: red; font-weight: bold; }
//                 .status-pending { color: orange; font-weight: bold; }
//             </style>
//         </head>
//         <body>
//             <h1>Guest List Report</h1>
//             <table>
//                 <thead>
//                     <tr>
//                         <th>Name</th>
//                         <th>Phone</th>
//                         <th>RSVP Status</th>
//                         <th>Gender</th>
//                         <th>Guest Side</th>
//                         <th>Transport</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//       `;

//       guestsData.forEach(guest => {
//         const rsvpStatusClass = `status-${guest.rsvp_status ? guest.rsvp_status.toLowerCase() : 'pending'}`;
//         guestListHtml += `
//             <tr>
//                 <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
//                 <td>${guest.phoneNo || ''}</td>
//                 <td class="${rsvpStatusClass}">${guest.rsvpStatus || 'Pending'}</td>
//                 <td>${guest.gender || ''}</td>
//                  <td>${guest.guest_category|| ''}</td>
//                   <td>${guest.transports || ''}</td>
//              </tr>
//         `;
//       });

//       guestListHtml += `
//                 </tbody>
//             </table>
//         </body>
//         </html>
//       `;

//       const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
//       const page = await browser.newPage();
//       await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
//       const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
//       await browser.close();

//       return new NextResponse(Buffer.from(pdfBytes), {
//         headers: {
//           "Content-Type": "application/pdf",
//           "Content-Disposition": `attachment; filename="${filename}"`,
//         },
//       });

//     } else {
//       // --- Other Report Types using pdf-lib ---
//       const pdfDoc = await PDFDocument.create();
//       let page = pdfDoc.addPage();
//       const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
//       const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
//       const fontSize = 10;
//       const margin = 30;
//       const lineHeight = 14;
//       const textColor = rgb(0, 0, 0);
//       const headerBgColor = rgb(0.9, 0.9, 0.9);

//       let data: any[] = [];
//       let columns: { header: string; key: string; width: number }[] = [];
//       let reportTitle = '';

//       switch (reportType) {
//         case 'roomAllocation':
//           reportTitle = 'Room Allocation Summary';
//           // Fetch room allocation data (assuming an endpoint like /api/room/event/:eventId/allocation)
//           const roomAllocationResponse = await fetch(`${API_BASE_URL}/api/room/event/${eventId}/allocation`, {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               "Authorization": `Bearer ${accessToken}`,
//             },
//           });

//           if (!roomAllocationResponse.ok) {
//             const errorText = await roomAllocationResponse.text();
//             console.error("Failed to fetch room allocation:", errorText);
//             return new NextResponse(`Failed to fetch room allocation: ${roomAllocationResponse.statusText}`, { status: roomAllocationResponse.status });
//           }
//           data = await roomAllocationResponse.json();

//           columns = [
//             { header: "Room Name", key: "room_name", width: 100 },
//             { header: "Resort", key: "resort_name", width: 100 },
//             { header: "Check-in", key: "check_in_date", width: 80 },
//             { header: "Check-out", key: "check_out_date", width: 80 },
//             { header: "Guests", key: "guests", width: 150 },
//           ];
//           break;
//         case 'transportationSchedules':
//         case 'pickupRouteSheets': // Potentially use same data, different formatting
//           reportTitle = reportType === 'transportationSchedules' ? 'Transportation Schedules Report' : 'Pickup Route Sheets Report';
//           const transportResponse = await fetch(`${API_BASE_URL}/api/transport/event/${eventId}`, {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               "Authorization": `Bearer ${accessToken}`,
//             },
//           });

//           if (!transportResponse.ok) {
//             const errorText = await transportResponse.text();
//             console.error("Failed to fetch transports:", errorText);
//             return new NextResponse(`Failed to fetch transports: ${transportResponse.statusText}`, { status: transportResponse.status });
//           }
//           data = await transportResponse.json();

//           // Group and sort existing transport data
//           const groupedTransports = data.reduce((acc: { [key: string]: any[] }, item: any) => {
//             if (!acc[item.title]) acc[item.title] = [];
//             acc[item.title].push(item);
//             return acc;
//           }, {});
//           data = Object.values(groupedTransports).map((rows: any[]) =>
//             rows.sort(
//               (a, b) => new Date(b.createdAt || b.pickupAt).getTime() - new Date(a.createdAt || a.pickupAt).getTime()
//             )
//           ).flat();

//           if (transportationDetail === 'detailed') {
//             columns = [
//               { header: "Title", key: "title", width: 80 },
//               { header: "Pickup Point", key: "pickupPoint", width: 90 },
//               { header: "Drop Point", key: "dropPoint", width: 90 },
//               { header: "Pickup At", key: "pickupAt", width: 90 },
//               { header: "Service Type", key: "serviceType", width: 60 },
//               { header: "Mode", key: "transportMode", width: 50 },
//               { header: "Guests", key: "guests", width: 120 },
//             ];
//           } else { // Concise or default
//             columns = [
//               { header: "Title", key: "title", width: 120 },
//               { header: "Pickup Point", key: "pickupPoint", width: 120 },
//               { header: "Drop Point", key: "dropPoint", width: 120 },
//               { header: "Pickup At", key: "pickupAt", width: 120 },
//             ];
//           }
//           break;
//         default:
//           return new NextResponse("Invalid reportType", { status: 400 });
//       }

//       // Add title to the PDF
//       page.drawText(reportTitle, {
//         x: margin,
//         y: page.getHeight() - margin,
//         font: boldFont,
//         size: fontSize + 6,
//         color: textColor,
//       });

//       // A reusable function to draw the table header
//       const drawHeader = (p: any, y: number) => {
//         let currentX = margin;
//         p.setFont(boldFont);
//         p.setFontSize(fontSize);
//         p.drawRectangle({
//           x: margin,
//           y: y - lineHeight,
//           width: p.getWidth() - 2 * margin,
//           height: lineHeight,
//           color: headerBgColor,
//         });
//         columns.forEach(col => {
//           p.drawText(col.header, {
//             x: currentX + 2,
//             y: y - fontSize / 2 - (lineHeight - fontSize) / 2,
//             color: textColor,
//             font: boldFont,
//             size: fontSize,
//             width: col.width - 4,
//           });
//           currentX += col.width;
//         });
//         return y - lineHeight;
//       };

//       let currentY = page.getHeight() - margin - (fontSize + 6) - 20; // Adjust Y after title
//       currentY = drawHeader(page, currentY);
//       currentY -= 5; // Add a small gap after header

//       // Draw Table Rows
//       page.setFont(font);
//       for (const row of data) {
//         if (currentY < margin + lineHeight) { // Check for page break
//           page = pdfDoc.addPage();
//           currentY = page.getHeight() - margin - (fontSize + 6) - 20; // Reset Y for new page
//           page.drawText(reportTitle, { // Redraw title on new page
//             x: margin,
//             y: page.getHeight() - margin,
//             font: boldFont,
//             size: fontSize + 6,
//             color: textColor,
//           });
//           currentY = drawHeader(page, currentY);
//           currentY -= 5;
//           page.setFont(font);
//         }

//         let currentX = margin;
//         for (const col of columns) {
//           let cellContent = row[col.key];

//           if (col.key === "pickupAt" || col.key === "check_in_date" || col.key === "check_out_date") {
//             cellContent = cellContent ? new Date(cellContent).toLocaleString() : "";
//           } else if (col.key === "guests") {
//             if (reportType === 'transportationSchedules' || reportType === 'pickupRouteSheets') {
//               cellContent = row.guests ? row.guests.map((g: any) => `${g.first_name || ''} ${g.last_name || ''}`).join(', ') : '';
//             } else if (reportType === 'roomAllocation') {
//               cellContent = row.event_guests ? row.event_guests.map((g: any) => `${g.guest.first_name || ''} ${g.guest.last_name || ''}`).join(', ') : '';
//             }
//           } else if (col.key === "room_name" && reportType === "roomAllocation") {
//              cellContent = row.room?.room_name || '';
//           } else if (col.key === "resort_name" && reportType === "roomAllocation") {
//              cellContent = row.room?.resort?.name || '';
//           }

//           page.drawText(String(cellContent || ''), {
//             x: currentX + 2,
//             y: currentY - fontSize / 2 - (lineHeight - fontSize) / 2,
//             color: textColor,
//             font: font,
//             size: fontSize,
//             width: col.width - 4,
//           });
//           currentX += col.width;
//         }
//         currentY -= lineHeight;

//         page.drawLine({
//           start: { x: margin, y: currentY },
//           end: { x: page.getWidth() - margin, y: currentY },
//           color: rgb(0.95, 0.95, 0.95),
//           thickness: 0.5,
//         });
//       }

//       const pdfBytes = await pdfDoc.save();

//       return new NextResponse(Buffer.from(pdfBytes), {
//         headers: {
//           "Content-Type": "application/pdf",
//           "Content-Disposition": `attachment; filename="${filename}"`,
//         },
//       });
//     }
//   } catch (error) {
//     console.error("Report generation failed:", error);
//     return new NextResponse("Error generating report", { status: 500 });
//   }
// }