'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Flame, Dumbbell, Heart, Home, GraduationCap,
  ArrowRight, CheckCircle, AlertTriangle, Sparkles, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const industries = [
  {
    id: 'food',
    icon: Flame,
    name: 'Food Business',
    tagline: 'Complete restaurant management solution',
    challenges: [
      'Table booking conflicts and overbooking',
      'Order timing coordination with kitchen',
      'Real-time inventory tracking',
      'Staff scheduling inefficiencies',
      'Customer wait time management',
    ],
    solution: 'Our Restaurant Management System handles end-to-end operations from reservation to billing.',
    benefits: [
      '40% faster table turnover',
      'Real-time kitchen coordination',
      'Automated inventory alerts',
      'Integrated payment processing',
      'Analytics on popular items',
    ],
    features: ['Table Booking', 'Order Management', 'Kitchen Display', 'Billing', 'Reports'],
    color: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'fitness',
    icon: Dumbbell,
    name: 'Fitness Business',
    tagline: 'Transform your gym operations',
    challenges: [
      'Member retention and engagement',
      'Subscription payment tracking',
      'Equipment maintenance scheduling',
      'Trainer availability management',
      'Class capacity management',
    ],
    solution: 'Gym Management System with automated membership tracking and engagement tools.',
    benefits: [
      '30% improved member retention',
      'Automated subscription billing',
      'Trainer scheduling optimization',
      'Class booking system',
      'Progress tracking dashboards',
    ],
    features: ['Member Portal', 'Subscriptions', 'Attendance', 'Scheduling', 'Analytics'],
    color: 'from-indigo-600 to-cyan-500',
  },
  {
    id: 'healthcare',
    icon: Heart,
    name: 'Healthcare',
    tagline: 'Streamlined hospital management',
    challenges: [
      'Patient record management',
      'Appointment scheduling conflicts',
      'Doctor availability tracking',
      'Insurance claim processing',
      'Prescription management',
    ],
    solution: 'Hospital Management System designed for efficient patient care and administration.',
    benefits: [
      '60% reduced wait times',
      'Digital patient records',
      'Automated appointment reminders',
      'Integrated billing system',
      'HIPAA compliant data handling',
    ],
    features: ['Patient Portal', 'Appointments', 'E-Prescriptions', 'Billing', 'Reports'],
    color: 'from-blue-600 to-cyan-500',
  },
  {
    id: 'realestate',
    icon: Home,
    name: 'Real Estate',
    tagline: 'Powerful property management CRM',
    challenges: [
      'Lead tracking and follow-ups',
      'Property listing management',
      'Agent performance tracking',
      'Site visit coordination',
      'Document management',
    ],
    solution: 'Real Estate CRM with intelligent lead scoring and property matching.',
    benefits: [
      '50% faster lead conversion',
      'Automated follow-up sequences',
      'Property matching algorithm',
      'Virtual tour integration',
      'Agent commission tracking',
    ],
    features: ['Lead CRM', 'Listings', 'Agent Tools', 'Virtual Tours', 'Contracts'],
    color: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'education',
    icon: GraduationCap,
    name: 'Education',
    tagline: 'Comprehensive school management',
    challenges: [
      'Student record management',
      'Attendance tracking accuracy',
      'Examination scheduling',
      'Fee collection and tracking',
      'Parent-teacher communication',
    ],
    solution: 'School ERP System that connects students, teachers, and administrators seamlessly.',
    benefits: [
      'Paperless administration',
      'Real-time attendance updates',
      'Automated grade reports',
      'Online fee payment',
      'Parent communication portal',
    ],
    features: ['Student Info', 'Attendance', 'Exams', 'Fee Portal', 'Communication'],
    color: 'from-indigo-600 to-cyan-500',
  },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Industries We <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Serve</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Specialized solutions designed for the unique challenges of each industry sector.
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="space-y-12">
          {industries.map((industry) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              id={industry.id}
              className="scroll-mt-24"
            >
              <div className="bg-[#161B22] border border-white/5 rounded-2xl overflow-hidden shadow-sm">
                <div className="grid lg:grid-cols-3">
                  {/* Header Section */}
                  <div className="lg:col-span-1 p-6 sm:p-8 bg-[#111827] border-r border-white/5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3.5 mb-5">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${industry.color} flex items-center justify-center shadow-md`}>
                          <industry.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-white leading-tight">{industry.name}</h2>
                          <p className="text-gray-400 text-xs mt-0.5">{industry.tagline}</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {industry.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                            <span className="text-gray-300 text-xs">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href="/solutions">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-10">
                        Try Demo
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </Link>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-2 p-6 sm:p-8 bg-[#161B22]">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Challenges */}
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <AlertTriangle className="w-4 h-4 text-cyan-500" />
                          <h3 className="text-sm font-semibold text-white">Key Challenges</h3>
                        </div>
                        <div className="space-y-2">
                          {industry.challenges.map((challenge, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -5 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.05 }}
                              className="p-2.5 rounded bg-[#111827] border border-white/5"
                            >
                              <span className="text-gray-400 text-xs">{challenge}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits */}
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <Sparkles className="w-4 h-4 text-blue-500" />
                          <h3 className="text-sm font-semibold text-white">Our Solution</h3>
                        </div>
                        <p className="text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">{industry.solution}</p>

                        <div className="flex items-center gap-2 mb-4">
                          <BarChart3 className="w-4 h-4 text-blue-500" />
                          <h3 className="text-sm font-semibold text-white">Benefits</h3>
                        </div>
                        <div className="space-y-2.5">
                          {industry.benefits.map((benefit, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: 5 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.05 }}
                              className="flex items-center gap-2"
                            >
                              <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                              <span className="text-gray-300 text-xs">{benefit}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-[#161B22] border border-white/5 rounded-2xl p-8 sm:p-12"
        >
          <h2 className="text-2xl font-bold mb-3 text-white">
            Don&apos;t see your industry?
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto text-sm leading-relaxed">
            We build custom solutions for any industry. Let us know your unique requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 px-6">
              Contact Us
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
