import { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../contexts/auth-context';
import { GoldParticles } from '../components/gold-particles';
import { AppointmentManagementModal } from '../components/appointment-management-modal';
import { CancelAppointmentModal } from '../components/cancel-appointment-modal';
import { User, Calendar, Package, Heart, Bell, Settings, Clock, MapPin, Phone, Mail, X, ChevronDown, ChevronRight, Edit, Trash2, Check, CheckCircle, Truck, Sparkles, History } from 'lucide-react';

type Tab = 'dashboard' | 'appointments' | 'orders' | 'treatment-plan' | 'notifications' | 'settings';
type TreatmentPlanTab = 'current' | 'history';

// Mock Data
const mockAppointments = [
  {
    id: '1',
    service: 'Signature Hydrafacial',
    date: 'March 8, 2026',
    time: '2:00 PM',
    duration: '60 min',
    price: 185,
    status: 'confirmed',
    deposit: 50,
    bookedDate: 'February 20, 2026',
  },
  {
    id: '2',
    service: 'Diamond Microdermabrasion',
    date: 'March 15, 2026',
    time: '10:30 AM',
    duration: '45 min',
    price: 150,
    status: 'confirmed',
    deposit: 40,
    bookedDate: 'February 25, 2026',
  },
  {
    id: '3',
    service: 'Luxury Gold Facial',
    date: 'March 22, 2026',
    time: '3:00 PM',
    duration: '90 min',
    price: 295,
    status: 'pending',
    deposit: 75,
    bookedDate: 'March 1, 2026',
  },
];

const mockOrders = [
  {
    id: 'ORD-2456',
    date: 'February 28, 2026',
    items: ['Radiance Serum', 'Velvet Cleanser'],
    total: 178,
    status: 'delivered',
    trackingNumber: 'PSH2456789012',
    shippingAddress: '123 Luxury Lane, Beverly Hills, CA 90210',
    paymentMethod: 'Visa ending in 4242',
    deliveryDate: 'March 2, 2026',
    itemDetails: [
      {
        name: 'Radiance Serum',
        quantity: 1,
        price: 89,
        image: 'serum'
      },
      {
        name: 'Velvet Cleanser',
        quantity: 1,
        price: 89,
        image: 'cleanser'
      }
    ]
  },
  {
    id: 'ORD-2489',
    date: 'March 1, 2026',
    items: ['Silk Hydration Cream', 'Luxury Face Mask'],
    total: 215,
    status: 'in-transit',
    trackingNumber: 'PSH2489567890',
    shippingAddress: '123 Luxury Lane, Beverly Hills, CA 90210',
    paymentMethod: 'Mastercard ending in 8888',
    estimatedDelivery: 'March 4-5, 2026',
    itemDetails: [
      {
        name: 'Silk Hydration Cream',
        quantity: 1,
        price: 125,
        image: 'cream'
      },
      {
        name: 'Luxury Face Mask',
        quantity: 2,
        price: 45,
        image: 'mask'
      }
    ]
  },
];

// Treatment Plan Mock Data - Set to null to show empty state, or use the full plan object
const mockTreatmentPlan: {
  planName: string;
  concern: string;
  assignedDate: string;
  createdBy: string;
  status: 'active' | 'updating' | 'completed';
  currentWeek: number;
  totalWeeks: number;
  hasUpdate: boolean;
  phases: Array<{
    title: string;
    duration: string;
    treatments: Array<{
      name: string;
      frequency: string;
      nextDate: string;
      description: string;
    }>;
    homecare: string[];
  }>;
} | null = {
  planName: 'Complete Acne Solution',
  concern: 'Acne',
  assignedDate: 'February 15, 2026',
  createdBy: 'Pashmina Beauty Studio',
  status: 'active', // 'active', 'updating', 'completed'
  currentWeek: 2,
  totalWeeks: 6,
  hasUpdate: false, // Set to true to show update banner
  phases: [
    {
      title: 'Phase 1: Initial Treatment',
      duration: 'Weeks 1-2',
      treatments: [
        {
          name: 'Deep Cleansing Facial',
          frequency: 'Weekly',
          nextDate: 'March 8, 2026',
          description: 'Professional extraction and purification'
        },
        {
          name: 'LED Light Therapy',
          frequency: 'Bi-weekly',
          nextDate: 'March 10, 2026',
          description: 'Blue light acne treatment'
        }
      ],
      homecare: [
        'Gentle Cleanser - Morning & Night',
        'Salicylic Acid Serum - Evening',
        'Oil-Free Moisturizer - Morning & Night',
        'SPF 50 Sunscreen - Morning'
      ]
    },
    {
      title: 'Phase 2: Active Treatment',
      duration: 'Weeks 3-4',
      treatments: [
        {
          name: 'Chemical Peel',
          frequency: 'Weekly',
          nextDate: 'March 15, 2026',
          description: 'Glycolic acid peel for cell turnover'
        },
        {
          name: 'High-Frequency Treatment',
          frequency: 'Weekly',
          nextDate: 'March 17, 2026',
          description: 'Antibacterial oxygenation therapy'
        }
      ],
      homecare: [
        'Gentle Cleanser - Morning & Night',
        'Treatment Serum - Evening',
        'Niacinamide Booster - Morning',
        'Barrier Repair Cream - Night',
        'SPF 50 Sunscreen - Morning'
      ]
    },
    {
      title: 'Phase 3: Maintenance',
      duration: 'Weeks 5-6',
      treatments: [
        {
          name: 'Hydrafacial',
          frequency: 'Bi-weekly',
          nextDate: 'March 22, 2026',
          description: 'Hydration and skin barrier support'
        },
        {
          name: 'Brightening Facial',
          frequency: 'Once',
          nextDate: 'March 29, 2026',
          description: 'Post-inflammatory hyperpigmentation treatment'
        }
      ],
      homecare: [
        'Gentle Cleanser - Morning & Night',
        'Vitamin C Serum - Morning',
        'Retinol Treatment - 3x/week (Evening)',
        'Hydrating Moisturizer - Morning & Night',
        'SPF 50 Sunscreen - Morning'
      ]
    }
  ]
};

// Or set to null to show empty state:
// const mockTreatmentPlan = null;

// Previous Treatment Plans
const mockTreatmentHistory = [
  {
    planName: 'Hydration Renewal',
    concern: 'Dehydration',
    assignedDate: 'December 1, 2025',
    completedDate: 'January 31, 2026',
    duration: '8 weeks',
    createdBy: 'Pashmina Beauty Studio',
    status: 'completed' as const,
  },
  {
    planName: 'Anti-Aging Protocol',
    concern: 'Fine Lines & Wrinkles',
    assignedDate: 'October 1, 2025',
    completedDate: 'November 30, 2025',
    duration: '8 weeks',
    createdBy: 'Pashmina Beauty Studio',
    status: 'completed' as const,
  },
];

const mockNotifications = [
  {
    id: '1',
    type: 'appointment',
    title: 'Appointment Reminder',
    message: 'Your Signature Hydrafacial is scheduled for March 8 at 2:00 PM',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'order',
    title: 'Order Shipped',
    message: 'Your order #ORD-2489 has been shipped and will arrive in 2-3 days',
    time: '1 day ago',
    read: false,
  },
  {
    id: '3',
    type: 'offer',
    title: 'Special Offer',
    message: '20% off all serums this week. Shop now to save on your favorites!',
    time: '2 days ago',
    read: true,
  },
  {
    id: '4',
    type: 'treatment',
    title: 'New Treatment Available',
    message: 'Try our new Oxygen Infusion Facial - book your session today',
    time: '3 days ago',
    read: true,
  },
];

export default function DashboardPage() {
  const { isAuthenticated, user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const [showUpdateBanner, setShowUpdateBanner] = useState(mockTreatmentPlan?.hasUpdate || false);
  const [treatmentPlanTab, setTreatmentPlanTab] = useState<TreatmentPlanTab>('current');
  const [selectedAppointment, setSelectedAppointment] = useState<typeof mockAppointments[0] | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [newAppointmentDate, setNewAppointmentDate] = useState('');
  const [newAppointmentTime, setNewAppointmentTime] = useState('');

  if (!isAuthenticated) {
    return <Link to="/" replace />;
  }

  const tabs = [
    { key: 'dashboard' as Tab, label: 'Dashboard', icon: User },
    { key: 'appointments' as Tab, label: 'My Appointments', icon: Calendar },
    { key: 'orders' as Tab, label: 'Orders', icon: Package },
    { key: 'treatment-plan' as Tab, label: 'Treatment Plan', icon: Heart },
    { key: 'notifications' as Tab, label: 'Notifications', icon: Bell },
    { key: 'settings' as Tab, label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-accent/20 text-accent border-accent/30';
    if (status === 'updating') return 'bg-amber-100 text-amber-700 border-amber-300';
    if (status === 'completed') return 'bg-green-100 text-green-700 border-green-300';
    return 'bg-secondary/30 text-muted-foreground border-border';
  };

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-8">
          {/* Header */}
          <div className="mb-12">
            <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Your Account</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-2" style={{ fontWeight: 400 }}>
              Welcome back, {user?.name.split(' ')[0]}
            </h1>
            <p className="text-muted-foreground">Manage your appointments, orders, and preferences</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Tabs */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-28">
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                          activeTab === tab.key
                            ? 'bg-accent/10 text-accent font-medium'
                            : 'text-foreground/70 hover:bg-secondary/50 hover:text-foreground'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3">
              <div className="bg-card border border-border rounded-2xl p-8">
                {activeTab === 'dashboard' && (
                  <div>
                    <h2 className="font-serif text-3xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                      Dashboard Overview
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-blush/30 to-accent/10 rounded-2xl p-6">
                        <Calendar className="w-8 h-8 text-accent mb-3" />
                        <p className="text-2xl font-serif text-foreground mb-1" style={{ fontWeight: 400 }}>3</p>
                        <p className="text-sm text-muted-foreground">Upcoming Appointments</p>
                      </div>
                      <div className="bg-gradient-to-br from-blush/30 to-accent/10 rounded-2xl p-6">
                        <Package className="w-8 h-8 text-accent mb-3" />
                        <p className="text-2xl font-serif text-foreground mb-1" style={{ fontWeight: 400 }}>2</p>
                        <p className="text-sm text-muted-foreground">Active Orders</p>
                      </div>
                      <div className="bg-gradient-to-br from-blush/30 to-accent/10 rounded-2xl p-6">
                        <Heart className="w-8 h-8 text-accent mb-3" />
                        <p className="text-2xl font-serif text-foreground mb-1" style={{ fontWeight: 400 }}>5</p>
                        <p className="text-sm text-muted-foreground">Saved Treatments</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-center py-8">
                      Select a tab from the sidebar to view detailed information
                    </p>
                  </div>
                )}

                {activeTab === 'appointments' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-3xl text-foreground" style={{ fontWeight: 400 }}>
                        My Appointments
                      </h2>
                      <Link to="/services">
                        <button className="px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all">
                          Book New
                        </button>
                      </Link>
                    </div>
                    <div className="space-y-4">
                      {mockAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="bg-gradient-to-br from-blush/20 to-accent/5 border border-border rounded-2xl p-6 hover:shadow-lg hover:border-accent/30 transition-all"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-serif text-xl text-foreground mb-1" style={{ fontWeight: 400 }}>
                                {appointment.service}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                  <Calendar className="w-4 h-4" />
                                  {appointment.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <Clock className="w-4 h-4" />
                                  {appointment.time}
                                </span>
                              </div>
                            </div>
                            <div
                              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider ${
                                appointment.status === 'confirmed'
                                  ? 'bg-accent/20 text-accent border border-accent/30'
                                  : 'bg-amber-100 text-amber-700 border border-amber-300'
                              }`}
                            >
                              {appointment.status}
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-border/50">
                            <div className="flex items-center gap-6 text-sm">
                              <span className="text-muted-foreground">
                                Duration: <span className="text-foreground font-medium">{appointment.duration}</span>
                              </span>
                              <span className="text-muted-foreground">
                                Price: <span className="text-accent font-serif text-lg" style={{ fontWeight: 400 }}>${appointment.price}</span>
                              </span>
                            </div>
                            <button 
                              onClick={() => setSelectedAppointment(appointment)}
                              className="text-xs uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
                            >
                              Manage →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-3xl text-foreground" style={{ fontWeight: 400 }}>
                        Order History
                      </h2>
                      <Link to="/shop">
                        <button className="px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all">
                          Shop Now
                        </button>
                      </Link>
                    </div>
                    <div className="space-y-4">
                      {mockOrders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-gradient-to-br from-blush/20 to-accent/5 border border-border rounded-2xl p-6 hover:shadow-lg hover:border-accent/30 transition-all"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-serif text-xl text-foreground mb-1" style={{ fontWeight: 400 }}>
                                Order {order.id}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                  <Calendar className="w-4 h-4" />
                                  {order.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <Package className="w-4 h-4" />
                                  {order.items.length} items
                                </span>
                              </div>
                            </div>
                            <div
                              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider flex items-center gap-2 ${
                                order.status === 'delivered'
                                  ? 'bg-accent/20 text-accent border border-accent/30'
                                  : 'bg-amber-100 text-amber-700 border border-amber-300'
                              }`}
                            >
                              {order.status === 'delivered' ? (
                                <CheckCircle className="w-3.5 h-3.5" />
                              ) : (
                                <Truck className="w-3.5 h-3.5" />
                              )}
                              {order.status}
                            </div>
                          </div>
                          <div className="mb-4">
                            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Items</p>
                            <div className="flex flex-wrap gap-2">
                              {order.items.map((item, index) => (
                                <span
                                  key={index}
                                  className="px-3 py-1 bg-background/60 border border-border rounded-full text-xs text-foreground"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-border/50">
                            <span className="text-muted-foreground text-sm">
                              Total: <span className="text-accent font-serif text-xl ml-2" style={{ fontWeight: 400 }}>${order.total}</span>
                            </span>
                            <button 
                              onClick={() => setSelectedOrder(order)}
                              className="text-xs uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
                            >
                              View Details →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'treatment-plan' && (
                  <div>
                    {/* Tab Switcher */}
                    <div className="flex items-center gap-2 mb-8 p-1 bg-secondary/30 rounded-full w-fit">
                      <button
                        onClick={() => setTreatmentPlanTab('current')}
                        className={`px-6 py-2 text-xs uppercase tracking-wider rounded-full transition-all ${
                          treatmentPlanTab === 'current'
                            ? 'bg-foreground text-primary-foreground'
                            : 'text-foreground/70 hover:text-foreground'
                        }`}
                      >
                        Current Plan
                      </button>
                      <button
                        onClick={() => setTreatmentPlanTab('history')}
                        className={`px-6 py-2 text-xs uppercase tracking-wider rounded-full transition-all flex items-center gap-2 ${
                          treatmentPlanTab === 'history'
                            ? 'bg-foreground text-primary-foreground'
                            : 'text-foreground/70 hover:text-foreground'
                        }`}
                      >
                        <History className="w-3.5 h-3.5" />
                        History
                      </button>
                    </div>

                    {/* Current Plan Tab */}
                    {treatmentPlanTab === 'current' && (
                      <>
                        {mockTreatmentPlan ? (
                          <>
                            {/* Update Banner */}
                            {showUpdateBanner && (
                              <div className="mb-6 bg-gradient-to-r from-blush/30 to-accent/20 border border-accent/30 rounded-2xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Sparkles className="w-5 h-5 text-accent" />
                                  <p className="text-sm text-foreground">Your treatment plan has been updated.</p>
                                </div>
                                <button 
                                  onClick={() => setShowUpdateBanner(false)}
                                  className="px-4 py-2 text-[10px] uppercase tracking-wider bg-accent text-white rounded-full hover:bg-accent/90 transition-all"
                                >
                                  View Changes
                                </button>
                              </div>
                            )}

                            {/* Top Summary Card */}
                            <div className="bg-gradient-to-br from-blush/20 via-blush/10 to-accent/10 border border-accent/20 rounded-2xl p-8 mb-8">
                              <div className="flex items-start justify-between mb-6">
                                <div>
                                  <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-2">Treatment Plan</p>
                                  <h2 className="font-serif text-3xl text-foreground mb-3" style={{ fontWeight: 400 }}>
                                    {mockTreatmentPlan.planName}
                                  </h2>
                                  <div className="flex items-center gap-4 text-sm">
                                    <span className="px-3 py-1 bg-blush/30 text-foreground rounded-full border border-accent/20">
                                      {mockTreatmentPlan.concern}
                                    </span>
                                    <span className={`px-3 py-1 rounded-full border text-xs uppercase tracking-wider ${getStatusColor(mockTreatmentPlan.status)}`}>
                                      {mockTreatmentPlan.status}
                                    </span>
                                  </div>
                                </div>
                                <Heart className="w-8 h-8 text-accent" />
                              </div>

                              <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div>
                                  <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">Assigned Date</p>
                                  <p className="text-sm text-foreground">{mockTreatmentPlan.assignedDate}</p>
                                </div>
                                <div>
                                  <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">Created By</p>
                                  <p className="text-sm text-foreground">{mockTreatmentPlan.createdBy}</p>
                                </div>
                              </div>

                              {/* Progress Bar */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <p className="text-xs text-muted-foreground">Progress</p>
                                  <p className="text-xs text-foreground font-medium">
                                    Week {mockTreatmentPlan.currentWeek} of {mockTreatmentPlan.totalWeeks}
                                  </p>
                                </div>
                                <div className="h-2 bg-secondary/30 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-blush to-accent transition-all duration-500"
                                    style={{ width: `${(mockTreatmentPlan.currentWeek / mockTreatmentPlan.totalWeeks) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Phases */}
                            <div className="space-y-6">
                              {mockTreatmentPlan.phases.map((phase, index) => (
                                <div key={index} className="bg-gradient-to-br from-blush/10 to-accent/5 border border-border rounded-2xl p-6">
                                  <div className="mb-4">
                                    <h3 className="font-serif text-xl text-foreground mb-1" style={{ fontWeight: 400 }}>
                                      {phase.title}
                                    </h3>
                                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{phase.duration}</p>
                                  </div>

                                  {/* Treatments */}
                                  <div className="mb-6">
                                    <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-3">In-Clinic Treatments</p>
                                    <div className="space-y-3">
                                      {phase.treatments.map((treatment, tIndex) => (
                                        <div key={tIndex} className="flex items-start justify-between">
                                          <div className="flex-1">
                                            <p className="text-foreground font-serif text-base mb-0.5" style={{ fontWeight: 400 }}>
                                              {treatment.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground mb-1">{treatment.description}</p>
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                              <span className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5" />
                                                {treatment.frequency}
                                              </span>
                                              <span className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                Next: {treatment.nextDate}
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Homecare */}
                                  <div>
                                    <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Home Care Routine</p>
                                    <ul className="space-y-2">
                                      {phase.homecare.map((item, hIndex) => (
                                        <li key={hIndex} className="text-sm text-foreground/80 flex items-start gap-2">
                                          <span className="text-accent mt-1.5">•</span>
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          // Empty State
                          <div className="flex items-center justify-center py-16">
                            <div className="bg-gradient-to-br from-blush/20 to-accent/10 border border-border rounded-2xl p-12 max-w-md text-center">
                              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                                <Heart className="w-8 h-8 text-accent" />
                              </div>
                              <h3 className="font-serif text-2xl text-foreground mb-3" style={{ fontWeight: 400 }}>
                                Your Ritual Begins Soon
                              </h3>
                              <p className="text-sm text-muted-foreground mb-6">
                                Our aestheticians will design your personalized skincare journey.
                              </p>
                              <Link to="/booking?step=consultation">
                                <button className="px-6 py-3 text-[10px] uppercase tracking-[0.2em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all">
                                  Book Consultation
                                </button>
                              </Link>
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {/* History Tab */}
                    {treatmentPlanTab === 'history' && (
                      <div className="space-y-6">
                        {mockTreatmentHistory.map((plan, index) => (
                          <div key={index} className="bg-gradient-to-br from-blush/10 to-accent/5 border border-border rounded-2xl p-6">
                            <div className="mb-4">
                              <h3 className="font-serif text-xl text-foreground mb-1" style={{ fontWeight: 400 }}>
                                {plan.planName}
                              </h3>
                              <p className="text-xs uppercase tracking-wider text-muted-foreground">{plan.duration}</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                              <div>
                                <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">Assigned Date</p>
                                <p className="text-sm text-foreground">{plan.assignedDate}</p>
                              </div>
                              <div>
                                <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">Completed Date</p>
                                <p className="text-sm text-foreground">{plan.completedDate}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm">
                              <span className="px-3 py-1 bg-blush/30 text-foreground rounded-full border border-accent/20">
                                {plan.concern}
                              </span>
                              <span className={`px-3 py-1 rounded-full border text-xs uppercase tracking-wider ${getStatusColor(plan.status)}`}>
                                {plan.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div>
                    <h2 className="font-serif text-3xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                      Notifications
                    </h2>
                    <div className="space-y-4">
                      {mockNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`bg-gradient-to-br border rounded-2xl p-6 hover:shadow-lg transition-all ${
                            notification.read
                              ? 'from-secondary/20 to-background border-border'
                              : 'from-blush/20 to-accent/5 border-accent/20'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider ${
                                    notification.type === 'appointment'
                                      ? 'bg-accent/20 text-accent'
                                      : notification.type === 'order'
                                      ? 'bg-amber-100 text-amber-700'
                                      : notification.type === 'offer'
                                      ? 'bg-rose-100 text-rose-700'
                                      : 'bg-blue-100 text-blue-700'
                                  }`}
                                >
                                  {notification.type}
                                </span>
                                {!notification.read && (
                                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                )}
                              </div>
                              <h3 className="font-serif text-lg text-foreground mb-2" style={{ fontWeight: 400 }}>
                                {notification.title}
                              </h3>
                              <p className="text-sm text-foreground/70 mb-3">{notification.message}</p>
                              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div>
                    <h2 className="font-serif text-3xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                      Account Settings
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={user?.name}
                          readOnly
                          className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={user?.email}
                          readOnly
                          className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          value={user?.phone}
                          readOnly
                          className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl text-sm"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground italic">
                        Contact support to update your account information
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-background border border-border/30 shadow-2xl max-w-lg w-full">
            {/* Modal Header */}
            <div className="px-10 py-6 flex items-start justify-between border-b border-border/20">
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-2">Order</p>
                <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
                  {selectedOrder.id}
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-muted-foreground hover:text-foreground transition-colors mt-1"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-10 pb-10 space-y-6">
              {/* Order Status & Dates */}
              <div className="space-y-3 pt-6">
                <div className="flex items-center gap-2">
                  {selectedOrder.status === 'delivered' ? (
                    <CheckCircle className="w-4 h-4 text-accent" />
                  ) : (
                    <Truck className="w-4 h-4 text-accent" />
                  )}
                  <span className="text-sm text-foreground capitalize">{selectedOrder.status}</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order Date</span>
                    <span className="text-foreground">{selectedOrder.date}</span>
                  </div>
                  {selectedOrder.deliveryDate && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivered</span>
                      <span className="text-foreground">{selectedOrder.deliveryDate}</span>
                    </div>
                  )}
                  {selectedOrder.estimatedDelivery && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. Delivery</span>
                      <span className="text-foreground">{selectedOrder.estimatedDelivery}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3 pt-5 border-t border-border/10">
                <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Items</p>
                {selectedOrder.itemDetails.map((item, index) => (
                  <div key={index} className="flex items-start justify-between">
                    <div>
                      <p className="text-foreground font-serif text-base mb-0.5" style={{ fontWeight: 400 }}>
                        {item.name}
                      </p>
                      <p className="text-sm text-muted-foreground">Qty {item.quantity}</p>
                    </div>
                    <p className="text-accent font-serif text-base" style={{ fontWeight: 400 }}>
                      ${item.price}
                    </p>
                  </div>
                ))}
              </div>

              {/* Shipping Address */}
              <div className="space-y-2 pt-5 border-t border-border/10">
                <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Shipping Address</p>
                <p className="text-sm text-foreground leading-relaxed">{selectedOrder.shippingAddress}</p>
              </div>

              {/* Payment & Tracking */}
              <div className="space-y-2.5 text-sm pt-5 border-t border-border/10">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment</span>
                  <span className="text-foreground">{selectedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tracking</span>
                  <span className="text-foreground font-mono text-xs">{selectedOrder.trackingNumber}</span>
                </div>
              </div>

              {/* Order Total */}
              <div className="pt-6 space-y-2 border-t border-border/20">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${selectedOrder.total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-accent">Free</span>
                </div>
                <div className="flex justify-between items-baseline pt-3">
                  <span className="text-foreground text-sm">Total</span>
                  <span className="text-accent font-serif text-2xl" style={{ fontWeight: 400 }}>
                    ${selectedOrder.total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Management Modal */}
      <AppointmentManagementModal
        isOpen={!!selectedAppointment && !showCancelModal}
        onClose={() => setSelectedAppointment(null)}
        appointment={selectedAppointment}
        onReschedule={() => {
          setShowCancelModal(true);
        }}
        onCancel={() => {
          setShowCancelModal(true);
        }}
      />

      {/* Cancel Appointment Modal */}
      <CancelAppointmentModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        appointment={selectedAppointment}
        canRefund={selectedAppointment ? (() => {
          const appointmentDate = new Date(selectedAppointment.date);
          const today = new Date();
          const hoursUntilAppointment = (appointmentDate.getTime() - today.getTime()) / (1000 * 60 * 60);
          return hoursUntilAppointment >= 48;
        })() : false}
        onConfirm={() => {
          // Close cancel modal and show confirmation
          setShowCancelModal(false);
          setSelectedAppointment(null);
        }}
      />

      </div>
  );
}