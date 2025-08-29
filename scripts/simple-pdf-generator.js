const fs = require('fs-extra');
const path = require('path');
const MarkdownIt = require('markdown-it');

// Configure markdown parser
const md = new MarkdownIt({
  html: true,
  breaks: true,
  typographer: true
});

// Colors for styling
const COLORS = {
  primary: '#6366F1',
  secondary: '#1F2937',
  accent: '#F59E0B',
  text: '#111827',
  lightGray: '#F9FAFB',
  mediumGray: '#6B7280',
  white: '#FFFFFF'
};

class SimpleWhitepaperGenerator {
  constructor(markdownContent) {
    this.content = markdownContent;
    this.sections = this.parseContent();
  }

  parseContent() {
    const lines = this.content.split('\n');
    const sections = [];
    let currentSection = null;
    let content = [];
    
    for (const line of lines) {
      // Skip initial headers and metadata
      if (line.startsWith('# MONAD HARMONY WHITEPAPER') || 
          line.startsWith('## The World\'s First') ||
          line.startsWith('### Transforming Human') ||
          line.startsWith('**Version 2.0') ||
          line.startsWith('*December 2024*') ||
          line === '---') {
        continue;
      }
      
      // Extract main sections (## level)
      if (line.startsWith('## ') && !line.includes('TABLE OF CONTENTS')) {
        if (currentSection) {
          sections.push({
            ...currentSection,
            content: content.join('\n')
          });
        }
        
        currentSection = {
          title: line.replace('## ', '').trim(),
          level: 2
        };
        content = [];
      } else {
        content.push(line);
      }
    }
    
    // Add final section
    if (currentSection) {
      sections.push({
        ...currentSection,
        content: content.join('\n')
      });
    }
    
    return sections;
  }

