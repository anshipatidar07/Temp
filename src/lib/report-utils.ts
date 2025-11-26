// lib/report-utils.ts
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

export async function launchBrowser() {
  let executablePath;

  if (process.env.NODE_ENV === 'development') {
    // Ensure this path is correct for your local machine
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