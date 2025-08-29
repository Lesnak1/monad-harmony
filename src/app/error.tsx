'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="relative min-h-screen bg-void-950 flex items-center justify-center px-6">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-red-900/10 via-transparent to-transparent" />
      
      {/* Error Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-md mx-auto"
      >
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-3xl lg:text-4xl font-display font-bold mb-4">
          Something went <span className="text-gradient">wrong!</span>
        </h1>
        
        <p className="text-gray-400 mb-8 leading-relaxed">
          We encountered an unexpected error. This has been logged and our team will investigate the issue.
        </p>

        {process.env.NODE_ENV === 'development' && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-left">
            <p className="text-red-300 text-sm font-mono">
              <strong>Error:</strong> {error.message}
            </p>
            {error.digest && (
              <p className="text-red-400 text-xs mt-2">
                <strong>Digest:</strong> {error.digest}
              </p>
            )}
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => reset()}
            className="btn-glow cursor-hover"
          >
            <RefreshCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
          
          <Button 
            variant="outline" 
            asChild
            className="border-white/20 text-white hover:bg-white/10 cursor-hover"
          >
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}