  generateHTML() {
    let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Monad Harmony Whitepaper</title>
    <style>
        @page {
            size: A4;
            margin: 2cm;
            @top-center {
                content: "Monad Harmony Whitepaper";
                font-size: 10pt;
                color: #6B7280;
            }
            @bottom-center {
                content: counter(page);
                font-size: 10pt;
                color: #6B7280;
            }
        }

        @page:first {
            @top-center { content: none; }
            @bottom-center { content: none; }
        }

        * {
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: ${COLORS.text};
            margin: 0;
            padding: 0;
            font-size: 11pt;
        }

        .cover-page {
            page-break-after: always;
            background: linear-gradient(135deg, ${COLORS.primary} 0%, #4338CA 100%);
            color: white;
            text-align: center;
            padding: 100px 50px;
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            position: relative;
        }

        .cover-title {
            font-size: 48pt;
            font-weight: 900;
            margin-bottom: 20px;
            letter-spacing: -1px;
        }

        .cover-subtitle {
            font-size: 24pt;
            font-weight: 700;
            margin-bottom: 60px;
        }

        .cover-tagline {
            font-size: 18pt;
            margin-bottom: 20px;
            opacity: 0.95;
        }

        .cover-innovation {
            font-size: 16pt;
            color: ${COLORS.accent};
            font-weight: 600;
            margin-bottom: 10px;
        }

        .cover-protocol {
            font-size: 14pt;
            margin-bottom: 80px;
            opacity: 0.9;
        }

        .cover-footer {
            position: absolute;
            bottom: 50px;
            left: 50px;
            right: 50px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 12pt;
        }

        .toc {
            page-break-after: always;
            padding-top: 50px;
        }

        .toc h1 {
            font-size: 24pt;
            color: ${COLORS.primary};
            text-align: center;
            margin-bottom: 40px;
            font-weight: 700;
        }

        .toc-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 1px dotted ${COLORS.mediumGray};
        }

        .toc-title {
            font-weight: 500;
        }

        .toc-page {
            color: ${COLORS.mediumGray};
            font-weight: 400;
        }

        h1 {
            color: ${COLORS.primary};
            font-size: 24pt;
            font-weight: 700;
            margin: 40px 0 30px 0;
            page-break-after: avoid;
        }

        h2 {
            color: ${COLORS.secondary};
            font-size: 18pt;
            font-weight: 600;
            margin: 30px 0 20px 0;
            page-break-after: avoid;
        }

        h3 {
            color: ${COLORS.secondary};
            font-size: 14pt;
            font-weight: 600;
            margin: 25px 0 15px 0;
            page-break-after: avoid;
        }

        p {
            margin-bottom: 12px;
            text-align: justify;
            orphans: 2;
            widows: 2;
        }

        ul, ol {
            margin: 15px 0;
            padding-left: 25px;
        }

        li {
            margin-bottom: 8px;
            orphans: 2;
            widows: 2;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            page-break-inside: avoid;
        }

        th {
            background-color: ${COLORS.primary};
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
        }

        td {
            padding: 10px 12px;
            border-bottom: 1px solid #E5E7EB;
        }

        tr:nth-child(even) {
            background-color: ${COLORS.lightGray};
        }

        .section {
            page-break-before: always;
            margin-top: 0;
        }

        .section:first-of-type {
            page-break-before: auto;
        }

        code {
            background-color: ${COLORS.lightGray};
            padding: 2px 4px;
            border-radius: 3px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 10pt;
        }

        pre {
            background-color: ${COLORS.lightGray};
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 9pt;
            line-height: 1.4;
            page-break-inside: avoid;
        }

        .executive-summary {
            background-color: ${COLORS.lightGray};
            padding: 25px;
            border-radius: 8px;
            margin: 30px 0;
            page-break-inside: avoid;
        }

        .highlight-box {
            background-color: #EEF2FF;
            border-left: 4px solid ${COLORS.primary};
            padding: 20px;
            margin: 20px 0;
            border-radius: 0 5px 5px 0;
        }

        strong {
            font-weight: 600;
            color: ${COLORS.secondary};
        }

        @media print {
            body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
    </style>
</head>
<body>
    <!-- Cover Page -->
    <div class="cover-page">
        <div>
            <h1 class="cover-title">MONAD HARMONY</h1>
            <div class="cover-subtitle">WHITEPAPER</div>
            <div class="cover-tagline">The World's First Blockchain-Integrated Smartwatch</div>
            <div class="cover-innovation">Transforming Human Activity into Digital Value</div>
            <div class="cover-protocol">Through Proof-of-Parallel-Life</div>
        </div>
        <div class="cover-footer">
            <span>Version 2.0</span>
            <span>Comprehensive Technical & Business Analysis</span>
            <span>December 2024</span>
        </div>
    </div>

    <!-- Table of Contents -->
    <div class="toc">
        <h1>TABLE OF CONTENTS</h1>`;

    // Generate TOC
    this.sections.forEach((section, index) => {
      html += `
        <div class="toc-item">
            <span class="toc-title">${index + 1}. ${section.title}</span>
            <span class="toc-page">${index + 3}</span>
        </div>`;
    });

    html += `
    </div>

    <!-- Main Content -->`;

    // Generate sections
    this.sections.forEach((section, index) => {
      const sectionHtml = md.render(section.content);
      
      html += `
    <div class="section">
        <h1>${section.title.toUpperCase()}</h1>
        ${sectionHtml}
    </div>`;
    });

    html += `
</body>
</html>`;

    return html;
  }

  async saveHTML() {
    const html = this.generateHTML();
    const outputPath = path.join(__dirname, '../public/whitepaper.html');
    await fs.writeFile(outputPath, html);
    return outputPath;
  }
}

// Main execution function
async function generateWhitepaperHTML() {
  try {
    console.log('🚀 Starting Monad Harmony Whitepaper HTML Generation...');
    
    // Read the markdown content
    const markdownPath = path.join(__dirname, '../public/comprehensive-whitepaper.md');
    const markdownContent = await fs.readFile(markdownPath, 'utf8');
    
    console.log('📖 Markdown content loaded successfully');
    
    // Initialize generator
    const generator = new SimpleWhitepaperGenerator(markdownContent);
    
    console.log('🎨 Generating professional HTML...');
    
    // Generate HTML
    const outputPath = await generator.saveHTML();
    
    console.log('✅ Professional Monad Harmony Whitepaper HTML generated successfully!');
    console.log(`📄 Saved to: ${outputPath}`);
    console.log('🌟 Features included:');
    console.log('  • Professional cover page with Monad branding');
    console.log('  • Comprehensive table of contents');
    console.log('  • Professional typography and formatting');
    console.log('  • Print-ready CSS for PDF conversion');
    console.log('  • Page numbers and headers');
    console.log('  • Blockchain industry standard presentation');
    console.log('');
    console.log('💡 To convert to PDF:');
    console.log('   Open the HTML file in Chrome/Edge and use Print > Save as PDF');
    console.log('   Or use: wkhtmltopdf whitepaper.html whitepaper.pdf');
    
    return outputPath;
  } catch (error) {
    console.error('❌ Error generating whitepaper HTML:', error);
    throw error;
  }
}

// Export for use as module or run directly
if (require.main === module) {
  generateWhitepaperHTML()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

module.exports = { generateWhitepaperHTML, SimpleWhitepaperGenerator };