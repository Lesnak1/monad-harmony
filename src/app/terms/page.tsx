'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, FileText, AlertTriangle, Shield, Gavel } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SimpleCursor } from '@/components/ui/simple-cursor';

const keyTerms = [
  {
    icon: Shield,
    title: 'Service Agreement',
    description: 'Terms governing the use of Monad Harmony devices and services'
  },
  {
    icon: Gavel,
    title: 'Liability & Warranties',
    description: 'Limitation of liability and warranty terms for all products'
  },
  {
    icon: FileText,
    title: 'Intellectual Property',
    description: 'Protection of proprietary technology and user-generated content'
  },
  {
    icon: AlertTriangle,
    title: 'Risk Disclosure',
    description: 'Important risks associated with blockchain and cryptocurrency features'
  }
];

export default function TermsPage() {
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
            <div className="text-xl font-display font-bold text-gradient">Terms of Service</div>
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
              Terms & Conditions
            </Badge>
            <h1 className="section-title mb-6">
              Terms of <span className="text-gradient">Service</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Legal terms and conditions governing your use of Monad Harmony products, services, and blockchain features.
            </p>
            <div className="mt-6 text-sm text-gray-500">
              Last Updated: March 15, 2024 • Effective: March 15, 2024
            </div>
          </motion.div>

          {/* Key Terms Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {keyTerms.map((term, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full text-center hover:shadow-lg transition-all duration-300">
                  <div className="text-primary-400 mb-4 flex justify-center">
                    <term.icon size={32} />
                  </div>
                  <h3 className="card-title text-lg mb-2">{term.title}</h3>
                  <p className="text-gray-400 text-sm">{term.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Terms Content */}
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Acceptance of Terms */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">1. Acceptance of Terms</h2>
                <div className="space-y-4 text-gray-400">
                  <p>
                    By purchasing, using, or accessing any Monad Harmony product or service, you agree to be bound by these Terms of Service ("Terms"). 
                    These Terms constitute a legally binding agreement between you and Monad Harmony Inc. ("Company", "we", "us", or "our").
                  </p>
                  <p>
                    If you do not agree to these Terms, you may not use our products or services. Your continued use of our products constitutes acceptance of any modifications to these Terms.
                  </p>
                  <div className="bg-primary-500/10 p-4 rounded-lg border border-primary-500/20">
                    <p className="text-primary-200">
                      <strong>Important:</strong> These Terms include mandatory arbitration provisions and class action waivers that affect your legal rights.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Product & Service Terms */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">2. Product & Service Terms</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="card-title text-lg mb-3">Hardware Products</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• All hardware sales are final after the 30-day return period</li>
                      <li>• Warranty terms vary by product edition (1-3 years)</li>
                      <li>• Unauthorized modifications void warranty and may disable features</li>
                      <li>• Regular software updates are required for optimal functionality</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="card-title text-lg mb-3">Blockchain Services</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• mJoule tokens are utility tokens, not securities or investments</li>
                      <li>• Proof-of-Parallel-Life mining requires active participation</li>
                      <li>• Network fees and gas costs are user responsibility</li>
                      <li>• We do not guarantee token value or market liquidity</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="card-title text-lg mb-3">Software & Updates</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Software updates may modify features or introduce new terms</li>
                      <li>• Beta features are provided "as is" without warranty</li>
                      <li>• Third-party app integrations are subject to separate terms</li>
                      <li>• We reserve the right to discontinue features with reasonable notice</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* User Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">3. User Responsibilities</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="card-title text-lg mb-3">Device Usage</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Use device only for lawful purposes</li>
                      <li>• Maintain device security and protect access credentials</li>
                      <li>• Do not attempt to circumvent security measures</li>
                      <li>• Report security vulnerabilities responsibly</li>
                      <li>• Comply with all local laws and regulations</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="card-title text-lg mb-3">Account & Data</h3>
                    <ul className="text-gray-400 space-y-2 text-sm">
                      <li>• Provide accurate information during registration</li>
                      <li>• Maintain confidentiality of account credentials</li>
                      <li>• Immediately report unauthorized access</li>
                      <li>• Backup important data and wallet information</li>
                      <li>• Accept responsibility for all account activity</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Risk Disclosures */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <Card className="p-8 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-red-500/20">
                <h2 className="section-title text-2xl mb-6">4. Risk Disclosures</h2>
                
                <div className="space-y-6">
                  <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                    <h3 className="text-red-200 font-semibold mb-2">Cryptocurrency Risks</h3>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Token values may fluctuate significantly or become worthless</li>
                      <li>• Blockchain transactions are generally irreversible</li>
                      <li>• Regulatory changes may affect token utility or legality</li>
                      <li>• Network congestion may delay or increase transaction costs</li>
                    </ul>
                  </div>

                  <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/20">
                    <h3 className="text-orange-200 font-semibold mb-2">Health & Fitness Risks</h3>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Device readings are for informational purposes only</li>
                      <li>• Not a substitute for professional medical advice</li>
                      <li>• May not detect all health conditions or emergencies</li>
                      <li>• Accuracy may vary based on individual physiology</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
                    <h3 className="text-yellow-200 font-semibold mb-2">Technology Risks</h3>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Software bugs may cause data loss or device malfunction</li>
                      <li>• Network connectivity issues may affect functionality</li>
                      <li>• Third-party service integrations may fail or change</li>
                      <li>• Device may become obsolete due to technology advances</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Limitation of Liability */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <Card className="p-8">
                <h2 className="section-title text-2xl mb-6">5. Limitation of Liability</h2>
                
                <div className="space-y-4 text-gray-400">
                  <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, MONAD HARMONY SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, 
                    SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, 
                    GOODWILL, OR OTHER INTANGIBLE LOSSES.
                  </p>
                  <p>
                    OUR TOTAL LIABILITY TO YOU FOR ANY CLAIMS ARISING OUT OF OR RELATED TO THESE TERMS OR OUR PRODUCTS 
                    SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE PRODUCT OR SERVICE IN THE TWELVE MONTHS PRECEDING THE CLAIM.
                  </p>
                  <div className="bg-secondary-500/10 p-4 rounded-lg border border-secondary-500/20">
                    <p className="text-secondary-200">
                      <strong>Jurisdiction Note:</strong> Some jurisdictions do not allow certain limitations of liability. 
                      In such cases, our liability is limited to the fullest extent permitted by applicable law.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Governing Law */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <Card className="p-8 bg-gradient-to-r from-primary-900/20 to-secondary-900/20 border-primary-500/20">
                <h2 className="section-title text-2xl mb-6">6. Governing Law & Disputes</h2>
                
                <div className="space-y-4 text-gray-400">
                  <p>
                    These Terms are governed by the laws of Delaware, United States, without regard to conflict of law principles. 
                    Any disputes arising under these Terms shall be resolved through binding arbitration in accordance with the 
                    Commercial Arbitration Rules of the American Arbitration Association.
                  </p>
                  
                  <div className="bg-primary-500/10 p-4 rounded-lg border border-primary-500/20">
                    <h3 className="text-primary-200 font-semibold mb-2">Contact for Legal Matters</h3>
                    <p className="text-sm">
                      <strong>Legal Department:</strong><br />
                      Monad Harmony Inc.<br />
                      2100 Geng Road, Suite 210<br />
                      Palo Alto, CA 94303<br />
                      <a href="mailto:legal@monadharmony.com" className="text-primary-400 hover:text-primary-300 cursor-hover">
                        legal@monadharmony.com
                      </a>
                    </p>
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