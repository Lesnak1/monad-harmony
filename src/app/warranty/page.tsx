'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Clock, Wrench, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SimpleCursor } from '@/components/ui/simple-cursor';

const warrantyLevels = [
  {
    edition: 'Pathfinder',
    price: '$499',
    warranty: '1 Year',
    coverage: 'Standard',
    color: 'from-gray-500 to-gray-600',
    features: [
      'Manufacturing defects',
      'Hardware component failure',
      'Software support updates',
      'Basic repair service'
    ]
  },
  {
    edition: 'Vanguard',
    price: '$899',
    warranty: '2 Years',
    coverage: 'Enhanced',
    color: 'from-primary-500 to-primary-600',
    features: [
      'All Pathfinder coverage',
      'Accidental damage (1x per year)',
      'Priority repair service',
      'Extended software support'
    ]
  },
  {
    edition: 'Oracle',
    price: 'Invitation Only',
    warranty: 'Lifetime',
    coverage: 'Comprehensive',
    color: 'from-yellow-500 to-orange-600',
    features: [
      'Lifetime hardware coverage',
      'Unlimited accidental damage',
      'White-glove repair service',
      'Lifetime software updates'
    ]
  }
];

const serviceTypes = [
  {
    icon: Shield,
    title: 'Manufacturing Defects',
    description: 'Coverage for all factory defects and component failures under normal use',
    timeframe: 'Warranty Period'
  },
  {
    icon: Wrench,
    title: 'Repair Service',
    description: 'Professional repair service with genuine Monad Harmony components',
    timeframe: '5-10 Business Days'
  },
  {
    icon: RefreshCw,
    title: 'Replacement Program',
    description: 'Device replacement for irreparable damage or multiple failures',
    timeframe: '3-5 Business Days'
  },
  {
    icon: Clock,
    title: 'Extended Support',
    description: 'Optional extended warranty available for purchase after standard warranty expires',
    timeframe: 'Up to 5 Years'
  }
];

export default function WarrantyPage() {
  return (
    <div className="relative min-h-screen bg-void-950 custom-cursor">
      {/* Custom cursor */}
      <SimpleCursor />
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary-900/10 via-transparent to-transparent" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-void-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 cursor-hover">
              <ArrowLeft className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400 hover:text-white transition-colors">Back to Home</span>
            </Link>
            <div className="text-xl font-display font-bold text-gradient">Warranty & Returns</div>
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
              Warranty & Support
            </Badge>
            <h1 className="section-title mb-6">
              Premium <span className="text-gradient">Protection</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive warranty coverage and return policy for all Monad Harmony products, ensuring your investment is protected.
            </p>
          </motion.div>

          {/* Warranty Levels */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {warrantyLevels.map((level, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={index === 1 ? 'lg:-mt-8' : ''}
              >
                <Card className={`p-6 h-full text-center relative overflow-hidden ${
                  index === 1 ? 'ring-2 ring-primary-500/50 shadow-primary-500/25' : ''
                }`}>
                  {index === 1 && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                      <Badge className="bg-primary-600 text-white">Most Popular</Badge>
                    </div>
                  )}
                  
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${level.color} rounded-full flex items-center justify-center`}>
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="card-title text-2xl mb-2">{level.edition}</h3>
                  <div className="text-lg text-gray-400 mb-1">{level.price}</div>
                  <div className="text-3xl font-bold text-gradient mb-2">{level.warranty}</div>
                  <div className="text-sm text-primary-400 mb-6">{level.coverage} Coverage</div>
                  
                  <ul className="space-y-2 mb-6 text-left">
                    {level.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Service Types */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {serviceTypes.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full text-center hover:shadow-lg transition-all duration-300">
                  <div className="text-primary-400 mb-4 flex justify-center">
                    <service.icon size={32} />
                  </div>
                  <h3 className="card-title text-lg mb-2">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-3">{service.description}</p>
                  <div className="text-xs text-primary-400 bg-primary-500/10 px-2 py-1 rounded">
                    {service.timeframe}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Detailed Terms */}
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* What's Covered */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">What's Covered</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="card-title text-lg mb-3">✅ Covered Items</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Manufacturing defects in materials and workmanship</li>
                      <li>• Hardware component failures under normal use</li>
                      <li>• Battery degradation below 80% capacity</li>
                      <li>• Display defects and touch sensitivity issues</li>
                      <li>• Sensor malfunction or calibration errors</li>
                      <li>• Water damage within IP rating specifications</li>
                      <li>• Software defects and compatibility issues</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="card-title text-lg mb-3">❌ Not Covered</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Damage from misuse, abuse, or accidents</li>
                      <li>• Normal wear and tear (scratches, scuffs)</li>
                      <li>• Damage from unauthorized repairs</li>
                      <li>• Lost or stolen devices</li>
                      <li>• Damage from extreme environments</li>
                      <li>• Third-party software or app issues</li>
                      <li>• Cosmetic damage that doesn't affect function</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Return Policy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">Return Policy</h2>
                
                <div className="space-y-6">
                  <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                    <h3 className="text-green-200 font-semibold mb-2">30-Day Return Window</h3>
                    <p className="text-gray-400 text-sm">
                      Return your Monad Harmony device within 30 days of delivery for a full refund, 
                      no questions asked. Device must be in original condition with all accessories.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="card-title text-lg mb-3">Return Process</h3>
                      <ol className="text-gray-400 space-y-2 text-sm">
                        <li>1. Contact support to initiate return</li>
                        <li>2. Receive prepaid shipping label</li>
                        <li>3. Pack device in original packaging</li>
                        <li>4. Drop off at designated carrier</li>
                        <li>5. Receive refund within 5-10 business days</li>
                      </ol>
                    </div>
                    <div>
                      <h3 className="card-title text-lg mb-3">Refund Details</h3>
                      <ul className="text-gray-400 space-y-2 text-sm">
                        <li>• Full purchase price refunded</li>
                        <li>• Original shipping costs refunded</li>
                        <li>• Return shipping is free</li>
                        <li>• Refund to original payment method</li>
                        <li>• Processing time: 5-10 business days</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Support Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Card className="p-8 bg-gradient-to-r from-primary-900/20 to-secondary-900/20 border-primary-500/20">
                <h2 className="section-title text-2xl mb-6">Warranty Support</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="card-title text-lg mb-3">Contact Methods</h3>
                    <div className="space-y-3 text-gray-400 text-sm">
                      <div>
                        <strong className="text-white">Email Support:</strong><br />
                        <a href="mailto:support@monadharmony.com" className="text-primary-400 hover:text-primary-300 cursor-hover">
                          support@monadharmony.com
                        </a><br />
                        <span className="text-xs">Response within 24 hours</span>
                      </div>
                      <div>
                        <strong className="text-white">Phone Support:</strong><br />
                        +1 (800) 555-HARMONY<br />
                        <span className="text-xs">Mon-Fri 9AM-6PM PST</span>
                      </div>
                      <div>
                        <strong className="text-white">Live Chat:</strong><br />
                        Available on our website<br />
                        <span className="text-xs">24/7 automated + business hours live agent</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="card-title text-lg mb-3">Required Information</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Serial number (found in device settings)</li>
                      <li>• Proof of purchase (order confirmation)</li>
                      <li>• Description of the issue</li>
                      <li>• Photos/videos if applicable</li>
                      <li>• Troubleshooting steps attempted</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}