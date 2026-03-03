import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { User, LogOut, Calendar, Package, Heart, Bell, Settings, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/auth-context';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export function ProfileDropdown({ isOpen, onClose, onOpenAuth }: ProfileDropdownProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    onClose();
    navigate('/');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  // Not logged in state
  if (!isAuthenticated) {
    return (
      <div
        ref={dropdownRef}
        className="absolute top-full right-0 mt-2 w-72 bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl shadow-foreground/10 overflow-hidden animate-fade-in"
      >
        <div className="p-6">
          {/* Greeting */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blush/40 to-accent/20 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-1" style={{ fontWeight: 400 }}>
              Welcome to Páshmina
            </h3>
            <p className="text-xs text-muted-foreground">Sign in to book treatments & shop</p>
          </div>

          {/* Auth Buttons */}
          <div className="space-y-3 mb-5">
            <button
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="w-full px-6 py-3 text-[10px] uppercase tracking-[0.2em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all duration-300"
            >
              Sign In
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="w-full px-6 py-3 text-[10px] uppercase tracking-[0.2em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all duration-300"
            >
              Create Account
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-border my-5" />

          {/* Quick Links */}
          <div className="space-y-2">
            <Link
              to="/services"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
            >
              <Sparkles className="w-4 h-4" />
              <span>View Services</span>
            </Link>
            <Link
              to="/shop"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop Products</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Logged in state
  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 mt-2 w-80 bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl shadow-foreground/10 overflow-hidden animate-fade-in"
    >
      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="absolute inset-0 bg-background/98 backdrop-blur-sm z-50 flex items-center justify-center p-6 rounded-2xl">
          <div className="text-center">
            <h4 className="font-serif text-xl text-foreground mb-3" style={{ fontWeight: 400 }}>
              Log out?
            </h4>
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to log out?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-secondary text-foreground rounded-full hover:bg-secondary/80 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-foreground text-primary-foreground rounded-full hover:bg-foreground/90 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        {/* User Info */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blush/60 to-accent/30 flex items-center justify-center text-foreground font-serif text-xl" style={{ fontWeight: 400 }}>
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-lg text-foreground truncate" style={{ fontWeight: 400 }}>
              {user?.name}
            </h3>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-4" />

        {/* Menu Items */}
        <div className="space-y-1 mb-4">
          <button
            onClick={() => handleNavigation('/dashboard')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <User className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => handleNavigation('/dashboard?tab=appointments')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <Calendar className="w-4 h-4" />
            <span>My Appointments</span>
          </button>
          <button
            onClick={() => handleNavigation('/dashboard?tab=orders')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <Package className="w-4 h-4" />
            <span>Orders</span>
          </button>
          <button
            onClick={() => handleNavigation('/dashboard?tab=treatment-plan')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <Heart className="w-4 h-4" />
            <span>Treatment Plan</span>
          </button>
          <button
            onClick={() => handleNavigation('/dashboard?tab=notifications')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-4" />

        {/* Bottom Items */}
        <div className="space-y-1">
          <button
            onClick={() => handleNavigation('/dashboard?tab=settings')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-accent hover:bg-accent/5 rounded-xl transition-all group"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/70 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all group"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
