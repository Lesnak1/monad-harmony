'use client';

import { useState } from 'react';
// Removed framer-motion for better performance and React compatibility
import { ArrowRight, ChevronDown, Zap, Shield, Network, Sparkles } from 'lucide-react';

// Components
import { ProfessionalWatch } from '@/components/ui/professional-watch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SimpleCursor } from '@/components/ui/simple-cursor';

// Additional components will be added later

export default function HomePage() {
  const [currentVariant, setCurrentVariant] = useState<'pathfinder' | 'vanguard' | 'oracle'>('pathfinder');

  // Optimized for performance - removed heavy scroll effects

  return (
    <div className="relative min-h-screen bg-void-950 overflow-hidden custom-cursor">
      {/* Custom cursor */}
      <SimpleCursor />
      
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        {/* Primary gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-void-950 to-secondary-900/30" />
        
        {/* Simplified static gradient orbs for better performance */}
        <div
          className="absolute w-96 h-96 bg-gradient-radial from-primary-500/20 to-transparent rounded-full blur-3xl"
          style={{ top: '10%', left: '10%' }}
        />
        
        <div
          className="absolute w-80 h-80 bg-gradient-radial from-secondary-500/15 to-transparent rounded-full blur-3xl"
          style={{ top: '60%', right: '10%' }}
        />
        
        <div
          className="absolute w-64 h-64 bg-gradient-radial from-primary-600/20 to-transparent rounded-full blur-2xl"
          style={{ bottom: '20%', left: '50%' }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-void-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-gradient">
                Monad Harmony
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base cursor-hover">
                Features
              </a>
              <a href="#products" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base cursor-hover">
                Products
              </a>
              <a href="/whitepaper" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base cursor-hover">
                Whitepaper
              </a>
              <a href="/about" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base cursor-hover">
                About
              </a>
              <a href="/technology" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base cursor-hover">
                Technology
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-gray-300 hover:text-white p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="cursor-hover">
                Whitelist
              </Button>
              <Button size="sm" className="bg-primary-600 hover:bg-primary-700 cursor-hover">
                Pre-Order
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-radial from-primary-900/20 via-transparent to-transparent" />
        
        {/* Simplified static particles for better performance */}
        <div className="absolute inset-0">
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary-400/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center min-h-screen pt-20">
          {/* Left: Content */}
          <div className="space-y-8">
            <div>
              <Badge className="mb-4 bg-primary-500/10 text-primary-400 border-primary-500/20">
                World's First Blockchain Smartwatch
              </Badge>
              <h1 className="hero-title leading-none">
                <span className="block">Proof of</span>
                <span className="block text-white">Life</span>
              </h1>
            </div>

            <p className="hero-subtitle max-w-lg leading-relaxed">
              Transform your daily activities into digital value through{' '}
              <span className="text-primary-400 font-semibold">Proof-of-Parallel-Life</span>{' '}
              protocol on Monad Network.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-glow group cursor-hover">
                Join Whitelist
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 cursor-hover">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-primary-400">10K+</div>
                <div className="text-sm text-gray-400">TPS on Monad</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-400">24/7</div>
                <div className="text-sm text-gray-400">Life Mining</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-400">3</div>
                <div className="text-sm text-gray-400">Premium Editions</div>
              </div>
            </div>
          </div>

          {/* Right: 3D Watch */}
          <div className="relative h-[600px] lg:h-[700px] flex items-center justify-center">
            <ProfessionalWatch variant={currentVariant} className="" />

            {/* Variant Selector */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
              <div className="flex gap-2 bg-black/20 backdrop-blur-md rounded-full p-2 border border-white/10">
                {[
                  { key: 'pathfinder', name: 'Pathfinder' },
                  { key: 'vanguard', name: 'Vanguard' },
                  { key: 'oracle', name: 'Oracle' },
                ].map((variant) => (
                  <button
                    key={variant.key}
                    onClick={() => setCurrentVariant(variant.key as any)}
                    className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-hover ${
                      currentVariant === variant.key
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Display */}
            <div className="absolute top-8 right-8 z-10">
              <div className="bg-black/20 backdrop-blur-md rounded-lg p-3 border border-white/10">
                <div className="text-xs text-gray-400">Starting at</div>
                <div className="text-lg font-bold text-gradient">
                  {currentVariant === 'pathfinder' ? '$499' : 
                   currentVariant === 'vanguard' ? '$899' : 'Invite Only'}
                </div>
              </div>
            </div>

            {/* Floating Info Cards */}
            <div className="absolute top-20 -left-4 bg-black/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-gray-300">mJoule Mining Active</span>
              </div>
            </div>

            <div className="absolute bottom-32 -right-4 bg-black/20 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <div className="text-sm text-gray-400">Parallel Life Score</div>
              <div className="text-2xl font-bold text-gradient">98.5%</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm text-gray-400">Discover More</span>
            <div>
              <ChevronDown className="w-6 h-6 text-primary-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section bg-gradient-to-b from-transparent to-void-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary-500/10 text-primary-400 border-primary-500/20">
              Revolutionary Technology
            </Badge>
            <h2 className="section-title mb-6">
              Beyond <span className="text-gradient">Imagination</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Monad Harmony introduces groundbreaking concepts that transform how we think about 
              wearable technology and blockchain integration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Proof-of-Parallel-Life',
                description: 'Dual-thread validation of physical and digital activities generates mJoule tokens',
                features: ['Alpha Thread: Physical Activity', 'Beta Thread: Digital Activity', 'Parallel Bonus Rewards']
              },
              {
                icon: Network,
                title: 'Harmony Mesh Network',
                description: 'Decentralized presence validation and trustless location services',
                features: ['P2P Validation', 'Zero-Knowledge Proofs', 'DePIN Infrastructure']
              },
              {
                icon: Shield,
                title: 'Harmony Vault Security',
                description: 'Military-grade security with biometric authentication and social recovery',
                features: ['Secure Enclave', 'Biometric Auth', 'Social Recovery']
              }
            ].map((feature, index) => (
              <div key={index}>
                <Card className="card-glow h-full p-8 group hover:shadow-2xl transition-all duration-300">
                  <div className="text-primary-400 mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon size={48} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-400 mb-6">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Lineup Section */}
      <section id="products" className="section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Choose Your <span className="text-gradient">Harmony</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Three distinct editions designed for different levels of engagement with the Monad ecosystem.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Pathfinder',
                price: '$499',
                description: 'Essential Harmony Experience',
                features: [
                  'Brushed Titanium Case',
                  'Sapphire Crystal Display',
                  'Basic mJoule Mining',
                  'Harmony Vault Security',
                  'Standard Airdrops'
                ],
                popular: false
              },
              {
                name: 'Vanguard',
                price: '$899',
                description: 'Enhanced DePIN + Mesh Network',
                features: [
                  'Space Black Ceramic Case',
                  'Purple Sapphire Accent',
                  'Advanced Sensor Suite',
                  'Mesh Network Participation',
                  'Priority Airdrops',
                  'Exclusive Vanguard NFT'
                ],
                popular: true
              },
              {
                name: 'Oracle',
                price: 'Invitation Only',
                description: 'Oracle Council Governance',
                features: [
                  'Carbon Fiber + Meteorite',
                  'Oracle Council Membership',
                  'Lifetime Premium Services',
                  'Custom Digital Art',
                  'Governance Voting Power',
                  'Maximum Airdrop Allocation'
                ],
                popular: false
              }
            ].map((product, index) => (
              <div
                key={index}
                className={`relative ${product.popular ? 'lg:-mt-8' : ''}`}
              >
                {product.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-primary-600 text-white">Most Popular</Badge>
                  </div>
                )}
                
                <Card className={`card-glow h-full p-8 text-center relative ${
                  product.popular ? 'ring-2 ring-primary-500/50 shadow-primary-500/25' : ''
                }`}>
                  <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-400 mb-4">{product.description}</p>
                  <div className="text-4xl font-bold text-gradient mb-8">{product.price}</div>
                  
                  <ul className="space-y-3 mb-8 text-left">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary-400 rounded-full mr-3 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    size="lg" 
                    className={`w-full ${
                      product.popular 
                        ? 'btn-glow' 
                        : 'bg-secondary-700 hover:bg-secondary-600'
                    }`}
                    disabled={product.name === 'Oracle'}
                  >
                    {product.name === 'Oracle' ? 'Invitation Required' : 'Pre-Order Now'}
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon / Pre-Order Section */}
      <section className="section bg-gradient-to-b from-primary-900/10 to-transparent">
        <div className="container mx-auto px-6 text-center">
          <div>
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              <span className="text-gradient">Sync</span> with the 
              <br />Parallel Future
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Be among the first to experience the future of blockchain wearables. 
              Join the whitelist for exclusive early access.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="btn-glow">
                Join Whitelist
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white cursor-hover"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/whitepaper.pdf';
                  link.download = 'Monad-Harmony-Whitepaper.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Download Whitepaper
              </Button>
            </div>

            <div className="grid md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
              {[
                { label: 'Q2 2024', desc: 'Pre-Order Launch' },
                { label: 'Q4 2024', desc: 'Beta Testing' },
                { label: 'Q1 2025', desc: 'Global Launch' },
                { label: '50K+', desc: 'Units Planned' }
              ].map((item, index) => (
                <div key={index}>
                  <div className="text-3xl font-bold text-primary-400 mb-2">{item.label}</div>
                  <div className="text-gray-400">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-void-900/50">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                type: 'brand',
                content: (
                  <>
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xl font-display font-bold text-gradient">
                        Monad Harmony
                      </span>
                    </div>
                    <p className="text-gray-400 mb-4">
                      The world's first blockchain-integrated smartwatch. Proof of Life.
                    </p>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                        Twitter
                      </a>
                      <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                        Discord
                      </a>
                      <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                        Telegram
                      </a>
                    </div>
                  </>
                )
              },
              {
                type: 'links',
                title: 'Product',
                links: [
                  { href: '#products', label: 'Pathfinder' },
                  { href: '#products', label: 'Vanguard' },
                  { href: '#products', label: 'Oracle' },
                  { href: '/accessories', label: 'Accessories' }
                ]
              },
              {
                type: 'links',
                title: 'Technology', 
                links: [
                  { href: '/technology', label: 'Proof-of-Life' },
                  { href: '/technology', label: 'Mesh Network' },
                  { href: '/technology', label: 'Harmony SDK' },
                  { href: '/technology', label: 'API Docs' }
                ]
              },
              {
                type: 'links',
                title: 'Company',
                links: [
                  { href: '/about', label: 'About' },
                  { href: '/careers', label: 'Careers' },
                  { href: '/press', label: 'Press' },
                  { href: '/terms', label: 'Terms' },
                  { href: '/privacy', label: 'Privacy' },
                  { href: '/warranty', label: 'Warranty' }
                ]
              }
            ].map((column, index) => (
              <div key={index}>
                {column.type === 'brand' ? column.content : (
                  <>
                    <h4 className="font-semibold mb-4">{column.title}</h4>
                    <ul className="space-y-2 text-gray-400">
                      {column.links?.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a href={link.href} className="hover:text-white transition-colors cursor-hover">
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Monad Harmony. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}