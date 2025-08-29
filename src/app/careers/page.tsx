'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Heart, Zap, Target, Globe, Award, ChevronRight, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export default function CareersPage() {
  const jobOpenings = [
    {
      title: 'Senior Blockchain Engineer',
      department: 'Engineering',
      location: 'Remote / San Francisco',
      type: 'Full-time',
      description: 'Lead the development of our Proof-of-Parallel-Life protocol and Harmony Mesh Network.',
      requirements: ['5+ years blockchain development', 'Rust/Solidity expertise', 'DePIN experience'],
      featured: true
    },
    {
      title: 'Hardware Engineering Manager',
      department: 'Hardware',
      location: 'Shenzhen / Remote',
      type: 'Full-time',
      description: 'Oversee the design and manufacturing of Monad Harmony wearable devices.',
      requirements: ['8+ years hardware engineering', 'Wearables experience', 'Supply chain management'],
      featured: true
    },
    {
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build beautiful, performant user interfaces for our dApp ecosystem.',
      requirements: ['React/TypeScript expert', '3D graphics (Three.js)', 'Web3 integration'],
      featured: false
    },
    {
      title: 'Cryptography Researcher',
      department: 'Research',
      location: 'Remote / London',
      type: 'Full-time',
      description: 'Research and implement advanced cryptographic protocols for secure biometric authentication.',
      requirements: ['PhD in Cryptography', 'Zero-knowledge proofs', 'Biometric security'],
      featured: false
    },
    {
      title: 'Community Growth Manager',
      department: 'Community',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build and nurture our global community of Harmony users and developers.',
      requirements: ['3+ years community management', 'Crypto/DeFi knowledge', 'Content creation'],
      featured: false
    },
    {
      title: 'Industrial Designer',
      department: 'Design',
      location: 'San Francisco / Remote',
      type: 'Full-time',
      description: 'Design the next generation of Harmony devices with focus on premium materials and user experience.',
      requirements: ['5+ years industrial design', 'Wearables/consumer electronics', 'CAD proficiency'],
      featured: false
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Comprehensive Health',
      description: 'Full medical, dental, and vision coverage for you and your family'
    },
    {
      icon: Globe,
      title: 'Remote-First Culture',
      description: 'Work from anywhere with quarterly in-person team gatherings'
    },
    {
      icon: Target,
      title: 'Equity Package',
      description: 'Significant equity stake in the future of blockchain wearables'
    },
    {
      icon: Zap,
      title: 'Learning Budget',
      description: '$5,000 annual budget for courses, conferences, and skill development'
    },
    {
      icon: Users,
      title: 'Top-Tier Team',
      description: 'Work alongside world-class engineers, designers, and researchers'
    },
    {
      icon: Award,
      title: 'Impact & Recognition',
      description: 'Shape the future of Web3 and get recognized for your contributions'
    }
  ];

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
              <a href="#openings" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Openings</a>
              <a href="#culture" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Culture</a>
              <a href="#benefits" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Benefits</a>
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
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 sm:px-6 text-center pt-20"
        >
          <Badge className="mb-6 bg-primary-500/10 text-primary-400 border-primary-500/20">
            Join the Revolution
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-none mb-6">
            <span className="block text-gradient">Build the</span>
            <span className="block text-white">Parallel Future</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            Join our team of visionary builders creating the bridge between human life and blockchain value. 
            Shape the future of wearable technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="btn-glow group">
              View Open Positions
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white">
              Learn About Our Culture
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">25+</div>
              <div className="text-xs sm:text-sm text-gray-400">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">12</div>
              <div className="text-xs sm:text-sm text-gray-400">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">6</div>
              <div className="text-xs sm:text-sm text-gray-400">Open Positions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">100%</div>
              <div className="text-xs sm:text-sm text-gray-400">Remote-First</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Culture & Values */}
      <section id="culture" className="section bg-gradient-to-b from-transparent to-void-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Our <span className="text-gradient">Culture</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              We're building more than a product—we're creating a movement that bridges the physical and digital worlds
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-display font-bold">
                Why Work at <span className="text-primary-400">Harmony</span>?
              </h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                We're not just another crypto startup. We're pioneering the intersection of human biology, 
                advanced hardware, and blockchain technology. Every day, you'll work on problems that have 
                never been solved before.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Our team combines deep expertise in wearable technology, cryptography, distributed systems, 
                and user experience design. Together, we're creating technology that will fundamentally 
                change how humans interact with digital value.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">Mission-Driven Work</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">World-Class Team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">Cutting-Edge Tech</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">Global Impact</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <Card className="card-glow p-6 sm:p-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">Remote-First, Human-Centric</h4>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    We believe the best talent is distributed globally. Our remote-first culture emphasizes 
                    flexibility, trust, and results over location or hours worked.
                  </p>
                </div>
              </Card>

              <Card className="card-glow p-6 sm:p-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">Excellence & Innovation</h4>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    We set the highest standards for quality and push the boundaries of what's possible. 
                    Every team member is empowered to think big and take ownership.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="section">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Why You'll <span className="text-gradient">Love</span> It Here
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              We offer competitive compensation and benefits that support your growth and well-being
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-glow h-full p-6 text-center group hover:shadow-2xl transition-all duration-300">
                  <div className="text-primary-400 mb-4 group-hover:scale-110 transition-transform mx-auto w-fit">
                    <benefit.icon size={40} />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="section bg-gradient-to-b from-void-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Open <span className="text-gradient">Positions</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              Join us in building the future of blockchain wearables
            </p>
          </motion.div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`card-glow p-6 sm:p-8 group hover:shadow-2xl transition-all duration-300 ${
                  job.featured ? 'ring-2 ring-primary-500/50' : ''
                }`}>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold group-hover:text-primary-300 transition-colors">
                              {job.title}
                            </h3>
                            {job.featured && (
                              <Badge className="bg-primary-600 text-white text-xs">Featured</Badge>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {job.department}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {job.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-4 text-sm sm:text-base leading-relaxed">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {job.requirements.slice(0, 3).map((req, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs bg-secondary-800/50 text-gray-300">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <Button 
                        className={`group w-full sm:w-auto ${
                          job.featured 
                            ? 'btn-glow' 
                            : 'bg-secondary-700 hover:bg-secondary-600'
                        }`}
                      >
                        Apply Now
                        <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mt-12"
          >
            <Card className="card-glow max-w-2xl mx-auto p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Don't See a Perfect Fit?</h3>
              <p className="text-gray-400 mb-6 text-sm sm:text-base">
                We're always interested in hearing from exceptional talent. Send us your resume and 
                tell us what you're passionate about building.
              </p>
              <Button className="btn-glow">
                Send Us Your Resume
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Ready to <span className="text-gradient">Join</span> Us?
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Be part of the team that's defining the future of human-blockchain interaction. 
              Your next adventure starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-glow">
                View All Positions
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white">
                Learn More About Us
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
                Join us in building the parallel future.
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
              <h4 className="font-semibold mb-4 text-sm">Careers</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#openings" className="hover:text-white transition-colors">Open Positions</a></li>
                <li><a href="#culture" className="hover:text-white transition-colors">Culture</a></li>
                <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
                <li><a href="/internships" className="hover:text-white transition-colors">Internships</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm">Connect</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AngelList</a></li>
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