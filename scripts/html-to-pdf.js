const fs = require('fs-extra');
const path = require('path');

async function convertHTMLToPDF() {
  try {
    console.log('🔄 Converting HTML to PDF...');
    
    const htmlPath = path.join(__dirname, '../public/whitepaper.html');
    const pdfPath = path.join(__dirname, '../public/whitepaper.pdf');
    
    // Check if HTML file exists
    if (!await fs.pathExists(htmlPath)) {
      throw new Error('HTML file not found. Please run the HTML generator first.');
    }
    
    console.log('📄 HTML file found, attempting PDF conversion...');
    
    // Try different approaches based on available tools
    
    // Option 1: Try using Chrome/Chromium if available
    try {
      const puppeteer = require('puppeteer-core');
      
      // Common Chrome/Chromium paths on Windows
      const chromePaths = [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Users\\' + process.env.USERNAME + '\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
      ];
      
      let chromePath = null;
      for (const path of chromePaths) {
        if (await fs.pathExists(path)) {
          chromePath = path;
          break;
        }
      }
      
      if (chromePath) {
        console.log(`🌐 Found browser at: ${chromePath}`);
        
        const browser = await puppeteer.launch({
          executablePath: chromePath,
          headless: true,
          args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const page = await browser.newPage();
        
        // Load the HTML file
        const htmlContent = await fs.readFile(htmlPath, 'utf8');
        await page.setContent(htmlContent);
        
        // Generate PDF with professional settings
        await page.pdf({
          path: pdfPath,
          format: 'A4',
          printBackground: true,
          margin: {
            top: '20mm',
            right: '20mm',
            bottom: '20mm',
            left: '20mm'
          }
        });
        
        await browser.close();
        
        console.log('✅ PDF generated successfully using browser engine!');
        console.log(`📄 Saved to: ${pdfPath}`);
        return pdfPath;
      }
    } catch (error) {
      console.log('⚠️  Browser-based conversion failed:', error.message);
    }
    
    // Option 2: Fallback - Create a simple instruction file
    console.log('📝 Creating manual conversion instructions...');
    
    const instructionsPath = path.join(__dirname, '../public/pdf-conversion-instructions.txt');
    const instructions = `
MONAD HARMONY WHITEPAPER - PDF CONVERSION INSTRUCTIONS
====================================================

The professional HTML version of the whitepaper has been generated successfully.
To create the final PDF, please follow these steps:

METHOD 1 - Using Chrome/Edge Browser (RECOMMENDED):
1. Open Chrome or Microsoft Edge browser
2. Navigate to: file:///${htmlPath.replace(/\\/g, '/')}
3. Press Ctrl+P to open Print dialog
4. Select "Save as PDF" as destination
5. In "More settings":
   - Paper size: A4
   - Margins: Default
   - Options: Enable "Background graphics"
6. Click "Save" and choose the location: ${pdfPath}

METHOD 2 - Using Online PDF Converter:
1. Visit: https://www.ilovepdf.com/html-to-pdf
2. Upload the file: ${htmlPath}
3. Convert and download as PDF
4. Save to: ${pdfPath}

METHOD 3 - Using wkhtmltopdf (if installed):
1. Download wkhtmltopdf from: https://wkhtmltopdf.org/downloads.html
2. Install and add to PATH
3. Run: wkhtmltopdf "${htmlPath}" "${pdfPath}"

The generated HTML includes:
✅ Professional cover page with Monad branding
✅ Table of contents with page numbers
✅ Proper typography and formatting
✅ Print-ready CSS styling
✅ All technical content from the comprehensive whitepaper

File locations:
- HTML Source: ${htmlPath}
- Target PDF: ${pdfPath}
- Instructions: ${instructionsPath}

For best results, use METHOD 1 with Chrome or Edge browser.
`;
    
    await fs.writeFile(instructionsPath, instructions);
    
    console.log('✅ Conversion instructions created!');
    console.log(`📄 Instructions saved to: ${instructionsPath}`);
    console.log('');
    console.log('🎯 NEXT STEPS:');
    console.log('1. Open Chrome or Edge browser');
    console.log(`2. Navigate to: file:///${htmlPath.replace(/\\/g, '/')}`);
    console.log('3. Press Ctrl+P and select "Save as PDF"');
    console.log('4. Enable "Background graphics" in print options');
    console.log(`5. Save as: ${pdfPath}`);
    
    return instructionsPath;
    
  } catch (error) {
    console.error('❌ Error in PDF conversion:', error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  convertHTMLToPDF()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

module.exports = { convertHTMLToPDF };