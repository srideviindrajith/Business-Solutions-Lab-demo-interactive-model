'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Check, ArrowRight, Sparkles, Building, Building2, Crown,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter System',
    icon: Sparkles,
    price: 99,
    description: 'Perfect for small businesses starting their digital transformation',
    features: [
      'Up to 5 users',
      'Basic modules',
      'Email support',
      'Data backup',
      'Basic reports',
      'Mobile app access',
    ],
    limitations: [
      'Custom integrations',
      'Priority support',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Business System',
    icon: Building,
    price: 299,
    description: 'For growing businesses that need more power and flexibility',
    features: [
      'Up to 25 users',
      'All modules included',
      'Priority email support',
      'Daily data backup',
      'Advanced analytics',
      'Mobile + Web apps',
      'API access',
      'Custom workflows',
    ],
    limitations: [
      'Dedicated manager',
      'Custom development',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise System',
    icon: Building2,
    price: 599,
    description: 'Complete solution for established organizations',
    features: [
      'Unlimited users',
      'All modules + custom',
      '24/7 priority support',
      'Real-time backup',
      'Enterprise analytics',
      'White-label option',
      'Full API access',
      'Custom integrations',
      'Dedicated account manager',
      'Training sessions',
    ],
    limitations: [],
    cta: 'Contact Sales',
    popular: false,
  },
  {
    name: 'Custom Solution',
    icon: Crown,
    price: null,
    description: 'Tailored enterprise solution built for your unique needs',
    features: [
      'Fully customized system',
      'Dedicated development team',
      'On-premise deployment option',
      'Custom compliance features',
      'SLA guarantees',
      'Unlimited support',
      'Priority feature development',
      'Integration with legacy systems',
      'Custom training programs',
      'Lifetime updates',
    ],
    limitations: [],
    cta: 'Get a Quote',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Simple, Transparent <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Pricing</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Choose the plan that fits your business. All plans include a 14-day free trial.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={`relative ${
                plan.popular ? 'lg:-mt-2 lg:mb-2' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full z-10">
                  Most Popular
                </div>
              )}
              <div className={`h-full bg-[#161B22] border rounded-xl p-5 flex flex-col justify-between transition-all ${
                plan.popular ? 'border-blue-500/30' : 'border-white/5'
              }`}>
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      plan.popular
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-600/10 text-blue-500'
                    }`}>
                      <plan.icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-bold text-white leading-tight">{plan.name}</h2>
                  </div>

                  <div className="mb-4">
                    {plan.price ? (
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-3xl font-bold text-white">${plan.price}</span>
                        <span className="text-gray-400 text-xs">/month</span>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-cyan-400">
                        Custom
                      </div>
                    )}
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed mb-5">{plan.description}</p>

                  <div className="space-y-2.5 mb-6">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="text-gray-300 text-xs leading-tight">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations.map((limit) => (
                      <div key={limit} className="flex items-center gap-2 opacity-40">
                        <div className="w-3.5 h-3.5 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                        </div>
                        <span className="text-gray-500 text-xs line-through leading-tight">{limit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="mt-4 block">
                  <Button
                    className={`w-full text-xs font-medium h-10 rounded-lg transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                        : 'bg-[#111827] hover:bg-[#161B22] text-gray-300 border border-white/5'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-2xl font-bold tracking-tight text-center mb-10 text-white">Frequently Asked Questions</h2>

          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {[
              {
                q: 'Can I switch plans anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise clients.',
              },
              {
                q: 'Is there a setup fee?',
                a: 'No setup fees for Starter and Business plans. Enterprise plans may include a one-time setup fee for custom configurations.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a full refund within the first 30 days if you are not satisfied with our service.',
              },
              {
                q: 'Can I add more users later?',
                a: 'Yes, you can add users to your plan at any time. Additional users are charged pro-rate.',
              },
              {
                q: 'What happens to my data if I cancel?',
                a: 'Your data remains available for 90 days after cancellation. You can export everything or request extended data retention.',
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-[#161B22] border border-white/5 rounded-xl p-5"
              >
                <div className="flex items-start gap-2.5 mb-2">
                  <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <h3 className="text-white font-semibold text-sm leading-snug">{faq.q}</h3>
                </div>
                <p className="text-gray-400 text-xs ml-6.5 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-[#161B22] border border-white/5 rounded-2xl p-8 sm:p-12"
        >
          <h2 className="text-2xl font-bold mb-3 text-white">
            Still have questions?
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto text-sm leading-relaxed">
            Our team is here to help you find the perfect plan for your business needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 px-6">
              Talk to Sales
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
