'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="relative min-h-screen bg-void-950 flex items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary-900/10 via-transparent to-transparent" />
      
      {/* Loading Content */}
      <div className="text-center">
        <motion.div
          className="w-16 h-16 mx-auto mb-6 border-4 border-primary-500 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <h2 className="text-xl font-display font-semibold mb-2 text-gradient">
          Loading
        </h2>
        
        <p className="text-gray-400 text-sm">
          Preparing your Harmony experience...
        </p>
      </div>
    </div>
  );
}