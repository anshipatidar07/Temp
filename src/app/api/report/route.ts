 

import { NextRequest, NextResponse } from "next/server";
import puppeteer from 'puppeteer';

export const dynamic = 'force-dynamic';

const API_BASE_URL = "http://localhost:5000";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId');
    const accessToken = searchParams.get('accessToken');
    const reportType = searchParams.get('reportType');
    const exportPdf = searchParams.get('exportPdf') === 'true';

    if (!eventId || !accessToken || !reportType) {
      return new NextResponse("Missing eventId, accessToken, or reportType", { status: 400 });
    }

    if (!exportPdf) {
      return new NextResponse("Only PDF export is currently supported.", { status: 400 });
    }

    let filename = `${reportType.replace(/([A-Z])/g, '-$1').toLowerCase()}_report.pdf`;

    if (reportType === 'guestList') {
      // --- Guest List Report using Puppeteer (existing logic) ---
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

      let guestListHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Guest List Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #333; text-align: center; }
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
                        <th>RSVP Status</th>
                        <th>Gender</th>
                        <th>Guest Side</th>
                        <th>Transports</th>
                    </tr>
                </thead>
                <tbody>
      `;

      guestsData.forEach(guest => {
        const rsvpStatusClass = `status-${guest.rsvpStatus ? guest.rsvpStatus.toLowerCase() : 'pending'}`;

        const transportsDisplay = guest.transports && guest.transports.length > 0
          ? guest.transports.map((t: any) => ` ${t.transportMode ? t.transportMode : ''} ${t.transportId ? ':' + t.transportId : ''}`).join('<br>')
          : 'N/A';

        guestListHtml += `
            <tr>
                <td>${guest.first_name || ''} ${guest.last_name || ''}</td>
                <td>${guest.phoneNo || ''}</td>
                <td class="${rsvpStatusClass}">${guest.rsvpStatus || 'Pending'}</td>
                <td>${guest.gender || ''}</td>
                <td>${guest.side || ''}</td>
                <td>${transportsDisplay}</td>
            </tr>
        `;
      });

      guestListHtml += `
                </tbody>
            </table>
        </body>
        </html>
      `;

      const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
      const page = await browser.newPage();
      await page.setContent(guestListHtml, { waitUntil: 'networkidle0' });
      const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
      await browser.close();

      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      });

    } 
    else if (reportType === 'transportationSchedules' || reportType === 'pickupRouteSheets') {
      // --- Transportation Report using Puppeteer (new logic) ---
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
      
      // Filter the transportData to only include transports with mode 'Cab'
      const cabTransports = transportData.filter((transport: any) => transport.transportMode === 'Cab');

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
                        <th>Vehicle Assigned<th>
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
                  <td>${transport.transportId|| 'N/A'}
              </tr>
            `;
          });
        } else {
          // Add a row for transports with no guests, to keep the table consistent
          transportationHtml += `
            <tr>
                <td>${transport.pickupPoint || 'N/A'}</td>
                <td>${transport.dropPoint || 'N/A'}</td>
                <td>${pickupDate}</td>
                <td>${pickupTime}</td>
                <td>No guests assigned</td>
                <td>N/A</td>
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

      const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
      const page = await browser.newPage();
      await page.setContent(transportationHtml, { waitUntil: 'networkidle0' });
      const pdfBytes = await page.pdf({ format: 'A4', printBackground: true });
      await browser.close();

      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      });
    } else {
      return new NextResponse("Invalid or unsupported reportType", { status: 400 });
    }
  } catch (error) {
    console.error("Report generation failed:", error);
    return new NextResponse("Error generating report", { status: 500 });
  }
}