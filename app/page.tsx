'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Flame,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  HeadphonesIcon,
  Play,
  Star,
  Building2,
  Dumbbell,
  Heart,
  Home,
  GraduationCap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeIn = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const industries = [
  { icon: Flame, name: 'Food Business', href: '/industries#food' },
  { icon: Dumbbell, name: 'Fitness', href: '/industries#fitness' },
  { icon: Heart, name: 'Healthcare', href: '/industries#healthcare' },
  { icon: Home, name: 'Real Estate', href: '/industries#realestate' },
  { icon: GraduationCap, name: 'Education', href: '/industries#education' },
];

const solutions = [
  {
    title: 'Restaurant Management',
    description: 'Complete table booking, orders, kitchen tracking & billing system.',
    icon: Flame,
    href: '/solutions#restaurant',
  },
  {
    title: 'Gym Management',
    description: 'Member tracking, subscriptions, attendance & trainer scheduling.',
    icon: Dumbbell,
    href: '/solutions#gym',
  },
  {
    title: 'Hospital Management',
    description: 'Patient registration, appointments, doctor scheduling & billing.',
    icon: Heart,
    href: '/solutions#hospital',
  },
  {
    title: 'Real Estate CRM',
    description: 'Property listings, lead tracking, agent assignment & visits.',
    icon: Building2,
    href: '/solutions#realestate',
  },
  {
    title: 'School ERP',
    description: 'Student management, attendance, exams & fee tracking.',
    icon: GraduationCap,
    href: '/solutions#school',
  },
];

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance for real-time operations and instant results.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with international standards.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Actionable insights and comprehensive reporting dashboards.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Seamless multi-user access with role-based permissions.',
  },
  {
    icon: Clock,
    title: '24/7 Available',
    description: 'Cloud-based systems accessible anytime, anywhere.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Premium Support',
    description: 'Dedicated support team ready to help you succeed.',
  },
];

const benefits = [
  'Reduce operational costs by up to 40%',
  'Increase efficiency with automated workflows',
  'Real-time data synchronization across all devices',
  'Scalable solutions that grow with your business',
  'Easy integration with existing tools',
  'Comprehensive training and onboarding',
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 bg-[#161B22] border border-white/5 px-3 py-1.5 rounded-full mb-6"
            >
              <Star className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-xs text-gray-400 font-medium">Trusted by 500+ businesses worldwide</span>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-white"
            >
              Smart Business Systems for
              <span className="block bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400 bg-clip-text text-transparent mt-2">
                Every Industry
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Explore real business management systems built for modern companies.
              From restaurants to hospitals, we have intelligent solutions tailored for you.
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Link href="/solutions">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm transition-colors rounded-lg group h-11 px-6">
                  Explore Solutions
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white/10 text-gray-300 hover:bg-white/5 hover:text-white transition-colors h-11 px-6">
                <Play className="w-4 h-4 mr-2 text-cyan-500" />
                Book Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 border-t border-white/5 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Industries We Serve
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              Specialized solutions designed for the unique challenges of each industry sector.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {industries.map((industry) => (
              <motion.div
                key={industry.name}
                variants={fadeIn}
              >
                <Link
                  href={industry.href}
                  className="glass-card rounded-xl p-5 flex flex-col items-center text-center group transition-all duration-300 block h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center mb-4 transition-colors group-hover:bg-blue-600/20">
                    <industry.icon className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="text-white text-sm font-medium">{industry.name}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Live Demo Systems */}
      <section className="py-20 border-t border-white/5 relative bg-[#111827]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Live Demo Systems
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              Experience our solutions in action. Each system is fully interactive and simulates real business workflows.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {solutions.map((solution, idx) => (
              <motion.div
                key={solution.title}
                variants={fadeIn}
                className={idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <Link href={solution.href}>
                  <div className="glass-card rounded-xl p-5 group transition-all duration-300 h-full flex flex-col justify-between">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0 transition-colors group-hover:bg-blue-600/20">
                        <solution.icon className="w-5 h-5 text-blue-500" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {solution.title}
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm mt-1">{solution.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-blue-500 text-xs sm:text-sm font-medium group-hover:text-blue-400 transition-colors mt-2">
                      Try Interactive Demo
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-white/5 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Built for Performance
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              Powerful features that make your business operations seamless and efficient.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeIn}
                className="glass-card rounded-xl p-5 group transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-600/10 flex items-center justify-center mb-4 transition-colors group-hover:bg-blue-600/20">
                  <feature.icon className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t border-white/5 relative bg-[#111827]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Why Choose{' '}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  PhoenixAI?
                </span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mb-6 leading-relaxed">
                We don&apos;t just build software, we build complete business ecosystems
                that transform how you operate. Our solutions are designed with real-world
                challenges in mind.
              </p>

              <div className="grid gap-3.5">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                    <span className="text-gray-300 text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center shadow-md">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white tracking-tight">500+</div>
                      <div className="text-gray-400 text-xs">Active Businesses</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#111827] border border-white/5 rounded-lg p-4">
                      <div className="text-xl font-bold text-cyan-400">98%</div>
                      <div className="text-gray-400 text-xs mt-1">Customer Satisfaction</div>
                    </div>
                    <div className="bg-[#111827] border border-white/5 rounded-lg p-4">
                      <div className="text-xl font-bold text-cyan-400">24/7</div>
                      <div className="text-gray-400 text-xs mt-1">Support Available</div>
                    </div>
                    <div className="bg-[#111827] border border-white/5 rounded-lg p-4">
                      <div className="text-xl font-bold text-blue-400">40%</div>
                      <div className="text-gray-400 text-xs mt-1">Cost Reduction</div>
                    </div>
                    <div className="bg-[#111827] border border-white/5 rounded-lg p-4">
                      <div className="text-xl font-bold text-blue-400">99.9%</div>
                      <div className="text-gray-400 text-xs mt-1">Uptime SLA</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/5 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#161B22] border border-white/5 rounded-2xl p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">
                Ready to Transform Your Business?
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
                Join hundreds of businesses already using PhoenixAI to streamline operations,
                increase efficiency, and drive growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/contact">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm transition-colors rounded-lg group h-11 px-6">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="border-white/10 text-gray-300 hover:bg-white/5 hover:text-white transition-colors h-11 px-6">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
