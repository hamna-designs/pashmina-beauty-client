import { X, Calendar, Clock, MapPin, DollarSign, AlertCircle, Edit, Trash2 } from 'lucide-react';

interface AppointmentManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: {
    id: string;
    service: string;
    date: string;
    time: string;
    duration: string;
    price: number;
    status: string;
    deposit: number;
    bookedDate: string;
  } | null;
  onReschedule: () => void;
  onCancel: () => void;
}

export function AppointmentManagementModal({
  isOpen,
  onClose,
  appointment,
  onReschedule,
  onCancel,
}: AppointmentManagementModalProps) {
  if (!isOpen || !appointment) return null;

  // Calculate if cancellation is within 48 hours
  const appointmentDate = new Date(appointment.date);
  const today = new Date();
  const hoursUntilAppointment = (appointmentDate.getTime() - today.getTime()) / (1000 * 60 * 60);
  const canRefund = hoursUntilAppointment >= 48;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background border border-border/30 shadow-2xl max-w-2xl w-full rounded-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="px-10 py-6 flex items-start justify-between border-b border-border/20 sticky top-0 bg-background z-10">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-2">Appointment Details</p>
            <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
              {appointment.service}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors mt-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-10 py-8 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider ${
                appointment.status === 'confirmed'
                  ? 'bg-accent/20 text-accent'
                  : appointment.status === 'pending'
                  ? 'bg-blush/30 text-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {appointment.status}
            </span>
            <span className="text-xs text-muted-foreground">
              Booked on {appointment.bookedDate}
            </span>
          </div>

          {/* Appointment Details Card */}
          <div className="bg-gradient-to-br from-blush/20 to-accent/10 border border-accent/20 rounded-2xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Date</p>
                <p className="text-foreground font-medium">{appointment.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Time</p>
                <p className="text-foreground font-medium">
                  {appointment.time} • {appointment.duration}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                <p className="text-foreground font-medium">Pashmina Beauty Studio</p>
                <p className="text-sm text-muted-foreground">123 Luxury Avenue, Suite 100</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-border/20">
              <DollarSign className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Payment</p>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-foreground">Service Price</span>
                  <span className="text-foreground font-medium">${appointment.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">Deposit Paid</span>
                  <span className="text-accent font-medium">${appointment.deposit}</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-border/20">
                  <span className="text-foreground font-medium">Balance Due</span>
                  <span className="text-lg text-foreground font-serif" style={{ fontWeight: 400 }}>
                    ${appointment.price - appointment.deposit}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Cancellation Policy Warning */}
          <div className={`border rounded-2xl p-4 ${
            canRefund 
              ? 'bg-accent/10 border-accent/20' 
              : 'bg-blush/20 border-blush/30'
          }`}>
            <div className="flex items-start gap-3">
              <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                canRefund ? 'text-accent' : 'text-blush'
              }`} />
              <div>
                <h3 className="font-serif text-sm text-foreground mb-1" style={{ fontWeight: 400 }}>
                  Cancellation Policy
                </h3>
                {canRefund ? (
                  <p className="text-xs text-foreground/80">
                    You can cancel this appointment and receive a full deposit refund since it's more than 48 hours away.
                  </p>
                ) : (
                  <p className="text-xs text-foreground/80">
                    <span className="font-medium">Warning:</span> Cancelling within 48 hours of your appointment 
                    will result in forfeiture of your ${appointment.deposit} deposit.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Rescheduling Policy */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <Edit className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-sm text-foreground mb-1" style={{ fontWeight: 400 }}>
                  Rescheduling
                </h3>
                <p className="text-xs text-foreground/80">
                  You can reschedule your appointment free of charge up to 24 hours before your scheduled time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-10 py-6 border-t border-border/20 space-y-3">
          <div className="flex items-center gap-4">
            <button
              onClick={onReschedule}
              className="flex-1 px-6 py-3 border border-accent/30 bg-accent/5 rounded-full text-sm uppercase tracking-wider text-foreground hover:bg-accent/10 transition-all flex items-center justify-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Reschedule
            </button>
            <button
              onClick={onCancel}
              className="flex-1 px-6 py-3 border border-border rounded-full text-sm uppercase tracking-wider text-foreground hover:bg-blush/10 hover:border-blush/30 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Cancel Appointment
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-foreground text-primary-foreground rounded-full text-sm uppercase tracking-wider hover:bg-foreground/90 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
