'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cpu, Shield, Network, Zap, Activity, Brain, Lock, Globe } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export default function TechnologyPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <div className="min-h-screen bg-void-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-void-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-display font-bold text-gradient">
                Monad Harmony
              </span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="/" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Home</a>
              <a href="#architecture" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Architecture</a>
              <a href="#security" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Security</a>
              <a href="#specs" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Specs</a>
            </div>

            <Button size="sm" className="bg-primary-600 hover:bg-primary-700">
              <a href="/">Back to Home</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-primary-900/20 via-transparent to-transparent" />
        
        <motion.div
          style={{ y: heroY }}
          className="container mx-auto px-4 sm:px-6 text-center pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-primary-500/10 text-primary-400 border-primary-500/20">
              Revolutionary Technology Stack
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-none mb-6">
              <span className="block text-gradient">Engineered</span>
              <span className="block text-white">for the</span>
              <span className="block text-white">Parallel Future</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Monad Harmony combines cutting-edge hardware with revolutionary blockchain protocols 
              to create the world's most advanced wearable computing platform.
            </p>
          </motion.div>

          {/* Tech Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-16 max-w-4xl mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">10,000+</div>
              <div className="text-xs sm:text-sm text-gray-400">TPS on Monad</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">2.4GHz</div>
              <div className="text-xs sm:text-sm text-gray-400">Fusion M1 Processor</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">72h</div>
              <div className="text-xs sm:text-sm text-gray-400">Battery Life</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">100m</div>
              <div className="text-xs sm:text-sm text-gray-400">Water Resistance</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Core Technologies */}
      <section className="section bg-gradient-to-b from-transparent to-void-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Core <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              The breakthrough innovations that make Monad Harmony possible
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-20">
            {/* Proof-of-Parallel-Life */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="card-glow h-full p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Activity className="w-8 h-8 text-primary-400 mr-3" />
                  <h3 className="text-xl sm:text-2xl font-bold">Proof-of-Parallel-Life</h3>
                </div>
                
                <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                  Revolutionary dual-thread consensus mechanism that validates both physical and 
                  digital activities simultaneously, creating unprecedented synergies between 
                  on-chain and off-chain value generation.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-primary-300 text-sm sm:text-base">Alpha Thread (Physical)</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Biometric validation, activity patterns, location verification</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-cyan-300 text-sm sm:text-base">Beta Thread (Digital)</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Transaction signatures, DeFi participation, governance votes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-yellow-300 text-sm sm:text-base">Parallel Bonus</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Enhanced rewards for simultaneous physical and digital activity</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Harmony Mesh Network */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="card-glow h-full p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Network className="w-8 h-8 text-primary-400 mr-3" />
                  <h3 className="text-xl sm:text-2xl font-bold">Harmony Mesh Network</h3>
                </div>
                
                <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                  Decentralized peer-to-peer network enabling trustless presence validation, 
                  location-based services, and micro-reward distribution without central authority.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-green-300 text-sm sm:text-base">P2P Validation</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Devices validate each other's presence cryptographically</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-blue-300 text-sm sm:text-base">Zero-Knowledge Proofs</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Location validation without revealing exact coordinates</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-purple-300 text-sm sm:text-base">DePIN Rewards</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Earn tokens for contributing to network infrastructure</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hardware Architecture */}
      <section id="architecture" className="section">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Hardware <span className="text-gradient">Architecture</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              Custom-designed components optimized for blockchain operations
            </p>
          </motion.div>

          {/* Monad Fusion M1 Processor */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <Card className="card-glow p-6 sm:p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <Cpu className="w-10 h-10 text-primary-400 mr-4" />
                    <h3 className="text-2xl sm:text-3xl font-bold">Monad Fusion M1</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                    Custom ARM Cortex-A78 based processor with dedicated cryptographic acceleration 
                    units designed specifically for blockchain operations and biometric processing.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-void-900/50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-300 mb-2 text-sm sm:text-base">CPU Cores</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Quad-core ARM Cortex-A78</p>
                      <p className="text-gray-400 text-xs sm:text-sm">2.4GHz Performance</p>
                    </div>
                    <div className="bg-void-900/50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-300 mb-2 text-sm sm:text-base">Crypto Unit</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Hardware ECC P-256/P-384</p>
                      <p className="text-gray-400 text-xs sm:text-sm">AES-256-GCM Engine</p>
                    </div>
                    <div className="bg-void-900/50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-300 mb-2 text-sm sm:text-base">Neural Engine</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">2.0 TOPS @ INT8</p>
                      <p className="text-gray-400 text-xs sm:text-sm">Biometric Recognition</p>
                    </div>
                    <div className="bg-void-900/50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-300 mb-2 text-sm sm:text-base">Memory</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">2-8GB LPDDR5</p>
                      <p className="text-gray-400 text-xs sm:text-sm">32-128GB UFS Storage</p>
                    </div>
                  </div>
                </div>

                <div className="lg:pl-8">
                  <div className="aspect-square bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 mx-auto mb-6 bg-primary-600 rounded-2xl flex items-center justify-center">
                          <Cpu className="w-10 h-10 text-white" />
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold mb-3">System-on-Chip</h4>
                        <p className="text-gray-400 text-sm">
                          All components integrated on a single 5nm process chip for maximum 
                          efficiency and performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Sensor Array */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-center mb-12">
              Advanced <span className="text-gradient">Sensor Array</span>
            </h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  icon: Activity,
                  title: 'Biometric Sensors',
                  items: ['PPG Heart Rate', 'SpO2 Blood Oxygen', 'ECG (Vanguard+)', 'Skin Temperature']
                },
                {
                  icon: Globe,
                  title: 'Position & Motion',
                  items: ['6-Axis IMU', '3-Axis Magnetometer', 'Barometer', 'Dual-Band GPS']
                },
                {
                  icon: Shield,
                  title: 'Security & Auth',
                  items: ['Ultrasonic Fingerprint', 'Vascular Pattern', 'Behavioral Analysis', 'Liveness Detection']
                }
              ].map((category, index) => (
                <Card key={index} className="card-glow p-6">
                  <div className="flex items-center mb-4">
                    <category.icon className="w-6 h-6 text-primary-400 mr-3" />
                    <h4 className="font-bold text-sm sm:text-base">{category.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="section bg-gradient-to-b from-void-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              <span className="text-gradient">Military-Grade</span> Security
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              Your digital life deserves the highest level of protection
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="card-glow p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Lock className="w-8 h-8 text-primary-400 mr-3" />
                  <h3 className="text-xl sm:text-2xl font-bold">Harmony Vault</h3>
                </div>
                
                <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                  Hardware security module integrated directly into the device motherboard, 
                  providing bank-level security for your digital assets and private keys.
                </p>

                <div className="space-y-4">
                  <div className="bg-void-900/50 rounded-lg p-4">
                    <h4 className="font-semibold text-primary-300 mb-2">Secure Enclave</h4>
                    <p className="text-gray-400 text-sm">Isolated security processor with tamper detection</p>
                  </div>
                  <div className="bg-void-900/50 rounded-lg p-4">
                    <h4 className="font-semibold text-primary-300 mb-2">Key Generation</h4>
                    <p className="text-gray-400 text-sm">Hardware-based true random number generation</p>
                  </div>
                  <div className="bg-void-900/50 rounded-lg p-4">
                    <h4 className="font-semibold text-primary-300 mb-2">Social Recovery</h4>
                    <p className="text-gray-400 text-sm">Multi-signature recovery without seed phrases</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
                <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold mb-2">Multi-Layer Authentication</h4>
                <p className="text-gray-400 text-sm">
                  Three independent biometric validation systems ensure only you can access your device
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl border border-blue-500/20">
                <Brain className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold mb-2">Behavioral Analysis</h4>
                <p className="text-gray-400 text-sm">
                  AI-powered continuous authentication based on unique behavioral patterns
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-violet-500/10 rounded-2xl border border-purple-500/20">
                <Network className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold mb-2">Decentralized Recovery</h4>
                <p className="text-gray-400 text-sm">
                  Trustless recovery system using social consensus without compromising privacy
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section id="specs" className="section">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Technical <span className="text-gradient">Specifications</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                name: 'Pathfinder',
                specs: [
                  'Titanium Grade 2 Case',
                  '1.4" AMOLED Display',
                  '2GB RAM, 32GB Storage',
                  '450mAh Battery (72h)',
                  'Basic Sensor Package',
                  'IPX8 Water Resistance'
                ]
              },
              {
                name: 'Vanguard',
                specs: [
                  'Space Black Ceramic',
                  '1.4" LTPO AMOLED',
                  '4GB RAM, 64GB Storage',
                  '680mAh Battery (96h)',
                  'Enhanced Sensors + ECG',
                  'Sub-GHz Mesh Radio'
                ]
              },
              {
                name: 'Oracle',
                specs: [
                  'Carbon Fiber + Meteorite',
                  '1.47" Micro-OLED',
                  '8GB RAM, 128GB Storage',
                  '850mAh Solid-State',
                  'Full Sensor Suite',
                  'Satellite Communication'
                ]
              }
            ].map((variant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-glow h-full p-6">
                  <h3 className="text-xl font-bold mb-6 text-center text-gradient">
                    {variant.name} Edition
                  </h3>
                  <ul className="space-y-3">
                    {variant.specs.map((spec, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <div className="w-2 h-2 bg-primary-400 rounded-full mr-3 flex-shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-b from-primary-900/10 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Experience the <span className="text-gradient">Technology</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join the revolution and be among the first to experience 
              the future of blockchain wearables.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-glow">
                Join Whitelist
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white">
                Download Whitepaper
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-void-900/50">
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-display font-bold text-gradient">
                  Monad Harmony
                </span>
              </div>
              <p className="text-gray-400 mb-4 text-sm">
                Revolutionary blockchain wearables for the parallel future.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Technology</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#architecture" className="hover:text-white transition-colors">Architecture</a></li>
                <li><a href="#security" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#specs" className="hover:text-white transition-colors">Specifications</a></li>
                <li><a href="/sdk" className="hover:text-white transition-colors">Developer SDK</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/docs/whitepaper" className="hover:text-white transition-colors">Whitepaper</a></li>
                <li><a href="/docs/api" className="hover:text-white transition-colors">API Docs</a></li>
                <li><a href="/support" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="/community" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Connect</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Telegram</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Monad Harmony. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}