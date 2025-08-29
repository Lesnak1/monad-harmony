'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Download, Calendar, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const pressReleases = [
  {
    date: '2024-03-15',
    title: 'Monad Harmony Unveils Revolutionary Proof-of-Parallel-Life Protocol',
    excerpt: 'World\'s first blockchain smartwatch introduces dual-thread validation system for physical and digital activities.',
    link: '#',
    category: 'Product Launch'
  },
  {
    date: '2024-02-28',
    title: 'Series A Funding: $50M to Accelerate Blockchain Wearables',
    excerpt: 'Led by Paradigm and a16z, funding will drive hardware development and ecosystem expansion.',
    link: '#',
    category: 'Funding'
  },
  {
    date: '2024-02-10',
    title: 'Partnership Announced with Monad Labs for Next-Gen DePIN Infrastructure',
    excerpt: 'Strategic collaboration brings enterprise-grade blockchain integration to consumer wearables.',
    link: '#',
    category: 'Partnership'
  },
  {
    date: '2024-01-20',
    title: 'Harmony Mesh Network Beta Testing Begins',
    excerpt: 'Closed beta program launches with 1,000 early adopters testing decentralized validation network.',
    link: '#',
    category: 'Technology'
  }
];

const mediaKit = [
  {
    name: 'Brand Guidelines',
    description: 'Complete brand identity, logo variations, and usage guidelines',
    format: 'PDF',
    size: '2.5 MB'
  },
  {
    name: 'Product Images',
    description: 'High-resolution photos of all three watch editions',
    format: 'ZIP',
    size: '85 MB'
  },
  {
    name: 'Executive Headshots',
    description: 'Professional photos of leadership team',
    format: 'ZIP',
    size: '15 MB'
  },
  {
    name: 'Technical Specifications',
    description: 'Detailed hardware and software specifications',
    format: 'PDF',
    size: '1.2 MB'
  }
];

export default function PressPage() {
  return (
    <div className="relative min-h-screen bg-void-950">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary-900/10 via-transparent to-transparent" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-void-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400 hover:text-white transition-colors">Back to Home</span>
            </Link>
            <div className="text-xl font-display font-bold text-gradient">Press Center</div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary-500/10 text-primary-400 border-primary-500/20">
              Media & Press
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Press <span className="text-gradient">Center</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Latest news, press releases, and media resources for Monad Harmony.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Press Releases */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-8">Recent Press Releases</h2>
              <div className="space-y-6">
                {pressReleases.map((release, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="text-xs">
                        {release.category}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(release.date).toLocaleDateString()}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-400 transition-colors">
                      {release.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{release.excerpt}</p>
                    <Button variant="ghost" size="sm" className="text-primary-400 hover:text-primary-300">
                      Read More <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Media Kit & Resources */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-8">Media Kit & Resources</h2>
              
              {/* Contact Information */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Press Contact</h3>
                <div className="space-y-3 text-gray-400">
                  <div>
                    <strong className="text-white">Sarah Chen</strong><br />
                    Director of Communications<br />
                    <a href="mailto:press@monadharmony.com" className="text-primary-400 hover:text-primary-300">
                      press@monadharmony.com
                    </a><br />
                    +1 (555) 123-4567
                  </div>
                </div>
              </Card>

              {/* Media Kit Downloads */}
              <div className="space-y-4">
                {mediaKit.map((item, index) => (
                  <Card key={index} className="p-4 group hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{item.name}</h4>
                        <p className="text-sm text-gray-400 mb-2">{item.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{item.format}</span>
                          <span>{item.size}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-primary-400">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 mt-8">
                <h3 className="text-lg font-semibold mb-4">Awards & Recognition</h3>
                <div className="space-y-3 text-sm text-gray-400">
                  <div>🏆 CES 2024 Innovation Award Winner</div>
                  <div>⭐ Fast Company Most Innovative Companies 2024</div>
                  <div>🚀 TechCrunch Startup Battlefield Finalist</div>
                  <div>💎 Red Dot Design Award 2024</div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}