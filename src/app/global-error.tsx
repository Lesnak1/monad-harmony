'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global Error:', error);
  }, [error]);

  return (
    <html>
      <body className="bg-void-950 text-white min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <h1 className="text-3xl font-bold mb-4 text-red-400">Application Error</h1>
          <p className="text-gray-400 mb-6">
            Something went wrong! Please try refreshing the page.
          </p>
          
          {process.env.NODE_ENV === 'development' && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded text-left">
              <p className="text-red-300 text-sm">
                <strong>Error:</strong> {error.message}
              </p>
              {error.digest && (
                <p className="text-red-400 text-xs mt-2">
                  <strong>Digest:</strong> {error.digest}
                </p>
              )}
            </div>
          )}
          
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}