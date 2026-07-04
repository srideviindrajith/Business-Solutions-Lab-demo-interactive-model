'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame, Dumbbell, Heart, Building2, GraduationCap,
  Users, Calendar, CreditCard, ChefHat, Timer,
  ClipboardList, Stethoscope, DollarSign,
  Home, Phone, UserCheck, MapPin, Award,
  CheckCircle, ArrowRight, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Restaurant Management Demo
type RestaurantMenuItem = { name: string; price: number; time: number };

function RestaurantDemo() {
  const [tableNumber, setTableNumber] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'pending' | 'preparing' | 'ready' | 'served'>('pending');

  const menuItems: RestaurantMenuItem[] = [
    { name: 'Grilled Salmon', price: 24.99, time: 15 },
    { name: 'Margherita Pizza', price: 16.99, time: 12 },
    { name: 'Caesar Salad', price: 12.99, time: 8 },
    { name: 'Ribeye Steak', price: 34.99, time: 20 },
  ];

  const [selectedItems, setSelectedItems] = useState<RestaurantMenuItem[]>([]);

  const handlePlaceOrder = () => {
    if (selectedItems.length > 0 && tableNumber) {
      setOrderPlaced(true);
      setOrderStatus('pending');
      const timers = [
        setTimeout(() => setOrderStatus('preparing'), 1500),
        setTimeout(() => setOrderStatus('ready'), 3500),
        setTimeout(() => setOrderStatus('served'), 5500)
      ];
      return () => timers.forEach(clearTimeout);
    }
  };

  const total = selectedItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Order Input */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            Table Selection
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <button
                key={num}
                onClick={() => setTableNumber(num.toString())}
                className={`py-2 rounded-lg text-sm font-medium transition-all ${
                  tableNumber === num.toString()
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-[#111827] text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                T-{num}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <ChefHat className="w-4 h-4 text-blue-500" />
            Menu Items
          </h4>
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isSelected = !!selectedItems.find(i => i.name === item.name);
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedItems(selectedItems.filter(i => i.name !== item.name));
                    } else {
                      setSelectedItems([...selectedItems, item]);
                    }
                  }}
                  className={`w-full p-3 rounded-lg flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-blue-600/10 border-blue-500/30'
                      : 'bg-[#111827] hover:border-white/10'
                  } border border-white/5`}
                >
                  <div className="text-left">
                    <div className="text-white text-sm font-medium">{item.name}</div>
                    <div className="text-gray-400 text-xs">{item.time} min prep</div>
                  </div>
                  <div className="text-cyan-400 text-sm font-semibold">${item.price}</div>
                </button>
              );
            })}
          </div>
        </div>

        <Button
          onClick={handlePlaceOrder}
          disabled={selectedItems.length === 0 || !tableNumber}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11"
        >
          Place Order - ${total.toFixed(2)}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Order Flow Output */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-blue-500" />
            Order Flow status
          </h4>

          <AnimatePresence mode="wait">
            {!orderPlaced ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10 text-gray-400 text-sm"
              >
                Select items and table to simulate order status flow
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                {[
                  { status: 'pending', label: 'Order Received', icon: ClipboardList },
                  { status: 'preparing', label: 'Kitchen Preparing', icon: ChefHat },
                  { status: 'ready', label: 'Ready for Pickup', icon: CheckCircle },
                  { status: 'served', label: 'Served to Guest', icon: Users },
                ].map((step, idx) => {
                  const isActive = orderStatus === step.status;
                  const isPassed = ['pending', 'preparing', 'ready', 'served'].indexOf(orderStatus) >= idx;

                  return (
                    <motion.div
                      key={step.status}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: isPassed ? 1 : 0.4 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        isActive ? 'bg-blue-600/10 border-blue-500/30' : 'bg-[#111827] border-white/5'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isPassed ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400'
                      }`}>
                        <step.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium">{step.label}</div>
                        <div className="text-gray-400 text-xs">
                          {isActive ? 'Processing in progress...' : isPassed ? 'Completed' : 'Upcoming'}
                        </div>
                      </div>
                      {isActive && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                          className="ml-auto"
                        >
                          <Timer className="w-4 h-4 text-cyan-400" />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bill Preview */}
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#161B22] border border-white/5 rounded-xl p-5"
          >
            <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-500" />
              Bill Summary
            </h4>
            <div className="space-y-2 mb-4">
              {selectedItems.map((item, i) => (
                <div key={i} className="flex justify-between text-gray-300 text-sm">
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
              <div className="border-t border-white/5 pt-2 flex justify-between text-white font-semibold text-sm">
                <span>Total Amount</span>
                <span className="text-cyan-400 font-bold">${total.toFixed(2)}</span>
              </div>
            </div>
            <Button variant="outline" className="w-full border-blue-500/20 text-blue-400 hover:bg-blue-600/5 text-sm h-10">
              Process Payment via Terminal
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Gym Management Demo
function GymDemo() {
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [registered, setRegistered] = useState(false);

  const plans = [
    { name: 'Basic', price: 29, features: ['Gym Access', 'Locker Room', 'Basic Equipments'] },
    { name: 'Premium', price: 59, features: ['All Basic', 'Group Classes', 'Personal Trainer (2/mo)'] },
    { name: 'Elite', price: 99, features: ['All Premium', 'Unlimited PT', 'Custom Diet Plan'] },
  ];

  const schedule = [
    { day: 'Monday', workout: 'Upper Body Strength', time: '9:00 AM' },
    { day: 'Wednesday', workout: 'Lower Body Focus', time: '9:00 AM' },
    { day: 'Friday', workout: 'Cardio & Conditioning', time: '10:00 AM' },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Member Input */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-500" />
            Member Details
          </h4>
          <div className="space-y-3">
            <Input
              placeholder="Full Name"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-10"
            />
            <Input
              placeholder="Email Address"
              type="email"
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-10"
            />
          </div>
        </div>

        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-blue-500" />
            Membership Plans
          </h4>
          <div className="space-y-2">
            {plans.map((plan) => (
              <button
                key={plan.name}
                onClick={() => setSelectedPlan(plan.name)}
                className={`w-full p-4 rounded-lg text-left transition-all ${
                  selectedPlan === plan.name
                    ? 'bg-blue-600/10 border-blue-500/30'
                    : 'bg-[#111827] hover:border-white/10'
                } border border-white/5`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white text-sm font-semibold">{plan.name}</span>
                  <span className="text-cyan-400 text-sm font-bold">${plan.price}/mo</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {plan.features.map((f) => (
                    <Badge key={f} variant="secondary" className="text-[10px] bg-white/5 text-gray-300 font-normal px-2 py-0.5 border-none">
                      {f}
                    </Badge>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={() => setRegistered(true)}
          disabled={!memberName || !memberEmail || !selectedPlan}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11"
        >
          Register Member
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Output */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {registered ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5 text-center">
                <h4 className="text-white font-semibold text-sm mb-4 text-left flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-500" />
                  Subscription Active
                </h4>
                <div className="py-2">
                  <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center mx-auto mb-3">
                    <Dumbbell className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="text-white font-bold text-base">{memberName}</div>
                  <div className="text-gray-400 text-xs mb-3">{memberEmail}</div>
                  <Badge className="bg-blue-600 text-white text-xs px-2.5 py-0.5">{selectedPlan} Plan</Badge>
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Weekly Workout
                </h4>
                <div className="space-y-2">
                  {schedule.map((s) => (
                    <div key={s.day} className="flex justify-between items-center p-2.5 rounded-lg bg-[#111827] border border-white/5 text-sm">
                      <div>
                        <div className="text-white font-medium text-xs">{s.day}</div>
                        <div className="text-gray-400 text-xs">{s.workout}</div>
                      </div>
                      <div className="text-cyan-400 font-medium text-xs">{s.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-semibold text-sm flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    Check-in System
                  </h4>
                  <p className="text-gray-400 text-xs mt-1">Simulate scanning member QR code</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
                  Scan Now
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#161B22] border border-white/5 rounded-xl p-6 text-center text-gray-400 py-16 text-sm"
            >
              <Dumbbell className="w-10 h-10 mx-auto mb-3 opacity-30 text-blue-500" />
              <p>Register a member on the left to see system dashboard preview</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Hospital Management Demo
function HospitalDemo() {
  const [patientName, setPatientName] = useState('');
  const [issue, setIssue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const issues = [
    { name: 'General Checkup', dept: 'General Medicine', doctor: 'Dr. Sarah Jenkins' },
    { name: 'Cardio Evaluation', dept: 'Cardiology', doctor: 'Dr. Marcus Vance' },
    { name: 'Dermatology Scan', dept: 'Dermatology', doctor: 'Dr. Helen Brooks' },
    { name: 'Orthopedic Consult', dept: 'Orthopedics', doctor: 'Dr. Ray Reynolds' },
  ];

  const selectedIssue = issues.find(i => i.name === issue);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Patient Input */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            Patient Admission
          </h4>
          <Input
            placeholder="Patient Full Name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-10"
          />
        </div>

        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-blue-500" />
            Department Triage
          </h4>
          <div className="space-y-2">
            {issues.map((i) => (
              <button
                key={i.name}
                onClick={() => setIssue(i.name)}
                className={`w-full p-3 rounded-lg text-left transition-all ${
                  issue === i.name
                    ? 'bg-blue-600/10 border-blue-500/30'
                    : 'bg-[#111827] hover:border-white/10'
                } border border-white/5`}
              >
                <div className="text-white text-sm font-medium">{i.name}</div>
                <div className="text-gray-400 text-xs">{i.dept}</div>
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={() => setSubmitted(true)}
          disabled={!patientName || !issue}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11"
        >
          Book Appointment
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Output */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {submitted && selectedIssue ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-blue-500" />
                  Staff Assignment
                </h4>
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-[#111827] border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-bold">{selectedIssue.doctor}</div>
                    <div className="text-gray-400 text-xs">{selectedIssue.dept} Practitioner</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Appointment Card
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 rounded bg-[#111827] text-xs">
                    <span className="text-gray-400">Scheduled Date</span>
                    <span className="text-white font-medium">Tomorrow (Next Business Day)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-[#111827] text-xs">
                    <span className="text-gray-400">Assigned Time</span>
                    <span className="text-white font-medium">10:30 AM EST</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-[#111827] text-xs">
                    <span className="text-gray-400">Consultation Wing</span>
                    <span className="text-white font-medium">{selectedIssue.dept === 'Cardiology' ? 'Wing 3B - Room 302' : 'Wing A - Room 205'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-500" />
                  Copay Assessment
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Consultation Standard</span>
                    <span className="text-white font-medium">$100.00</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Admin Processing</span>
                    <span className="text-white font-medium">$25.00</span>
                  </div>
                  <div className="flex justify-between text-white font-semibold border-t border-white/5 pt-2 text-sm">
                    <span>Amount Due</span>
                    <span className="text-cyan-400">$125.00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#161B22] border border-white/5 rounded-xl p-6 text-center text-gray-400 py-16 text-sm"
            >
              <Heart className="w-10 h-10 mx-auto mb-3 opacity-30 text-blue-500" />
              <p>Admission records and queue scheduling will appear here</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Real Estate Demo
function RealEstateDemo() {
  const [inquiry, setInquiry] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const propertyTypes = ['Apartment', 'Family House', 'Villa', 'Commercial Space'];
  const locations = ['Downtown Corridor', 'Suburban Heights', 'Coastal Bay Area', 'Tech District'];

  const agents = [
    { name: 'Sarah Miller', spec: 'Luxury Residential', deals: 45 },
    { name: 'John Davis', spec: 'Commercial Acquisition', deals: 32 },
    { name: 'Emma Wilson', spec: 'Urban Townhomes', deals: 67 },
  ];

  const [assignedAgent] = useState(() => agents[Math.floor(Math.random() * agents.length)]);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Lead Input */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Phone className="w-4 h-4 text-blue-500" />
            Requirement Profile
          </h4>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-gray-400 text-xs">Asset Category</label>
              <div className="grid grid-cols-2 gap-2">
                {propertyTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setInquiry(type)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                      inquiry === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#111827] text-gray-300 border border-white/5 hover:border-white/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-gray-400 text-xs">Desired Territory</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#111827] border border-white/5 text-white text-sm focus:outline-none focus:border-blue-500/30"
              >
                <option value="" className="bg-[#161B22]">Select location territory</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-[#161B22]">{loc}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-gray-400 text-xs">Target Budget Cap</label>
              <Input
                placeholder="e.g. $750,000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-10 text-sm"
              />
            </div>
          </div>
        </div>

        <Button
          onClick={() => setSubmitted(true)}
          disabled={!inquiry || !location || !budget}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11"
        >
          Submit Lead Inquiry
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Output */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  CRM Sales Pipe Status
                </h4>
                <div className="space-y-2 text-xs">
                  {['Lead Assessment Complete', 'Finances Qualified', 'Account Representative Bound', 'Portfolio Inspection Pending'].map((step, idx) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-2 p-2 rounded bg-[#111827] border border-white/5"
                    >
                      <div className="w-5 h-5 rounded-full bg-blue-600/10 text-blue-400 flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <span className="text-gray-300 font-medium">{step}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 ml-auto" />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  Assigned CRM Agent
                </h4>
                <div className="flex items-center gap-3 p-3 bg-[#111827] border border-white/5 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-bold">{assignedAgent.name}</div>
                    <div className="text-gray-400 text-xs">{assignedAgent.spec} Agent</div>
                    <div className="text-cyan-400 text-[10px] mt-0.5">{assignedAgent.deals} assets closed this year</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  Inspections Briefing
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-[#111827] border border-white/5 text-center">
                    <div className="text-gray-400">Date Option</div>
                    <div className="text-white font-semibold mt-1">Saturday, July 6</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#111827] border border-white/5 text-center">
                    <div className="text-gray-400">Slot Reserved</div>
                    <div className="text-white font-semibold mt-1">2:00 PM local</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#111827] border border-white/5 text-center">
                    <div className="text-gray-400">Total Viewings</div>
                    <div className="text-white font-semibold mt-1">3 Properties</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#111827] border border-white/5 text-center">
                    <div className="text-gray-400">Territory Selected</div>
                    <div className="text-white font-semibold mt-1">{location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#161B22] border border-white/5 rounded-xl p-6 text-center text-gray-400 py-16 text-sm"
            >
              <Home className="w-10 h-10 mx-auto mb-3 opacity-30 text-blue-500" />
              <p>Asset workflows and matched real estate files will show here</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// School ERP Demo
function SchoolDemo() {
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const classes = ['Grade 1', 'Grade 5', 'Grade 8', 'Grade 10', 'Grade 12'];

  const attendance = [
    { month: 'January', present: 20, total: 22 },
    { month: 'February', present: 18, total: 20 },
    { month: 'March', present: 22, total: 23 },
  ];

  const marks = [
    { subject: 'Mathematics Core', score: 85 },
    { subject: 'Experimental Physics', score: 92 },
    { subject: 'English Lit', score: 78 },
    { subject: 'Modern History', score: 88 },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Student Input */}
      <div className="space-y-4">
        <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
          <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            Student Record Portal
          </h4>
          <div className="space-y-4">
            <Input
              placeholder="Student Full Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="bg-[#111827] border-white/5 focus:border-blue-500/30 text-white h-10 text-sm"
            />
            <div className="space-y-2">
              <label className="text-gray-400 text-xs">Standard Grade</label>
              <div className="grid grid-cols-3 gap-2">
                {classes.map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setStudentClass(cls)}
                    className={`py-2 rounded-lg text-xs font-medium transition-all ${
                      studentClass === cls
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#111827] text-gray-300 border border-white/5 hover:border-white/10'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Button
          onClick={() => setSubmitted(true)}
          disabled={!studentName || !studentClass}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11"
        >
          Access Student Ledger
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Output */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                  Attendance Summary
                </h4>
                <div className="space-y-3">
                  {attendance.map((a) => (
                    <div key={a.month} className="flex items-center gap-3 text-xs">
                      <div className="w-20 text-gray-400">{a.month}</div>
                      <div className="flex-1 bg-[#111827] rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${(a.present / a.total) * 100}%` }}
                        />
                      </div>
                      <div className="text-white font-medium w-12 text-right">
                        {a.present}/{a.total}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-500" />
                  Academic Marksheet
                </h4>
                <div className="space-y-2 text-xs">
                  {marks.map((m) => (
                    <div key={m.subject} className="flex justify-between items-center p-2 rounded bg-[#111827] border border-white/5">
                      <span className="text-gray-300">{m.subject}</span>
                      <span className={`font-semibold ${m.score >= 90 ? 'text-cyan-400' : 'text-blue-400'}`}>
                        {m.score}%
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center p-2 rounded border border-blue-500/20 bg-blue-600/5 mt-2">
                    <span className="text-white font-semibold">Cumulative GPA</span>
                    <span className="text-cyan-400 font-bold">85.75%</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#161B22] border border-white/5 rounded-xl p-5">
                <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-500" />
                  Academic Fee Summary
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Base Tuition Fee</span>
                    <span className="text-white font-medium">$2,500.00</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Science Laboratory Fee</span>
                    <span className="text-white font-medium">$300.00</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Athletics & Gym Fee</span>
                    <span className="text-white font-medium">$150.00</span>
                  </div>
                  <div className="flex justify-between text-blue-400 border-t border-white/5 pt-1.5">
                    <span>Scholarship Credit Applied</span>
                    <span>-$1,500.00</span>
                  </div>
                  <div className="flex justify-between text-white font-semibold border-t border-white/5 pt-1.5 text-sm">
                    <span>Net Balance Payable</span>
                    <span className="text-cyan-400">$1,450.00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#161B22] border border-white/5 rounded-xl p-6 text-center text-gray-400 py-16 text-sm"
            >
              <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-30 text-blue-500" />
              <p>Lookup student profiles above to review academic records and logs</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Main Solutions Page
export default function SolutionsPage() {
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
            Business <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Solutions</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore our interactive demo systems. Select a module below to test mock features and business workflows.
          </p>
        </motion.div>

        {/* Solutions Tabs */}
        <Tabs defaultValue="restaurant" className="w-full">
          <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 bg-transparent h-auto p-0 mb-8">
            {[
              { value: 'restaurant', icon: Flame, label: 'Restaurant System' },
              { value: 'gym', icon: Dumbbell, label: 'Gym System' },
              { value: 'hospital', icon: Heart, label: 'Hospital ERP' },
              { value: 'realestate', icon: Building2, label: 'Real Estate CRM' },
              { value: 'school', icon: GraduationCap, label: 'School ERP' },
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:bg-[#161B22] data-[state=inactive]:text-gray-400 rounded-lg py-2.5 text-xs font-medium border border-white/5 transition-all"
              >
                <tab.icon className="w-3.5 h-3.5 mr-2" />
                <span>{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="restaurant" className="mt-0 outline-none">
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 lg:p-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-md">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">Restaurant Management System</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Booking, order coordinator, kitchen dispatcher & POS simulation</p>
                </div>
              </div>
              <RestaurantDemo />
            </div>
          </TabsContent>

          <TabsContent value="gym" className="mt-0 outline-none">
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 lg:p-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-md">
                  <Dumbbell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">Gym Management System</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Member CRM, subscription ledger, schedules & check-in tracker</p>
                </div>
              </div>
              <GymDemo />
            </div>
          </TabsContent>

          <TabsContent value="hospital" className="mt-0 outline-none">
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 lg:p-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-md">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">Hospital Management System</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Admission profiles, clinic scheduler, staff coordinator & copay assessment</p>
                </div>
              </div>
              <HospitalDemo />
            </div>
          </TabsContent>

          <TabsContent value="realestate" className="mt-0 outline-none">
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 lg:p-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-md">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">Real Estate CRM</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Asset profiles, territory matching, agent assignments & logs</p>
                </div>
              </div>
              <RealEstateDemo />
            </div>
          </TabsContent>

          <TabsContent value="school" className="mt-0 outline-none">
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 lg:p-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-md">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-tight">School ERP System</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Student catalog, progress report card, finance summary & ledgers</p>
                </div>
              </div>
              <SchoolDemo />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
