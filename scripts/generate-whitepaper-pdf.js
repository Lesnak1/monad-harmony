const fs = require('fs-extra');
const path = require('path');
const MarkdownIt = require('markdown-it');
const PdfPrinter = require('pdfmake');

// Configure markdown parser
const md = new MarkdownIt({
  html: true,
  breaks: true,
  typographer: true
});

// Use built-in fonts for better compatibility
const fonts = {
  Roboto: {
    normal: Buffer.from(require('pdfmake/build/vfs_fonts.js').pdfMake.vfs['Roboto-Regular.ttf'], 'base64'),
    bold: Buffer.from(require('pdfmake/build/vfs_fonts.js').pdfMake.vfs['Roboto-Medium.ttf'], 'base64'),
    italics: Buffer.from(require('pdfmake/build/vfs_fonts.js').pdfMake.vfs['Roboto-Italic.ttf'], 'base64'),
    bolditalics: Buffer.from(require('pdfmake/build/vfs_fonts.js').pdfMake.vfs['Roboto-MediumItalic.ttf'], 'base64')
  }
};

// Colors and styling constants
const COLORS = {
  primary: '#6366F1',      // Modern purple (Monad brand color)
  secondary: '#1F2937',    // Dark gray
  accent: '#F59E0B',       // Gold accent
  text: '#111827',         // Almost black
  lightGray: '#F9FAFB',    // Light background
  mediumGray: '#6B7280',   // Medium gray
  white: '#FFFFFF'
};

class WhitepaperPDFGenerator {
  constructor(markdownContent) {
    this.content = markdownContent;
    this.printer = new PdfPrinter(fonts);
    this.tocPages = [];
    this.currentPage = 1;
    this.sections = [];
  }

  // Parse markdown and extract structure
  parseContent() {
    const lines = this.content.split('\n');
    let currentSection = null;
    let content = [];
    
    for (const line of lines) {
      // Skip the initial title and subtitle
      if (line.startsWith('# MONAD HARMONY WHITEPAPER') || 
          line.startsWith('## The World\'s First Blockchain-Integrated Smartwatch') ||
          line.startsWith('### Transforming Human Activity') ||
          line.startsWith('**Version 2.0') ||
          line.startsWith('*December 2024*') ||
          line === '---') {
        continue;
      }
      
      // Extract main sections
      if (line.startsWith('## ') && !line.includes('TABLE OF CONTENTS')) {
        if (currentSection) {
          this.sections.push({
            ...currentSection,
            content: content.join('\n')
          });
        }
        
        currentSection = {
          title: line.replace('## ', '').trim(),
          level: 2,
          pageNumber: this.currentPage
        };
        content = [];
        this.currentPage += this.estimatePages(line);
      } else if (line.startsWith('### ')) {
        content.push(line);
      } else {
        content.push(line);
      }
    }
    
    // Add final section
    if (currentSection) {
      this.sections.push({
        ...currentSection,
        content: content.join('\n')
      });
    }
  }

  // Estimate pages for section (rough estimation)
  estimatePages(content) {
    const wordCount = content.split(' ').length;
    return Math.max(1, Math.ceil(wordCount / 400)); // ~400 words per page
  }

  // Create professional cover page
  createCoverPage() {
    return {
      pageMargins: [0, 0, 0, 0],
      background: [
        {
          canvas: [
            {
              type: 'rect',
              x: 0,
              y: 0,
              w: 595,
              h: 842,
              color: COLORS.primary
            }
          ]
        }
      ],
      content: [
        {
          stack: [
            // Spacer
            { text: '', margin: [0, 80, 0, 0] },
            
            // Main title
            {
              text: 'MONAD HARMONY',
              style: 'coverTitle',
              alignment: 'center',
              color: COLORS.white
            },
            
            // Subtitle
            {
              text: 'WHITEPAPER',
              style: 'coverSubtitle',
              alignment: 'center',
              color: COLORS.white,
              margin: [0, 10, 0, 0]
            },
            
            // Tagline
            {
              text: 'The World\'s First Blockchain-Integrated Smartwatch',
              style: 'coverTagline',
              alignment: 'center',
              color: COLORS.white,
              margin: [0, 40, 0, 0]
            },
            
            // Innovation line
            {
              text: 'Transforming Human Activity into Digital Value',
              style: 'coverInnovation',
              alignment: 'center',
              color: COLORS.accent,
              margin: [0, 20, 0, 0]
            },
            
            // Protocol
            {
              text: 'Through Proof-of-Parallel-Life',
              style: 'coverProtocol',
              alignment: 'center',
              color: COLORS.white,
              margin: [0, 10, 0, 0]
            },
            
            // Spacer
            { text: '', margin: [0, 100, 0, 0] },
            
            // Version and date
            {
              columns: [
                {
                  text: 'Version 2.0',
                  style: 'coverVersion',
                  color: COLORS.white,
                  alignment: 'left'
                },
                {
                  text: 'December 2024',
                  style: 'coverVersion',
                  color: COLORS.white,
                  alignment: 'right'
                }
              ],
              margin: [60, 0, 60, 0]
            },
            
            // Bottom branding
            {
              text: 'Comprehensive Technical & Business Analysis',
              style: 'coverFooter',
              alignment: 'center',
              color: COLORS.white,
              margin: [0, 40, 0, 0]
            }
          ]
        }
      ],
      pageBreak: 'after'
    };
  }

