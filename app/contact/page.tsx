'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, CheckCircle, User, Mail, Building, FileText,
  Phone, MapPin, Clock, MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const businessTypes = [
  'Restaurant / Food Business',
  'Gym / Fitness Center',
  'Hospital / Clinic',
  'Real Estate Agency',
  'School / Education',
  'E-commerce / Retail',
  'Manufacturing',
  'Other',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: '',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Get in <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Let us know about your project and we will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-5">Contact Information</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Phone</div>
                    <div className="text-white text-sm font-medium">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Email</div>
                    <div className="text-white text-sm font-medium">hello@phoenixai.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Address</div>
                    <div className="text-white text-sm font-medium leading-relaxed">123 Innovation Drive<br />San Francisco, CA 94105</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Business Hours</div>
                    <div className="text-white text-sm font-medium">Mon - Fri: 9AM - 6PM PST</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-3">Quick Links</h3>
              <div className="space-y-1">
                {['Schedule a Demo', 'Request a Quote', 'Talk to Sales', 'Technical Support'].map((link) => (
                  <button
                    key={link}
                    className="w-full text-left p-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 text-sm transition-colors flex items-center justify-between group"
                  >
                    {link}
                    <MessageCircle className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#161B22] border border-white/5 rounded-xl p-6 sm:p-8"
                >
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-gray-300 text-xs font-medium flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-blue-500" />
                          Your Name
                        </label>
                        <Input
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-11 text-sm rounded-lg"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-300 text-xs font-medium flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-blue-500" />
                          Email Address
                        </label>
                        <Input
                          required
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-11 text-sm rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-gray-300 text-xs font-medium flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-blue-500" />
                        Business Type
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {businessTypes.map((type) => {
                          const isSelected = formData.businessType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setFormData({ ...formData, businessType: type })}
                              className={`p-2.5 rounded-lg text-xs text-center font-medium transition-all ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-sm'
                                  : 'bg-[#111827] text-gray-300 border border-white/5 hover:border-white/10'
                              }`}
                            >
                              {type.includes('/') ? type.split('/')[0].trim() : type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-gray-300 text-xs font-medium flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-blue-500" />
                        Project Requirements
                      </label>
                      <Textarea
                        required
                        placeholder="Tell us about your project, challenges, and what you're looking to achieve..."
                        value={formData.requirements}
                        onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                        className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white min-h-28 text-sm rounded-lg"
                        rows={4}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={loading || !formData.name || !formData.email || !formData.businessType || !formData.requirements}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 text-sm rounded-lg mt-2"
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 ml-1.5" />
                        </>
                      )}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#161B22] border border-white/5 rounded-xl p-8 sm:p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                    className="w-14 h-14 rounded-full bg-emerald-600/10 flex items-center justify-center mx-auto mb-5"
                  >
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                  </motion.div>

                  <h2 className="text-xl font-bold text-white mb-2">Message Sent!</h2>
                  <p className="text-gray-400 text-xs sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out, {formData.name}! Our team will review your requirements
                    and get back to you within 24 hours.
                  </p>

                  <div className="bg-[#111827] border border-white/5 rounded-lg p-3 max-w-sm mx-auto mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="text-left">
                        <div className="text-gray-400 text-[10px]">Confirmation sent to</div>
                        <div className="text-white text-xs font-semibold">{formData.email}</div>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', businessType: '', requirements: '' });
                    }}
                    variant="outline"
                    className="border-white/10 text-gray-300 hover:bg-white/5 text-xs h-10 px-4"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#161B22] border border-white/5 rounded-xl overflow-hidden shadow-sm"
        >
          <div className="relative h-48 bg-[#111827] flex items-center justify-center">
            <div className="text-center relative z-10">
              <MapPin className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-gray-400 text-xs">San Francisco, CA</p>
              <p className="text-white text-sm font-semibold mt-0.5">123 Innovation Drive</p>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.04)_0%,_transparent_70%)]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
