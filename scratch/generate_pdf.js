const puppeteer = require('puppeteer-core');
const path = require('path');

async function convertToPdf() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const htmlPath = path.join(__dirname, '..', 'AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK.html');
  const pdfPath = path.join(__dirname, '..', 'AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK.pdf');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '18mm',
      bottom: '18mm',
      left: '15mm',
      right: '15mm'
    },
    displayHeaderFooter: true,
    headerTemplate: `
      <div style="font-size: 8px; font-family: sans-serif; width: 100%; display: flex; justify-block: space-between; padding: 0 15mm; color: #64748b; border-bottom: 1px solid #e2e8f0; margin-bottom: 5px; height: 12px; align-items: center;">
        <span style="font-weight: 700; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;">AL NAWRAS STEEL — Technical Execution Handbook</span>
        <span style="color: #dc2626; font-weight: 600;">CONFIDENTIAL • INTERNAL USE ONLY</span>
      </div>
    `,
    footerTemplate: `
      <div style="font-size: 8px; font-family: sans-serif; width: 100%; display: flex; justify-content: space-between; padding: 0 15mm; color: #64748b; border-top: 1px solid #e2e8f0; margin-top: 5px; height: 12px; align-items: center;">
        <span>Website Revamp & Digital Integration Project</span>
        <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
      </div>
    `
  });

  await browser.close();
  console.log('PDF Generated Successfully!');
}

convertToPdf().catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