  // Create table of contents
  createTableOfContents() {
    const tocItems = this.sections.map((section, index) => {
      return {
        columns: [
          {
            text: `${index + 1}. ${section.title}`,
            style: 'tocItem',
            width: '*'
          },
          {
            text: section.pageNumber.toString(),
            style: 'tocPage',
            width: 'auto',
            alignment: 'right'
          }
        ],
        margin: [0, 8, 0, 0]
      };
    });

    return {
      content: [
        {
          text: 'TABLE OF CONTENTS',
          style: 'sectionTitle',
          margin: [0, 40, 0, 40]
        },
        ...tocItems
      ],
      pageBreak: 'after'
    };
  }

  // Create executive summary page
  createExecutiveSummary() {
    return {
      content: [
        {
          text: 'EXECUTIVE SUMMARY',
          style: 'sectionTitle',
          margin: [0, 0, 0, 30]
        },
        {
          text: 'Monad Harmony represents a paradigm shift in Web3 user experience, introducing the world\'s first blockchain-native smartwatch that transforms daily human activities into verifiable digital value. Built exclusively for the Monad blockchain ecosystem, our revolutionary Proof-of-Parallel-Life (PoPL) protocol validates both physical and digital activities simultaneously, creating unprecedented synergies between real-world actions and on-chain value generation.',
          style: 'bodyText',
          margin: [0, 0, 0, 20]
        },
        
        // Key Innovations
        {
          text: 'Key Innovations',
          style: 'subsectionTitle',
          margin: [0, 20, 0, 15]
        },
        {
          ul: [
            { text: 'Proof-of-Parallel-Life Protocol: Dual-thread validation of physical and digital activities', style: 'bulletText' },
            { text: 'mJoule Token Economics: Non-transferable utility tokens generated through life activities', style: 'bulletText' },
            { text: 'Harmony Mesh Network: Decentralized presence validation infrastructure', style: 'bulletText' },
            { text: 'Digital Chimera Evolution: Dynamic NFTs that evolve based on user activities', style: 'bulletText' },
            { text: 'Military-Grade Security: Hardware-based key storage and biometric authentication', style: 'bulletText' }
          ],
          margin: [0, 0, 0, 20]
        },
        
        // Market Opportunity
        {
          text: 'Market Opportunity',
          style: 'subsectionTitle',
          margin: [0, 20, 0, 15]
        },
        {
          table: {
            headerRows: 1,
            widths: ['*', 'auto'],
            body: [
              [{ text: 'Market Segment', style: 'tableHeader' }, { text: 'Size', style: 'tableHeader' }],
              [{ text: 'Global smartwatch market (2024)', style: 'tableCell' }, { text: '$27.3B', style: 'tableCellBold' }],
              [{ text: 'Blockchain gaming market with active users', style: 'tableCell' }, { text: '$3.1B', style: 'tableCellBold' }],
              [{ text: 'Untapped market for blockchain wearables', style: 'tableCell' }, { text: '95%', style: 'tableCellBold' }]
            ]
          },
          margin: [0, 0, 0, 20]
        },
        
        // Financial Projections
        {
          text: 'Financial Projections',
          style: 'subsectionTitle',
          margin: [0, 20, 0, 15]
        },
        {
          ul: [
            { text: 'Year 1 Revenue Target: $70.4M from hardware sales', style: 'bulletText' },
            { text: '5-Year Revenue Projection: $2.1B across hardware, services, and ecosystem', style: 'bulletText' },
            { text: 'Break-even: Month 18 post-launch', style: 'bulletText' }
          ]
        }
      ],
      pageBreak: 'after'
    };
  }

