import { X, AlertCircle } from 'lucide-react';

interface CancelAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  appointment: {
    service: string;
    date: string;
    time: string;
    deposit: number;
  } | null;
  canRefund: boolean;
}

export function CancelAppointmentModal({
  isOpen,
  onClose,
  onConfirm,
  appointment,
  canRefund,
}: CancelAppointmentModalProps) {
  if (!isOpen || !appointment) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background border border-border/30 shadow-2xl max-w-lg w-full rounded-2xl">
        {/* Modal Header */}
        <div className="px-10 py-6 flex items-start justify-between border-b border-border/20">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-blush mb-2">Confirm Cancellation</p>
            <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
              Cancel Appointment?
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
          <p className="text-foreground/80">
            You are about to cancel the following appointment:
          </p>

          {/* Appointment Info */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-5 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service</span>
              <span className="text-foreground font-medium">{appointment.service}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span className="text-foreground font-medium">{appointment.date}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Time</span>
              <span className="text-foreground font-medium">{appointment.time}</span>
            </div>
          </div>

          {/* Refund Policy */}
          <div className={`border rounded-2xl p-5 ${
            canRefund 
              ? 'bg-accent/10 border-accent/20' 
              : 'bg-blush/20 border-blush/30'
          }`}>
            <div className="flex items-start gap-3">
              <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                canRefund ? 'text-accent' : 'text-blush'
              }`} />
              <div>
                <h3 className="font-serif text-base text-foreground mb-2" style={{ fontWeight: 400 }}>
                  {canRefund ? 'Deposit Refund' : 'Deposit Forfeiture'}
                </h3>
                {canRefund ? (
                  <p className="text-sm text-foreground/80">
                    Since you're cancelling more than 48 hours in advance, your deposit of{' '}
                    <span className="text-accent font-medium">${appointment.deposit}</span> will be fully refunded 
                    within 5-7 business days.
                  </p>
                ) : (
                  <p className="text-sm text-foreground/80">
                    Since you're cancelling within 48 hours of your appointment, your deposit of{' '}
                    <span className="font-medium">${appointment.deposit}</span> will not be refunded 
                    as per our cancellation policy.
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            This action cannot be undone. You will receive a confirmation email once the cancellation is processed.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="px-10 py-6 border-t border-border/20 flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-border rounded-full text-sm uppercase tracking-wider text-foreground hover:bg-secondary/50 transition-all"
          >
            Keep Appointment
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-blush/80 text-foreground rounded-full text-sm uppercase tracking-wider hover:bg-blush transition-all"
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
