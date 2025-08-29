'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Download, FileText, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SimpleCursor } from '@/components/ui/simple-cursor';

export default function FullWhitepaperPage() {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch the comprehensive whitepaper content
    fetch('/comprehensive-whitepaper.md')
      .then(response => response.text())
      .then(text => {
        setContent(text);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Failed to load whitepaper:', error);
        setIsLoading(false);
      });
  }, []);

  // Simple markdown to HTML converter for basic formatting
  const renderMarkdown = (markdown: string) => {
    return markdown
      // Headers
      .replace(/^# (.+)$/gm, '<h1 class="text-4xl font-bold text-gradient mb-6 mt-8">$1</h1>')
      .replace(/^## (.+)$/gm, '<h2 class="text-3xl font-bold text-white mb-4 mt-8">$1</h2>')
      .replace(/^### (.+)$/gm, '<h3 class="text-2xl font-bold text-primary-400 mb-3 mt-6">$1</h3>')
      .replace(/^#### (.+)$/gm, '<h4 class="text-xl font-semibold text-secondary-400 mb-2 mt-4">$1</h4>')
      // Bold and italic
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-primary-400 font-semibold">$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em class="text-secondary-400 italic">$1</em>')
      // Code blocks
      .replace(/```([^`]+)```/g, '<pre class="bg-void-900 border border-white/10 rounded-lg p-4 my-4 overflow-x-auto"><code class="text-green-400 text-sm">$1</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code class="bg-primary-500/20 text-primary-300 px-2 py-1 rounded text-sm">$1</code>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary-400 hover:text-primary-300 underline transition-colors">$1</a>')
      // List items
      .replace(/^- (.+)$/gm, '<li class="flex items-start mb-2"><span class="text-primary-400 mr-3">•</span><span class="text-gray-300">$1</span></li>')
      // Paragraphs (basic)
      .replace(/^\n(.+)$/gm, '<p class="text-gray-300 mb-4 leading-relaxed">$1</p>')
      // Line breaks
      .replace(/\n/g, '<br>');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-void-950 custom-cursor flex items-center justify-center">
        <SimpleCursor />
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-400 mb-4"></div>
          <p className="text-gray-400">Loading comprehensive whitepaper...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void-950 custom-cursor">
      <SimpleCursor />
      
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-void-950/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a
              href="/whitepaper"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Overview</span>
            </a>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/whitepaper.pdf';
                  link.download = 'Monad-Harmony-Whitepaper.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full border border-primary-500/20 mb-6">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Comprehensive Whitepaper</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">
              Monad Harmony
              <span className="block text-gradient">Technical Documentation</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The complete technical specification and implementation guide for the world's first blockchain-integrated smartwatch ecosystem.
            </p>
          </div>

          {/* Document Content */}
          <div className="bg-void-900/30 border border-white/10 rounded-2xl p-8 lg:p-12">
            <div className="prose prose-lg prose-invert max-w-none">
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: renderMarkdown(content) 
                }}
                className="whitepaper-content"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gradient mb-4">Ready to Join the Revolution?</h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Be part of the future where human activity becomes digital value. Join our whitelist for exclusive early access to Monad Harmony.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="btn-glow">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Join Whitelist
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/whitepaper.pdf';
                    link.download = 'Monad-Harmony-Whitepaper.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}