  // Convert markdown section to PDF content
  convertMarkdownToPDF(markdownText, sectionTitle) {
    const lines = markdownText.split('\n');
    const content = [];
    
    // Add section title
    content.push({
      text: sectionTitle.toUpperCase(),
      style: 'sectionTitle',
      margin: [0, 0, 0, 30]
    });
    
    let currentList = null;
    let currentTable = null;
    let codeBlock = false;
    let codeContent = [];
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Skip empty lines at start
      if (!trimmedLine && content.length === 1) continue;
      
      // Handle code blocks
      if (trimmedLine.startsWith('```')) {
        if (codeBlock) {
          // End code block
          content.push({
            text: codeContent.join('\n'),
            style: 'codeBlock',
            margin: [0, 10, 0, 15]
          });
          codeContent = [];
          codeBlock = false;
        } else {
          // Start code block
          codeBlock = true;
        }
        continue;
      }
      
      if (codeBlock) {
        codeContent.push(line);
        continue;
      }
      
      // Handle headings
      if (trimmedLine.startsWith('### ')) {
        const title = trimmedLine.replace('### ', '');
        content.push({
          text: title,
          style: 'subsectionTitle',
          margin: [0, 25, 0, 15]
        });
        currentList = null;
        continue;
      }
      
      if (trimmedLine.startsWith('#### ')) {
        const title = trimmedLine.replace('#### ', '');
        content.push({
          text: title,
          style: 'subsubsectionTitle',
          margin: [0, 20, 0, 12]
        });
        currentList = null;
        continue;
      }
      
      // Handle tables
      if (trimmedLine.startsWith('|') && trimmedLine.endsWith('|')) {
        if (!currentTable) {
          currentTable = {
            table: {
              headerRows: 1,
              body: []
            },
            margin: [0, 10, 0, 15]
          };
        }
        
        const cells = trimmedLine.split('|').map(cell => cell.trim()).filter(cell => cell);
        
        // Skip separator rows
        if (!cells.every(cell => cell.match(/^-+$/))) {
          const isHeader = currentTable.table.body.length === 0;
          const row = cells.map(cell => ({
            text: cell.replace(/\*\*(.*?)\*\*/g, '$1'),
            style: isHeader ? 'tableHeader' : 'tableCell'
          }));
          currentTable.table.body.push(row);
        }
        continue;
      } else if (currentTable) {
        content.push(currentTable);
        currentTable = null;
      }
      
      // Handle lists
      if (trimmedLine.startsWith('- ')) {
        if (!currentList) {
          currentList = { ul: [], margin: [0, 5, 0, 15] };
        }
        const text = trimmedLine.replace(/^- /, '').replace(/\*\*(.*?)\*\*/g, '$1');
        currentList.ul.push({ text, style: 'bulletText' });
        continue;
      } else if (currentList) {
        content.push(currentList);
        currentList = null;
      }
      
      // Handle regular paragraphs
      if (trimmedLine && !trimmedLine.startsWith('#')) {
        const text = trimmedLine
          .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold markdown
          .replace(/`(.*?)`/g, '$1');      // Remove code markdown
        
        content.push({
          text,
          style: 'bodyText',
          margin: [0, 0, 0, 12]
        });
      }
    }
    
    // Add any remaining list or table
    if (currentList) content.push(currentList);
    if (currentTable) content.push(currentTable);
    
