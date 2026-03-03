import { X, AlertCircle } from 'lucide-react';

interface BookingPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  deposit: number;
}

export function BookingPolicyModal({ isOpen, onClose, onAccept, deposit }: BookingPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background border border-border/30 shadow-2xl max-w-lg w-full rounded-2xl">
        {/* Modal Header */}
        <div className="px-10 py-6 flex items-start justify-between border-b border-border/20">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-2">Booking Policy</p>
            <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
              Cancellation & Deposit Terms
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
          {/* Deposit Information */}
          <div className="bg-gradient-to-br from-blush/20 to-accent/10 border border-accent/20 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-lg text-foreground mb-2" style={{ fontWeight: 400 }}>
                  Deposit Required
                </h3>
                <p className="text-sm text-foreground/80 mb-2">
                  A deposit of <span className="text-accent font-serif text-lg" style={{ fontWeight: 400 }}>${deposit}</span> is required to secure your appointment.
                </p>
                <p className="text-xs text-muted-foreground">
                  This deposit will be applied to your final service total.
                </p>
              </div>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div>
            <h3 className="font-serif text-lg text-foreground mb-4" style={{ fontWeight: 400 }}>
              Cancellation Policy
            </h3>
            <div className="space-y-3 text-sm text-foreground/80">
              <div className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <p>
                  <span className="font-medium">Cancellations made 48 hours or more before your appointment:</span> Full deposit refund
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <p>
                  <span className="font-medium">Cancellations made less than 48 hours before your appointment:</span> Deposit is non-refundable
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <p>
                  <span className="font-medium">No-shows:</span> Deposit is forfeited
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <p>
                  <span className="font-medium">Rescheduling:</span> Free rescheduling up to 24 hours before your appointment
                </p>
              </div>
            </div>
          </div>

          {/* Additional Terms */}
          <div className="pt-6 border-t border-border/10">
            <p className="text-xs text-muted-foreground leading-relaxed">
              By confirming this booking, you acknowledge that you have read and agree to our cancellation policy. 
              We understand that plans change, and we appreciate your understanding of our policy which allows us 
              to serve all our clients with excellence.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-10 py-6 border-t border-border/20 flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-border rounded-full text-sm uppercase tracking-wider text-foreground hover:bg-secondary/50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onAccept}
            className="flex-1 px-6 py-3 bg-foreground text-primary-foreground rounded-full text-sm uppercase tracking-wider hover:bg-foreground/90 transition-all"
          >
            Accept & Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
