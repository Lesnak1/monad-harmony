'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Shield, Wifi, Battery } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const accessories = [
  {
    name: 'Harmony Charging Dock',
    price: '$129',
    image: '/api/placeholder/400/300',
    description: 'Wireless charging dock with built-in mesh network node',
    features: [
      'Qi wireless charging',
      'Mesh network amplifier',
      'LED status indicators',
      'Premium aluminum build'
    ],
    category: 'Charging',
    popular: true
  },
  {
    name: 'Sport Loop Band',
    price: '$49',
    image: '/api/placeholder/400/300',
    description: 'Breathable sport loop with quick-release mechanism',
    features: [
      'Moisture-wicking fabric',
      'Quick-release pins',
      'Multiple color options',
      'Adjustable sizing'
    ],
    category: 'Bands'
  },
  {
    name: 'Leather Classic Band',
    price: '$89',
    image: '/api/placeholder/400/300',
    description: 'Premium leather band with magnetic clasp',
    features: [
      'Italian leather',
      'Magnetic clasp',
      'Water resistant',
      'Professional finish'
    ],
    category: 'Bands'
  },
  {
    name: 'Titanium Link Bracelet',
    price: '$199',
    image: '/api/placeholder/400/300',
    description: 'Brushed titanium bracelet with custom links',
    features: [
      'Grade 5 titanium',
      'Butterfly clasp',
      'Custom link sizing',
      'Hypoallergenic'
    ],
    category: 'Bands'
  },
  {
    name: 'Travel Charging Case',
    price: '$79',
    image: '/api/placeholder/400/300',
    description: 'Portable charging case for extended adventures',
    features: [
      '7-day battery life',
      'USB-C charging',
      'Protective padding',
      'Compact design'
    ],
    category: 'Charging'
  },
  {
    name: 'Screen Protector Kit',
    price: '$29',
    image: '/api/placeholder/400/300',
    description: 'Sapphire-grade screen protection with easy installation',
    features: [
      'Sapphire-grade hardness',
      'Anti-fingerprint coating',
      '99% transparency',
      'Easy installation kit'
    ],
    category: 'Protection'
  }
];

const categories = ['All', 'Charging', 'Bands', 'Protection'];

export default function AccessoriesPage() {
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
            <div className="text-xl font-display font-bold text-gradient">Accessories</div>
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
              Premium Accessories
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Complete Your <span className="text-gradient">Harmony</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Premium accessories designed to enhance your Monad Harmony experience with style and functionality.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center mb-12"
          >
            <div className="flex gap-2 bg-black/20 backdrop-blur-md rounded-full p-2 border border-white/10">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 text-gray-400 hover:text-white hover:bg-white/10"
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Accessories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accessories.map((accessory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative"
              >
                {accessory.popular && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-primary-600 text-white text-xs">Popular</Badge>
                  </div>
                )}
                
                <Card className="card-glow h-full overflow-hidden group hover:shadow-2xl transition-all duration-300">
                  {/* Product Image */}
                  <div className="aspect-[4/3] bg-gradient-to-br from-secondary-800 to-secondary-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="text-xs">
                        {accessory.category}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-primary-500/20 rounded-full flex items-center justify-center">
                        {accessory.category === 'Charging' && <Zap className="w-12 h-12 text-primary-400" />}
                        {accessory.category === 'Bands' && <Shield className="w-12 h-12 text-primary-400" />}
                        {accessory.category === 'Protection' && <Shield className="w-12 h-12 text-primary-400" />}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold group-hover:text-primary-400 transition-colors">
                        {accessory.name}
                      </h3>
                      <div className="text-lg font-bold text-gradient">
                        {accessory.price}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-4">
                      {accessory.description}
                    </p>
                    
                    <ul className="space-y-1 mb-6">
                      {accessory.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs text-gray-300">
                          <div className="w-1 h-1 bg-primary-400 rounded-full mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button size="sm" className="w-full">
                      Add to Cart
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Bundle Offer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16"
          >
            <Card className="p-8 text-center bg-gradient-to-r from-primary-900/20 to-secondary-900/20 border-primary-500/20">
              <h2 className="text-3xl font-bold mb-4">
                Complete <span className="text-gradient">Harmony Bundle</span>
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Get all essential accessories at a 20% discount when you pre-order any Monad Harmony watch.
              </p>
              <div className="flex items-center justify-center space-x-8 mb-8">
                <div>
                  <div className="text-2xl font-bold text-gray-400 line-through">$495</div>
                  <div className="text-sm text-gray-500">Regular Price</div>
                </div>
                <div className="text-4xl font-bold text-primary-400">→</div>
                <div>
                  <div className="text-4xl font-bold text-gradient">$396</div>
                  <div className="text-sm text-primary-400">Bundle Price</div>
                </div>
              </div>
              <Button size="lg" className="btn-glow">
                Add Bundle to Pre-Order
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}