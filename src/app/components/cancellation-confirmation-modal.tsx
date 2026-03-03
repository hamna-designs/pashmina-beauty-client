import { X, CheckCircle, Calendar, Clock, DollarSign, AlertCircle } from 'lucide-react';

interface CancellationConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: string;
  date: string;
  time: string;
  deposit: number;
  canRefund: boolean;
}

export function CancellationConfirmationModal({
  isOpen,
  onClose,
  service,
  date,
  time,
  deposit,
  canRefund,
}: CancellationConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background border border-border/30 shadow-2xl max-w-xl w-full rounded-2xl">
        {/* Modal Header */}
        <div className="px-10 py-6 flex items-start justify-between border-b border-border/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-1">Confirmed</p>
              <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
                Appointment Cancelled
              </h2>
            </div>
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
          {/* Cancellation Message */}
          <div className={`border rounded-2xl p-6 text-center ${
            canRefund 
              ? 'bg-gradient-to-br from-accent/10 to-blush/10 border-accent/20' 
              : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'
          }`}>
            <p className="text-foreground/80 leading-relaxed">
              {canRefund 
                ? "Your appointment has been successfully cancelled. We've sent a confirmation email with your refund details."
                : 'Your appointment has been cancelled. Due to our cancellation policy, your deposit is non-refundable.'}
            </p>
          </div>

          {/* Cancelled Appointment Details */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Cancelled Appointment</p>
            <div className="space-y-3">
              <div>
                <p className="font-serif text-xl text-foreground mb-1" style={{ fontWeight: 400 }}>
                  {service}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-foreground/70">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  {date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  {time}
                </span>
              </div>
            </div>
          </div>

          {/* Refund Information */}
          <div className={`border rounded-2xl p-5 ${
            canRefund
              ? 'bg-gradient-to-br from-blush/20 to-accent/5 border-accent/20'
              : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'
          }`}>
            <div className="flex items-start gap-3">
              {canRefund ? (
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {canRefund ? 'Full Refund Issued' : 'Deposit Status'}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className={`w-4 h-4 ${canRefund ? 'text-accent' : 'text-amber-600'}`} />
                    <span className={`font-serif text-lg ${canRefund ? 'text-accent' : 'text-amber-600'}`} style={{ fontWeight: 400 }}>
                      ${deposit}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-foreground/80">
                  {canRefund 
                    ? 'Your deposit will be refunded to your original payment method within 5-7 business days.'
                    : 'Cancellations made less than 48 hours before the appointment are subject to a non-refundable deposit fee.'}
                </p>
              </div>
            </div>
          </div>

          {/* Policy Reminder */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Cancellation Policy</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Cancellations 48+ hours before: Full deposit refund</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Cancellations within 48 hours: Deposit is non-refundable</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>No-shows: Full treatment charge applies</span>
              </li>
            </ul>
          </div>

          {/* Next Steps */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">We'd Love to See You Again</p>
            <p className="text-sm text-foreground/80">
              Book your next appointment anytime. We're here to help you achieve your skincare goals.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-10 py-6 border-t border-border/20 flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-border rounded-full text-sm uppercase tracking-wider text-foreground hover:bg-secondary/50 transition-all"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              // Navigate to services page
              window.location.href = '/services';
            }}
            className="flex-1 px-6 py-3 bg-foreground text-primary-foreground rounded-full text-sm uppercase tracking-wider hover:bg-foreground/90 transition-all"
          >
            Book Again
          </button>
        </div>
      </div>
    </div>
  );
}