    return {
      content,
      pageBreak: 'after'
    };
  }

  // Generate the complete PDF
  async generatePDF() {
    this.parseContent();
    
    const docDefinition = {
      info: {
        title: 'Monad Harmony Whitepaper',
        author: 'Monad Harmony Team',
        subject: 'Blockchain-Integrated Smartwatch Technical Whitepaper',
        keywords: 'monad, blockchain, smartwatch, web3, wearable, defi, proof-of-life',
        creator: 'Monad Harmony PDF Generator',
        producer: 'pdfmake'
      },
      pageSize: 'A4',
      pageMargins: [60, 80, 60, 60],
      
      // Header and Footer
      header: function(currentPage, pageCount) {
        if (currentPage === 1) return null; // No header on cover page
        return {
          text: 'Monad Harmony Whitepaper',
          alignment: 'center',
          style: 'header',
          margin: [0, 30, 0, 0]
        };
      },
      
      footer: function(currentPage, pageCount) {
        if (currentPage === 1) return null; // No footer on cover page
        return {
          text: `Page ${currentPage - 1}`, // Adjust for cover page
          alignment: 'center',
          style: 'footer',
          margin: [0, 0, 0, 30]
        };
      },
      
      content: [
        // Cover page
        this.createCoverPage(),
        
        // Table of contents
        this.createTableOfContents(),
        
        // Executive summary
        this.createExecutiveSummary(),
        
        // Main content sections
        ...this.sections.slice(1).map(section => // Skip executive summary as we created custom one
          this.convertMarkdownToPDF(section.content, section.title)
        )
      ],
      
      styles: {
        // Cover page styles
        coverTitle: {
          fontSize: 48,
          bold: true,
          font: 'Roboto'
        },
        coverSubtitle: {
          fontSize: 24,
          bold: true,
          font: 'Roboto'
        },
        coverTagline: {
          fontSize: 18,
          font: 'Roboto'
        },
        coverInnovation: {
          fontSize: 16,
          bold: true,
          font: 'Roboto'
        },
        coverProtocol: {
          fontSize: 14,
          font: 'Roboto'
        },
        coverVersion: {
          fontSize: 12,
          font: 'Roboto'
        },
        coverFooter: {
          fontSize: 12,
          italics: true,
          font: 'Roboto'
        },
        
        // Content styles
        header: {
          fontSize: 10,
          color: COLORS.mediumGray
        },
        footer: {
          fontSize: 10,
          color: COLORS.mediumGray
        },
        sectionTitle: {
          fontSize: 24,
          bold: true,
          color: COLORS.primary,
          font: 'Roboto'
        },
        subsectionTitle: {
          fontSize: 18,
          bold: true,
          color: COLORS.secondary,
          font: 'Roboto'
        },
        subsubsectionTitle: {
          fontSize: 14,
          bold: true,
          color: COLORS.secondary,
          font: 'Roboto'
        },
        bodyText: {
          fontSize: 11,
          lineHeight: 1.4,
          color: COLORS.text,
          font: 'Roboto',
          alignment: 'justify'
        },
        bulletText: {
          fontSize: 11,
          lineHeight: 1.3,
          color: COLORS.text,
          font: 'Roboto'
        },
        codeBlock: {
          fontSize: 9,
          font: 'Courier',
          background: COLORS.lightGray,
          margin: [10, 10, 10, 10]
        },
        
        // Table styles
        tableHeader: {
          fontSize: 11,
          bold: true,
          color: COLORS.white,
          fillColor: COLORS.primary,
          font: 'Roboto'
        },
        tableCell: {
          fontSize: 10,
          color: COLORS.text,
          font: 'Roboto'
        },
        tableCellBold: {
          fontSize: 10,
          bold: true,
          color: COLORS.text,
          font: 'Roboto'
        },
        
        // TOC styles
        tocItem: {
          fontSize: 12,
          color: COLORS.text,
          font: 'Roboto'
        },
        tocPage: {
          fontSize: 12,
          color: COLORS.mediumGray,
          font: 'Roboto'
        }
      }
    };
    
    const pdfDoc = this.printer.createPdfKitDocument(docDefinition);
    return pdfDoc;
  }
}

// Main execution function
async function generateWhitepaperPDF() {
  try {
    console.log('🚀 Starting Monad Harmony Whitepaper PDF Generation...');
    
    // Read the markdown content
    const markdownPath = path.join(__dirname, '../public/comprehensive-whitepaper.md');
    const markdownContent = await fs.readFile(markdownPath, 'utf8');
    
    console.log('📖 Markdown content loaded successfully');
    
    // Initialize PDF generator
    const generator = new WhitepaperPDFGenerator(markdownContent);
    
    console.log('🎨 Generating professional PDF...');
    
    // Generate PDF
    const pdfDoc = await generator.generatePDF();
    
    // Save to file
    const outputPath = path.join(__dirname, '../public/whitepaper.pdf');
    const stream = fs.createWriteStream(outputPath);
    
    pdfDoc.pipe(stream);
    pdfDoc.end();
    
    return new Promise((resolve, reject) => {
      stream.on('finish', () => {
        console.log('✅ Professional Monad Harmony Whitepaper PDF generated successfully!');
        console.log(`📄 Saved to: ${outputPath}`);
        console.log('🌟 Features included:');
        console.log('  • Professional cover page with Monad branding');
        console.log('  • Comprehensive table of contents');
        console.log('  • Executive summary with key highlights');
        console.log('  • Professional typography and formatting');
        console.log('  • Tables, code blocks, and structured content');
        console.log('  • Page numbers and headers');
        console.log('  • Blockchain industry standard presentation');
        resolve(outputPath);
      });
      
      stream.on('error', reject);
    });
  } catch (error) {
    console.error('❌ Error generating whitepaper PDF:', error);
    throw error;
  }
}

// Export for use as module or run directly
if (require.main === module) {
  generateWhitepaperPDF()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

module.exports = { generateWhitepaperPDF, WhitepaperPDFGenerator };