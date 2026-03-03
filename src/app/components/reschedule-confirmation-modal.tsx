import { X, CheckCircle, Calendar, Clock, ArrowRight } from 'lucide-react';

interface RescheduleConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  oldDate: string;
  oldTime: string;
  newDate: string;
  newTime: string;
  service: string;
  deposit: number;
}

export function RescheduleConfirmationModal({
  isOpen,
  onClose,
  oldDate,
  oldTime,
  newDate,
  newTime,
  service,
  deposit,
}: RescheduleConfirmationModalProps) {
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
              <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-1">Success</p>
              <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
                Appointment Rescheduled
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
          {/* Success Message */}
          <div className="bg-gradient-to-br from-accent/10 to-blush/10 border border-accent/20 rounded-2xl p-6 text-center">
            <p className="text-foreground/80 leading-relaxed">
              Your appointment has been successfully rescheduled. We've sent a confirmation email with your new appointment details.
            </p>
          </div>

          {/* Service Info */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Service</p>
            <p className="font-serif text-xl text-foreground" style={{ fontWeight: 400 }}>
              {service}
            </p>
          </div>

          {/* Date/Time Change Comparison */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              {/* Old Date/Time */}
              <div className="flex-1 bg-gradient-to-br from-secondary/50 to-secondary/30 border border-border rounded-2xl p-5 relative opacity-60">
                <div className="absolute top-3 right-3">
                  <span className="text-[8px] uppercase tracking-wider text-muted-foreground bg-background/80 px-2 py-1 rounded-full">
                    Previous
                  </span>
                </div>
                <div className="space-y-3 mt-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground line-through">{oldDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground line-through">{oldTime}</span>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <ArrowRight className="w-6 h-6 text-accent flex-shrink-0" />

              {/* New Date/Time */}
              <div className="flex-1 bg-gradient-to-br from-blush/30 to-accent/10 border border-accent/30 rounded-2xl p-5 relative">
                <div className="absolute top-3 right-3">
                  <span className="text-[8px] uppercase tracking-wider text-accent bg-accent/10 px-2 py-1 rounded-full">
                    New
                  </span>
                </div>
                <div className="space-y-3 mt-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span className="text-sm text-foreground font-medium">{newDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="text-sm text-foreground font-medium">{newTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deposit Information */}
          <div className="bg-gradient-to-br from-blush/20 to-accent/5 border border-border/20 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Deposit Transferred</p>
                <p className="text-sm text-foreground/80">
                  Your ${deposit} deposit has been automatically transferred to your new appointment date.
                </p>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">What's Next?</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Check your email for the updated confirmation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Add the new appointment to your calendar</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Arrive 10 minutes early for your treatment</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-10 py-6 border-t border-border/20">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-foreground text-primary-foreground rounded-full text-sm uppercase tracking-wider hover:bg-foreground/90 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}