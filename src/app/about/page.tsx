'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Users, Target, Zap, Globe, Heart, Award } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export default function AboutPage() {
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
              <span className="text-xl font-display font-bold text-gradient">
                Monad Harmony
              </span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a>
              <a href="#story" className="text-gray-300 hover:text-white transition-colors">Our Story</a>
              <a href="#team" className="text-gray-300 hover:text-white transition-colors">Team</a>
              <a href="#vision" className="text-gray-300 hover:text-white transition-colors">Vision</a>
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
              Building the Parallel Future
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-none mb-6">
              <span className="block text-gradient">Redefining</span>
              <span className="block text-white">Human-Chain</span>
              <span className="block text-white">Interaction</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We're not just building a smartwatch. We're creating the bridge between physical life 
              and digital value, powered by Monad's revolutionary parallel execution architecture.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="section bg-gradient-to-b from-transparent to-void-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Our <span className="text-gradient">Story</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              Born from the intersection of blockchain innovation and human-centric design
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-display font-bold">
                The <span className="text-primary-400">Vision</span>
              </h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                In 2024, as Monad was revolutionizing blockchain scalability with parallel execution, 
                our team recognized a fundamental gap: the disconnect between our digital identities 
                and physical lives.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Traditional blockchain interfaces require users to switch contexts, moving between 
                physical activities and digital value creation. We envisioned a world where every 
                heartbeat, every step, every breath could contribute to your digital sovereignty.
              </p>
              <div className="pt-4">
                <Button className="btn-glow group">
                  Read Our Whitepaper
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-primary-600 rounded-2xl flex items-center justify-center">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Human-First Design</h4>
                    <p className="text-gray-400">
                      Technology should adapt to humans, not the other way around.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-center mb-12">
              Our <span className="text-gradient">Journey</span>
            </h3>
            
            <div className="max-w-4xl mx-auto">
              {[
                {
                  date: 'Q1 2024',
                  title: 'Concept Genesis',
                  description: 'First ideation of Proof-of-Parallel-Life protocol during Monad testnet phase.'
                },
                {
                  date: 'Q2 2024',
                  title: 'Research & Development',
                  description: 'Deep research into biometric validation, mesh networking, and blockchain integration.'
                },
                {
                  date: 'Q3 2024',
                  title: 'Prototype Development',
                  description: 'First working prototype with basic mJoule mining and Harmony Vault security.'
                },
                {
                  date: 'Q4 2024',
                  title: 'Community Building',
                  description: 'Building the Harmony community and preparing for public launch.'
                },
                {
                  date: 'Q1 2025',
                  title: 'Launch & Scale',
                  description: 'Global launch of all three editions with full ecosystem integration.'
                }
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4 sm:gap-6 mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary-500 rounded-full mt-2"></div>
                    <div className="w-0.5 h-16 bg-gradient-to-b from-primary-500 to-transparent mx-auto"></div>
                  </div>
                  <div className="flex-1">
                    <Badge className="mb-2 text-xs">{milestone.date}</Badge>
                    <h4 className="text-lg font-semibold mb-2">{milestone.title}</h4>
                    <p className="text-gray-400 text-sm sm:text-base">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              The principles that guide everything we build
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Users,
                title: 'Human-Centric',
                description: 'Technology should enhance human potential, not replace it. Every feature we build starts with human needs.'
              },
              {
                icon: Globe,
                title: 'Decentralized Future',
                description: 'We believe in a future where individuals have sovereignty over their data, value, and digital identity.'
              },
              {
                icon: Award,
                title: 'Uncompromising Quality',
                description: 'From materials to software, we never compromise on quality. Premium experiences deserve premium execution.'
              },
              {
                icon: Zap,
                title: 'Innovation First',
                description: 'We push the boundaries of what\'s possible, creating solutions that didn\'t exist before.'
              },
              {
                icon: Heart,
                title: 'Community Driven',
                description: 'Our community shapes our roadmap. We build with our users, not just for them.'
              },
              {
                icon: Target,
                title: 'Purpose Driven',
                description: 'Every decision serves our mission: bridging the gap between physical life and digital value.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-glow h-full p-6 sm:p-8 text-center group hover:shadow-2xl transition-all duration-300">
                  <div className="text-primary-400 mb-4 group-hover:scale-110 transition-transform mx-auto w-fit">
                    <value.icon size={40} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section bg-gradient-to-b from-void-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Meet the <span className="text-gradient">Team</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              A diverse group of builders, dreamers, and innovators from across the globe
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {[
              {
                name: 'Alex Chen',
                role: 'CEO & Co-Founder',
                bio: 'Former Apple Watch engineer with 10+ years in wearable tech. Led development of health sensors.',
                avatar: '👨‍💻'
              },
              {
                name: 'Dr. Maya Patel',
                role: 'CTO & Co-Founder',
                bio: 'PhD in Cryptography from MIT. Previously built security infrastructure at Coinbase.',
                avatar: '👩‍💻'
              },
              {
                name: 'Jordan Kim',
                role: 'Head of Design',
                bio: 'Former Nike designer. Expert in premium materials and manufacturing at scale.',
                avatar: '🎨'
              },
              {
                name: 'Elena Rodriguez',
                role: 'Head of Blockchain',
                bio: 'Early Ethereum contributor. Deep expertise in DePIN and consensus mechanisms.',
                avatar: '⛓️'
              },
              {
                name: 'David Zhang',
                role: 'Head of Hardware',
                bio: 'Former Samsung semiconductor engineer. Specialist in low-power IoT devices.',
                avatar: '🔧'
              },
              {
                name: 'Sarah Johnson',
                role: 'Head of Community',
                bio: 'Built communities for major crypto projects. Expert in ecosystem development.',
                avatar: '🌟'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-glow p-6 text-center group hover:shadow-2xl transition-all duration-300">
                  <div className="text-4xl mb-4">{member.avatar}</div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-primary-400 text-sm mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Card className="card-glow max-w-2xl mx-auto p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Join Our Team</h3>
              <p className="text-gray-400 mb-6 text-sm sm:text-base">
                We're always looking for exceptional talent to help us build the future of blockchain wearables.
              </p>
              <Button className="btn-glow">
                View Open Positions
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="section">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Our <span className="text-gradient">Vision</span>
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-8">
                "In the next decade, the boundary between our physical and digital lives will disappear. 
                Monad Harmony is the bridge that makes this transition seamless, secure, and valuable for everyone."
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 mt-12">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">1B+</div>
                  <p className="text-gray-400 text-sm sm:text-base">People connected to Web3</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">50M+</div>
                  <p className="text-gray-400 text-sm sm:text-base">Harmony devices deployed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">$100B+</div>
                  <p className="text-gray-400 text-sm sm:text-base">Value created through PoL</p>
                </div>
              </div>

              <div className="mt-12">
                <Button size="lg" className="btn-glow mr-4">
                  Join Our Mission
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white">
                  Contact Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-void-900/50 mt-20">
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
                Bridging physical life and digital value through blockchain innovation.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="/press" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="/technology" className="hover:text-white transition-colors">Technology</a></li>
                <li><a href="/sdk" className="hover:text-white transition-colors">SDK</a></li>
                <li><a href="/support" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Community</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Telegram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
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