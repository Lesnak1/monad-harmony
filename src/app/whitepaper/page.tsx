'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, FileText, Cpu, Shield, Zap, Network, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SimpleCursor } from '@/components/ui/simple-cursor';

export default function WhitepaperPage() {
  return (
    <div className="min-h-screen bg-void-950 custom-cursor">
      {/* Custom cursor */}
      <SimpleCursor />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-void-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.a
              href="/"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </motion.a>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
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
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-primary-500/10 text-primary-400 border-primary-500/20">
              Technical Whitepaper v1.0
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Monad Harmony
              <span className="block text-gradient">Whitepaper</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              The complete technical specification for the world's first blockchain-integrated smartwatch ecosystem. 
              Proof-of-Parallel-Life protocol, hardware architecture, and economic model.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="btn-glow group"
                onClick={() => window.location.href = '/whitepaper/full'}
              >
                <FileText className="mr-2 w-5 h-5" />
                Read Full Document
                <ArrowLeft className="ml-2 w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/technical-specification.pdf';
                  link.download = 'Monad-Harmony-Technical-Spec.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <ExternalLink className="mr-2 w-4 h-4" />
                Technical Specs
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Pages', value: '45+' },
                { label: 'Technical Diagrams', value: '25+' },
                { label: 'Code Examples', value: '15+' },
                { label: 'Research Citations', value: '50+' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl lg:text-3xl font-bold text-primary-400">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Abstract Section */}
      <section className="py-16 bg-gradient-to-b from-void-900/50 to-transparent">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Abstract</h2>
            
            <Card className="card-glow p-8 lg:p-12 mb-12">
              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  <strong className="text-primary-400">Monad Harmony</strong> represents a paradigm shift in blockchain-human interaction through the world's first <strong className="text-secondary-400">Proof-of-Parallel-Life</strong> protocol. By leveraging Monad's revolutionary parallel execution architecture, we create a symbiotic ecosystem where human physical and digital activities generate verifiable value, enable trustless presence validation, and unlock unprecedented Web3 experiences.
                </p>
                
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  This whitepaper presents the technical architecture, economic model, and ecosystem implications of a blockchain-integrated smartwatch that doesn't just interact with Web3—it becomes an integral part of the network infrastructure itself.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-primary-500/10 rounded-lg p-4 border border-primary-500/20">
                    <h4 className="font-bold text-primary-400 mb-2">Key Innovation</h4>
                    <p className="text-sm text-gray-300">Dual-thread life validation system processing physical and digital activities simultaneously through Monad's parallel execution</p>
                  </div>
                  <div className="bg-secondary-500/10 rounded-lg p-4 border border-secondary-500/20">
                    <h4 className="font-bold text-secondary-400 mb-2">Market Impact</h4>
                    <p className="text-sm text-gray-300">First consumer hardware to make blockchain interaction as natural as checking the time, targeting mainstream Web3 adoption</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Table of Contents</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { section: '1. Introduction', pages: '3-8', icon: FileText, topics: ['Web3 Adoption Gap', 'Monad Harmony Solution', 'Core Innovation'] },
                { section: '2. The Monad Advantage', pages: '9-12', icon: Zap, topics: ['Throughput Requirements', 'Parallel Architecture', 'Cost Efficiency'] },
                { section: '3. Technical Architecture', pages: '13-20', icon: Cpu, topics: ['System Overview', 'Core Components', 'Integration Framework'] },
                { section: '4. Proof-of-Parallel-Life', pages: '21-28', icon: TrendingUp, topics: ['Protocol Overview', 'mJoule Economics', 'Validation Mechanisms'] },
                { section: '5. Hardware Specifications', pages: '29-34', icon: Shield, topics: ['Product Lineup', 'Security Hardware', 'Sensor Package'] },
                { section: '6. HarmonyOS & Software', pages: '35-40', icon: Network, topics: ['Operating System', 'Mona AI Assistant', 'Developer Platform'] },
                { section: '7. Economic Model', pages: '41-44', icon: Users, topics: ['Revenue Streams', 'Token Economics', 'Ecosystem Incentives'] },
                { section: '8. Ecosystem Integration', pages: '45-48', icon: ExternalLink, topics: ['Developer Platform', 'Partnerships', 'Cross-chain Support'] }
              ].map((item, index) => (
                <div key={index}>
                  <Card className="card-glow p-6 h-full hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <item.icon className="w-6 h-6 text-primary-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white group-hover:text-primary-400 transition-colors">{item.section}</h3>
                          <p className="text-sm text-gray-400">Pages {item.pages}</p>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {item.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center text-sm text-gray-300">
                          <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 bg-gradient-to-b from-primary-900/10 to-transparent">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center mb-12">Key Highlights</h2>
            
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: 'Revolutionary Protocol',
                  description: 'Proof-of-Parallel-Life introduces dual-thread validation of physical and digital activities, generating mJoule tokens through authentic human engagement.',
                  highlight: '10,000+ TPS on Monad enables continuous micro-transactions',
                  color: 'primary'
                },
                {
                  title: 'Advanced Hardware',
                  description: 'Military-grade security with Harmony Vault, biometric authentication, and Monad Fusion M1 processor with dedicated crypto acceleration.',
                  highlight: '99.97% biometric accuracy with liveness detection',
                  color: 'secondary'
                },
                {
                  title: 'Ecosystem Integration',
                  description: 'Harmony SDK enables dApplet development while Mona AI provides natural language DeFi interactions and predictive transaction staging.',
                  highlight: '30+ launch dApplets spanning DeFi, gaming, and social',
                  color: 'accent'
                }
              ].map((item, index) => (
                <div key={index}>
                  <Card className="card-glow p-8 h-full">
                    <h3 className="text-2xl font-bold mb-4 text-gradient">{item.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{item.description}</p>
                    <div className={`bg-${item.color}-500/10 border border-${item.color}-500/20 rounded-lg p-4`}>
                      <p className={`text-sm text-${item.color}-400 font-semibold`}>{item.highlight}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title mb-6">Access Complete Documentation</h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Download the full whitepaper and technical specifications to dive deep into the revolutionary technology behind Monad Harmony.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="card-glow p-8">
                <FileText className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">Complete Whitepaper</h3>
                <p className="text-gray-400 mb-6">45-page comprehensive analysis covering technical architecture, economic model, and ecosystem integration.</p>
                <Button 
                  className="w-full btn-glow"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/whitepaper.pdf';
                    link.download = 'Monad-Harmony-Whitepaper.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <Download className="mr-2 w-4 h-4" />
                  Download Whitepaper
                </Button>
              </Card>
              
              <Card className="card-glow p-8">
                <Cpu className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">Technical Specification</h3>
                <p className="text-gray-400 mb-6">Detailed hardware specs, software architecture, API documentation, and implementation guides.</p>
                <Button 
                  variant="outline" 
                  className="w-full border-white/20 text-white hover:bg-white/10"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/technical-specification.pdf';
                    link.download = 'Monad-Harmony-Technical-Spec.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <ExternalLink className="mr-2 w-4 h-4" />
                  Technical Specs
                </Button>
              </Card>
            </div>
            
            <div className="bg-void-900/50 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4 text-gradient">Join the Parallel Future</h3>
              <p className="text-gray-400 mb-6">
                Be part of the revolution that transforms human activity into digital value. 
                The convergence of advanced hardware, blockchain infrastructure, and human-centric design creates unprecedented opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="btn-glow">
                  Join Whitelist
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white">
                  Developer Access
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}