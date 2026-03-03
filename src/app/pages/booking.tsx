import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { GoldParticles } from '../components/gold-particles';
import { BookingPolicyModal } from '../components/booking-policy-modal';
import { services } from '../data/services';
import { Clock, Calendar, ArrowRight, Check, ChevronLeft } from 'lucide-react';

export default function BookingPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === serviceId);

  const [step, setStep] = useState<'date' | 'time' | 'contact' | 'review' | 'success'>('date');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  if (!service) {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-32 pb-20 text-center">
          <h1 className="font-serif text-4xl text-foreground mb-4">Service Not Found</h1>
          <Link to="/services" className="text-accent hover:text-accent/80 transition-colors">
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  // Mock available dates
  const availableDates = [
    'March 5, 2026',
    'March 6, 2026',
    'March 7, 2026',
    'March 10, 2026',
    'March 11, 2026',
    'March 12, 2026',
  ];

  // Mock available times
  const availableTimes = [
    '9:00 AM',
    '10:30 AM',
    '12:00 PM',
    '2:00 PM',
    '3:30 PM',
    '5:00 PM',
  ];

  // Calculate deposit (25% of service price, rounded)
  const depositAmount = Math.round(service.price * 0.25);

  const handleConfirmBooking = () => {
    setStep('success');
    setShowPolicyModal(false);
  };

  const handlePolicyAccept = () => {
    handleConfirmBooking();
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'contact', label: 'Contact' },
      { key: 'review', label: 'Review' },
    ];

    const currentStepIndex = steps.findIndex(s => s.key === step);

    return (
      <div className="flex items-center justify-center gap-3 mb-12">
        {steps.map((s, index) => (
          <div key={s.key} className="flex items-center">
            <div className={`flex items-center gap-2 ${index <= currentStepIndex ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                index <= currentStepIndex 
                  ? 'bg-accent text-foreground' 
                  : 'bg-secondary text-muted-foreground'
              }`}>
                {index < currentStepIndex ? (
                  <Check className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </div>
              <span className="text-xs uppercase tracking-wider hidden md:inline">{s.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-12 md:w-16 h-px mx-2 ${index < currentStepIndex ? 'bg-accent' : 'bg-border'}`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  if (step === 'success') {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-accent" />
              </div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Success</p>
              <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4" style={{ fontWeight: 400 }}>
                Booking Confirmed
              </h1>
              <p className="text-muted-foreground mb-8">
                Your appointment has been confirmed. We've sent details to your email.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blush/40 to-accent/10 rounded-3xl p-8 mb-8 text-left">
              <h2 className="font-serif text-2xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                Appointment Details
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="text-foreground font-medium">{service.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="text-foreground font-medium">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="text-foreground font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="text-foreground font-medium">{service.duration}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-border">
                  <span className="text-foreground font-medium">Total</span>
                  <span className="text-2xl text-accent font-serif" style={{ fontWeight: 400 }}>${service.price}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Link
                to="/services"
                className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all duration-300 text-center"
              >
                Back to Services
              </Link>
              <Link
                to="/dashboard"
                className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all duration-300 text-center"
              >
                View Appointments
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      
      <div className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-8">
          {/* Back Button */}
          <button
            onClick={() => navigate(`/services/${serviceId}`)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Service
          </button>

          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Book Your Treatment</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4" style={{ fontWeight: 400 }}>
              {service.name}
            </h1>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {service.duration}
              </span>
              <span className="text-2xl text-accent font-serif" style={{ fontWeight: 400 }}>
                ${service.price}
              </span>
            </div>
          </div>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Step Content */}
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 mb-8">
            {/* Date Selection */}
            {step === 'date' && (
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                  Select a Date
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`p-4 rounded-2xl border-2 transition-all text-left ${
                        selectedDate === date
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <Calendar className="w-5 h-5 mb-2 text-accent" />
                      <div className="text-sm font-medium">{date}</div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep('time')}
                  disabled={!selectedDate}
                  className="w-full mt-8 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}

            {/* Time Selection */}
            {step === 'time' && (
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-2" style={{ fontWeight: 400 }}>
                  Select a Time
                </h2>
                <p className="text-sm text-muted-foreground mb-6">{selectedDate}</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-4 rounded-2xl border-2 transition-all ${
                        selectedTime === time
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="text-sm font-medium">{time}</div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep('date')}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('contact')}
                    disabled={!selectedTime}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Contact Info */}
            {step === 'contact' && (
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={contactInfo.name}
                      onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
                      Special Notes (Optional)
                    </label>
                    <textarea
                      value={contactInfo.notes}
                      onChange={(e) => setContactInfo({ ...contactInfo, notes: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm resize-none"
                      rows={4}
                      placeholder="Any allergies or special requests?"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep('time')}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('review')}
                    disabled={!contactInfo.name || !contactInfo.email || !contactInfo.phone}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Review & Confirm */}
            {step === 'review' && (
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6" style={{ fontWeight: 400 }}>
                  Review & Confirm
                </h2>
                
                <div className="space-y-6 mb-8">
                  <div className="bg-gradient-to-br from-blush/30 to-accent/5 rounded-2xl p-6">
                    <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Appointment Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service</span>
                        <span className="text-foreground font-medium">{service.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span className="text-foreground font-medium">{selectedDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time</span>
                        <span className="text-foreground font-medium">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="text-foreground font-medium">{service.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blush/30 to-accent/5 rounded-2xl p-6">
                    <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Contact Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name</span>
                        <span className="text-foreground font-medium">{contactInfo.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email</span>
                        <span className="text-foreground font-medium">{contactInfo.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone</span>
                        <span className="text-foreground font-medium">{contactInfo.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blush/30 to-accent/5 rounded-2xl p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground font-medium">Total Amount</span>
                      <span className="text-3xl text-accent font-serif" style={{ fontWeight: 400 }}>${service.price}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      A 25% deposit is required to confirm. Cancellations within 24 hours are non-refundable.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep('contact')}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setShowPolicyModal(true)}
                    className="flex-1 px-8 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all hover:shadow-xl hover:shadow-foreground/30 group flex items-center justify-center gap-2"
                  >
                    Confirm Booking
                    <Check className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <BookingPolicyModal
        isOpen={showPolicyModal}
        onClose={() => setShowPolicyModal(false)}
        onAccept={handlePolicyAccept}
        deposit={depositAmount}
      />
    </div>
  );
}