'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Eye, Lock, Server, Users, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SimpleCursor } from '@/components/ui/simple-cursor';

const privacyPrinciples = [
  {
    icon: Lock,
    title: 'Data Minimization',
    description: 'We collect only the data necessary for service functionality and user experience enhancement.'
  },
  {
    icon: Shield,
    title: 'Biometric Security',
    description: 'All biometric data is processed locally on-device using secure enclaves and never transmitted.'
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Complete transparency about data collection, processing, and sharing practices.'
  },
  {
    icon: Server,
    title: 'Data Sovereignty',
    description: 'Users maintain full control over their personal data with granular permission settings.'
  }
];

export default function PrivacyPage() {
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
            <div className="text-xl font-display font-bold text-gradient">Privacy Policy</div>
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
              Privacy & Data Protection
            </Badge>
            <h1 className="section-title mb-6">
              Your Privacy <span className="text-gradient">Matters</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive privacy policy governing how we collect, use, protect, and manage your personal and biometric data.
            </p>
            <div className="mt-6 text-sm text-gray-500">
              Last Updated: March 15, 2024 • Effective: March 15, 2024
            </div>
          </motion.div>

          {/* Privacy Principles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {privacyPrinciples.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full text-center hover:shadow-lg transition-all duration-300">
                  <div className="text-primary-400 mb-4 flex justify-center">
                    <principle.icon size={32} />
                  </div>
                  <h3 className="card-title text-lg mb-2">{principle.title}</h3>
                  <p className="text-gray-400 text-sm">{principle.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main Privacy Policy Content */}
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Data Collection */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">1. Information We Collect</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="card-title text-lg mb-3">Biometric Data</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Heart rate, heart rate variability (HRV)</li>
                      <li>• Blood oxygen saturation (SpO2)</li>
                      <li>• Skin temperature and galvanic skin response</li>
                      <li>• Motion and activity patterns</li>
                      <li>• Sleep quality metrics</li>
                      <li>• Fingerprint authentication data (stored locally)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="card-title text-lg mb-3">Location Data</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• GPS coordinates for activity tracking</li>
                      <li>• Altitude and movement patterns</li>
                      <li>• Mesh network proximity data</li>
                      <li>• Environmental context (weather, air quality)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="card-title text-lg mb-3">Blockchain Data</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Wallet addresses (pseudonymous)</li>
                      <li>• Transaction history and patterns</li>
                      <li>• Smart contract interactions</li>
                      <li>• mJoule mining and staking activities</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Data Usage */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">2. How We Use Your Information</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="card-title text-lg mb-3">Primary Uses</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Health and fitness insights</li>
                      <li>• Proof-of-Parallel-Life validation</li>
                      <li>• mJoule token mining calculations</li>
                      <li>• Device functionality and security</li>
                      <li>• Personalized recommendations</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="card-title text-lg mb-3">Secondary Uses</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Product improvement and research</li>
                      <li>• Anonymized population health studies</li>
                      <li>• Network optimization and security</li>
                      <li>• Customer support and troubleshooting</li>
                      <li>• Fraud prevention and compliance</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Data Security */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">3. Data Security & Protection</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="card-title text-lg mb-3">Technical Safeguards</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-primary-500/10 p-4 rounded-lg border border-primary-500/20">
                        <h4 className="text-white font-semibold mb-2">Hardware Level</h4>
                        <ul className="text-gray-400 text-sm space-y-1">
                          <li>• Secure Enclave processing</li>
                          <li>• Hardware Security Module</li>
                          <li>• Tamper detection circuits</li>
                          <li>• ECC-P256 encryption</li>
                        </ul>
                      </div>
                      <div className="bg-secondary-500/10 p-4 rounded-lg border border-secondary-500/20">
                        <h4 className="text-white font-semibold mb-2">Software Level</h4>
                        <ul className="text-gray-400 text-sm space-y-1">
                          <li>• End-to-end encryption</li>
                          <li>• Zero-knowledge proofs</li>
                          <li>• Regular security audits</li>
                          <li>• Automatic security updates</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* User Rights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">4. Your Rights & Controls</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="card-title text-lg mb-3">GDPR Rights (EU Users)</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Right to access your data</li>
                      <li>• Right to rectification</li>
                      <li>• Right to erasure ('right to be forgotten')</li>
                      <li>• Right to restrict processing</li>
                      <li>• Right to data portability</li>
                      <li>• Right to object to processing</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="card-title text-lg mb-3">CCPA Rights (CA Residents)</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Right to know what personal information is collected</li>
                      <li>• Right to delete personal information</li>
                      <li>• Right to opt-out of sale of personal information</li>
                      <li>• Right to non-discrimination for exercising rights</li>
                      <li>• Right to request data portability</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Contact & Compliance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <Card className="p-8 bg-gradient-to-r from-primary-900/20 to-secondary-900/20 border-primary-500/20">
                <div className="flex items-start space-x-4">
                  <AlertCircle className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h2 className="card-title text-xl mb-4">Data Protection Contact</h2>
                    <div className="space-y-3 text-gray-400">
                      <p>
                        <strong className="text-white">Data Protection Officer:</strong><br />
                        Dr. Elena Vasquez, CIPP/E, CIPM<br />
                        <a href="mailto:privacy@monadharmony.com" className="text-primary-400 hover:text-primary-300 cursor-hover">
                          privacy@monadharmony.com
                        </a>
                      </p>
                      <p>
                        <strong className="text-white">EU Representative:</strong><br />
                        Monad Harmony EU Ltd.<br />
                        Grafton Street 123, Dublin, Ireland<br />
                        <a href="mailto:eu-privacy@monadharmony.com" className="text-primary-400 hover:text-primary-300 cursor-hover">
                          eu-privacy@monadharmony.com
                        </a>
                      </p>
                      <p className="text-sm">
                        Response time for privacy requests: 5-10 business days<br />
                        Urgent privacy concerns: Within 24 hours
                      </p>
                    </div>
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