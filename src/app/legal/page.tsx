'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield, FileText, Scale } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const legalDocuments = [
  {
    title: 'Terms of Service',
    description: 'Terms and conditions governing the use of Monad Harmony products and services',
    icon: FileText,
    lastUpdated: '2024-03-01',
    href: '#'
  },
  {
    title: 'Privacy Policy',
    description: 'How we collect, use, and protect your personal information and biometric data',
    icon: Shield,
    lastUpdated: '2024-03-01',
    href: '#'
  },
  {
    title: 'Warranty & Returns',
    description: 'Product warranty terms, return policy, and customer protection guidelines',
    icon: Scale,
    lastUpdated: '2024-02-15',
    href: '#'
  },
  {
    title: 'Data Processing Agreement',
    description: 'GDPR-compliant data processing terms for EU customers',
    icon: Shield,
    lastUpdated: '2024-01-20',
    href: '#'
  }
];

export default function LegalPage() {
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
            <div className="text-xl font-display font-bold text-gradient">Legal</div>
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
              Legal Information
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Legal <span className="text-gradient">Center</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Important legal information, terms, and policies governing Monad Harmony products and services.
            </p>
          </motion.div>

          {/* Legal Documents Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {legalDocuments.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className="text-primary-400 group-hover:scale-110 transition-transform">
                      <doc.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-400 transition-colors">
                        {doc.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-3">{doc.description}</p>
                      <div className="text-xs text-gray-500">
                        Last updated: {new Date(doc.lastUpdated).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Important Notices */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Important Legal Notices</h2>
              
              <div className="space-y-6 text-gray-400">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Blockchain & Cryptocurrency Disclaimer</h3>
                  <p className="text-sm leading-relaxed">
                    Monad Harmony products integrate blockchain technology and cryptocurrency elements. 
                    Digital assets and blockchain interactions are subject to market volatility and regulatory changes. 
                    Please consult with financial and legal advisors before making investment decisions.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Biometric Data Protection</h3>
                  <p className="text-sm leading-relaxed">
                    Our devices collect biometric data including heart rate, activity patterns, and biometric authentication data. 
                    All biometric information is processed locally on-device using secure enclaves and is never transmitted 
                    without explicit user consent. We comply with all applicable biometric privacy laws.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Pre-Order Terms</h3>
                  <p className="text-sm leading-relaxed">
                    Pre-orders are subject to product availability and delivery timelines. Full terms and conditions 
                    apply to all pre-order transactions. Refunds available according to our return policy.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Beta Software Notice</h3>
                  <p className="text-sm leading-relaxed">
                    Monad Harmony software may include beta features that are still in development. 
                    Beta features are provided "as is" and may not function as expected. 
                    User feedback and data may be collected to improve product quality.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">International Compliance</h3>
                  <p className="text-sm leading-relaxed">
                    Our products and services comply with applicable laws and regulations in all markets where available. 
                    Certain features may be restricted based on local regulations. Export controls may apply.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-primary-500/10 rounded-lg border border-primary-500/20">
                <p className="text-sm text-gray-400">
                  <strong className="text-white">Legal Contact:</strong> For legal inquiries, please contact 
                  <a href="mailto:legal@monadharmony.com" className="text-primary-400 hover:text-primary-300 ml-1">
                    legal@monadharmony.com
                  </a>
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}