import { useState } from 'react';
import { X, Calendar, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface RescheduleAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newDate: string, newTime: string) => void;
  appointment: {
    service: string;
    date: string;
    time: string;
    duration: string;
    price: number;
  } | null;
}

export function RescheduleAppointmentModal({
  isOpen,
  onClose,
  onConfirm,
  appointment,
}: RescheduleAppointmentModalProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  if (!isOpen || !appointment) return null;

  // Generate calendar days for current month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const isDateAvailable = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleDateSelect = (date: Date | null) => {
    if (date && isDateAvailable(date)) {
      setSelectedDate(formatDate(date));
      setSelectedTime(null); // Reset time when date changes
    }
  };

  const availableTimes = [
    '9:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
  ];

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      onConfirm(selectedDate, selectedTime);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background border border-border/30 shadow-2xl max-w-2xl w-full rounded-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="px-10 py-6 flex items-start justify-between border-b border-border/20 sticky top-0 bg-background z-10">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-2">Reschedule</p>
            <h2 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
              Choose New Date & Time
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
        <div className="px-10 py-8 space-y-8">
          {/* Current Appointment Info */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Current Appointment</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service</span>
                <span className="text-foreground font-medium">{appointment.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Date</span>
                <span className="text-foreground font-medium">{appointment.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Time</span>
                <span className="text-foreground font-medium">{appointment.time}</span>
              </div>
            </div>
          </div>

          {/* Calendar */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg text-foreground" style={{ fontWeight: 400 }}>
                Select New Date
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={goToPreviousMonth}
                  className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium text-foreground min-w-[140px] text-center">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={goToNextMonth}
                  className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-gradient-to-br from-blush/10 to-accent/5 border border-border/20 rounded-2xl p-4">
              <div className="grid grid-cols-7 gap-2 mb-2">
                {dayNames.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs uppercase tracking-wider text-muted-foreground font-medium py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const available = isDateAvailable(day);
                  const isSelected = selectedDate === formatDate(day);
                  const isToday = day.toDateString() === new Date().toDateString();

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateSelect(day)}
                      disabled={!available}
                      className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-foreground text-primary-foreground shadow-lg'
                          : available
                          ? 'bg-background hover:bg-accent/10 hover:border-accent/30 border border-border text-foreground'
                          : 'bg-secondary/30 text-muted-foreground cursor-not-allowed opacity-50'
                      } ${isToday && !isSelected ? 'ring-2 ring-accent/50' : ''}`}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Time Selection */}
          {selectedDate && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="font-serif text-lg text-foreground" style={{ fontWeight: 400 }}>
                  Select New Time
                </h3>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      selectedTime === time
                        ? 'bg-foreground text-primary-foreground shadow-lg'
                        : 'bg-gradient-to-br from-blush/20 to-accent/10 border border-border hover:border-accent/30 text-foreground'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Summary */}
          {selectedDate && selectedTime && (
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-base text-foreground mb-2" style={{ fontWeight: 400 }}>
                    New Appointment Details
                  </h3>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-medium">{selectedDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-medium">{selectedTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Policy Note */}
          <div className="bg-secondary/50 border border-border/20 rounded-2xl p-4">
            <p className="text-xs text-foreground/80">
              <span className="font-medium">Note:</span> You can reschedule free of charge up to 24 hours before your appointment. 
              Your deposit will be transferred to the new date.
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
            onClick={handleConfirm}
            disabled={!selectedDate || !selectedTime}
            className={`flex-1 px-6 py-3 rounded-full text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              selectedDate && selectedTime
                ? 'bg-foreground text-primary-foreground hover:bg-foreground/90'
                : 'bg-secondary text-muted-foreground cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Confirm Reschedule
          </button>
        </div>
      </div>
    </div>
  );
}
