import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Star,
  LifeBuoy,
  LogOut,
  Lock,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Plus,
  Trash2,
  Search,
  Award,
  KeyRound,
} from 'lucide-react';
import { useMystixStore, MystixOrder, OrderLifecycleStatus } from '../store/useMystixStore';
import {
  EmptyState,
  GlowingCard,
  NeonButton,
  SectionHeader,
} from '../components/ui/MystixPrimitives';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useMystixStore((s) => s.login);
  const switchDemoRole = useMystixStore((s) => s.switchDemoRole);

  const [email, setEmail] = useState('arjun.sharma@example.in');
  const [password, setPassword] = useState('MystixDemo#2026');
  const [resetMode, setResetMode] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetMode) {
      setFeedback({
        ok: true,
        msg: `Password reset instructions dispatched to ${email} (Demo Console Adapter).`,
      });
      return;
    }
    const res = login(email, password);
    setFeedback({ ok: res.ok, msg: res.message });
    if (res.ok) {
      navigate('/account');
    }
  };

  return (
    <div className="py-14 sm:py-20 max-w-md mx-auto px-4">
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#8656FF]/45 shadow-neon-violet space-y-6">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-xl bg-[#8656FF]/20 border border-[#8656FF]/50 flex items-center justify-center mx-auto text-[#33D9FF]">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#F7F8FC]">
            {resetMode ? 'Reset Your Password' : 'Sign In to MYSTIX'}
          </h1>
          <p className="text-xs text-[#A6AEC8]">
            Access your orders, valuation certificates, saved addresses, and support tickets.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          {!resetMode && (
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Password *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
          )}

          <NeonButton type="submit" variant="primary" className="w-full">
            {resetMode ? 'SEND PASSWORD RESET TOKEN' : 'SIGN IN SECURELY'}
          </NeonButton>
        </form>

        {feedback && (
          <div
            className={`rounded-xl p-3 text-xs font-mono border ${
              feedback.ok
                ? 'bg-[#42E8AB]/15 border-[#42E8AB]/40 text-[#42E8AB]'
                : 'bg-[#FF4DD8]/15 border-[#FF4DD8]/40 text-[#FF4DD8]'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="flex items-center justify-between text-xs font-mono text-[#33D9FF]">
          <button
            type="button"
            onClick={() => setResetMode((r) => !r)}
            className="hover:underline"
          >
            {resetMode ? '← Back to Password Sign In' : 'Forgot Password?'}
          </button>
          <Link to="/register" className="hover:underline">
            Create Account →
          </Link>
        </div>

        {/* Instant Demo Role Switcher */}
        <div className="pt-4 border-t border-[rgba(160,170,210,0.16)] space-y-2">
          <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
            Quick Demo Session Switcher:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                switchDemoRole('CUSTOMER');
                navigate('/account');
              }}
              className="py-2 px-3 rounded-lg bg-[#111525] border border-[rgba(160,170,210,0.22)] font-mono text-[11px] text-[#F7F8FC] hover:border-[#33D9FF]"
            >
              Demo Customer
            </button>
            <button
              type="button"
              onClick={() => {
                switchDemoRole('SUPERADMIN');
                navigate('/admin');
              }}
              className="py-2 px-3 rounded-lg bg-[#8656FF]/20 border border-[#8656FF]/50 font-mono text-[11px] text-[#33D9FF] hover:bg-[#8656FF]/35"
            >
              Demo Superadmin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const register = useMystixStore((s) => s.register);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    const res = register({ fullName, email, phone, password, whatsappConsent });
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('/account');
  };

  return (
    <div className="py-14 sm:py-20 max-w-md mx-auto px-4">
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#8656FF]/45 space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="font-display text-2xl font-bold text-[#F7F8FC]">
            Create Your MYSTIX Account
          </h1>
          <p className="text-xs text-[#A6AEC8]">
            Register for Drop 001 access, order tracking, and valuation certificate verification.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-3.5">
          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Siddharth Verma"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="siddharth@example.in"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              10-Digit Mobile (India) *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Password (Min 8 Characters) *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#A6AEC8] cursor-pointer">
            <input
              type="checkbox"
              checked={whatsappConsent}
              onChange={(e) => setWhatsappConsent(e.target.checked)}
              className="mt-0.5 accent-[#8656FF]"
            />
            <span>Opt in to transactional shipment updates via WhatsApp.</span>
          </label>

          {error && (
            <div className="rounded-xl bg-[#FF4DD8]/15 border border-[#FF4DD8]/40 p-3 text-xs font-mono text-[#FF4DD8]">
              {error}
            </div>
          )}

          <NeonButton type="submit" variant="primary" className="w-full">
            CREATE ACCOUNT
          </NeonButton>
        </form>

        <div className="text-center text-xs font-mono text-[#A6AEC8]">
          Already registered?{' '}
          <Link to="/login" className="text-[#33D9FF] underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};

export const AccountDashboardPage: React.FC<{
  section?: 'overview' | 'orders' | 'addresses' | 'profile' | 'reviews' | 'support';
}> = ({ section = 'overview' }) => {
  const navigate = useNavigate();
  const currentUser = useMystixStore((s) => s.currentUser);
  const logout = useMystixStore((s) => s.logout);
  const orders = useMystixStore((s) => s.orders);
  const addresses = useMystixStore((s) => s.addresses);
  const addAddress = useMystixStore((s) => s.addAddress);
  const removeAddress = useMystixStore((s) => s.removeAddress);
  const reviews = useMystixStore((s) => s.reviews);
  const supportTickets = useMystixStore((s) => s.supportTickets);
  const createSupportTicket = useMystixStore((s) => s.createSupportTicket);

  const [newLabel, setNewLabel] = useState('Work Address');
  const [newLine1, setNewLine1] = useState('');
  const [newCity, setNewCity] = useState('Bengaluru');
  const [newState, setNewState] = useState('Karnataka');
  const [newPin, setNewPin] = useState('560001');

  const [tktSubject, setTktSubject] = useState('');
  const [tktMessage, setTktMessage] = useState('');
  const [tktOrderNo, setTktOrderNo] = useState('MX-DEMO-2026-001');
  const [tktToast, setTktToast] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="py-16 max-w-xl mx-auto px-4">
        <EmptyState
          title="Sign In Required"
          description="Please sign in to access your MYSTIX account, orders, saved addresses, and support tickets."
          actionLabel="GO TO SIGN IN"
          actionTo="/login"
        />
      </div>
    );
  }

  // Strictly scope orders to current customer (or show demo orders for the demo user)
  const myOrders = orders.filter(
    (o) =>
      o.userId === currentUser.id ||
      o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  const navLinks = [
    { key: 'overview', label: 'Overview', to: '/account', icon: User },
    { key: 'orders', label: `Orders (${myOrders.length})`, to: '/account/orders', icon: Package },
    { key: 'addresses', label: 'Addresses', to: '/account/addresses', icon: MapPin },
    { key: 'profile', label: 'Profile', to: '/account/profile', icon: KeyRound },
    { key: 'reviews', label: 'Reviews', to: '/account/reviews', icon: Star },
    { key: 'support', label: 'Support Tickets', to: '/account/support', icon: LifeBuoy },
  ];

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLine1.trim()) return;
    addAddress({
      label: newLabel,
      fullName: currentUser.fullName,
      email: currentUser.email,
      phone: currentUser.phone,
      line1: newLine1,
      city: newCity,
      state: newState,
      pinCode: newPin,
      country: 'India',
      isDefaultShipping: false,
    });
    setNewLine1('');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createSupportTicket({
      customerName: currentUser.fullName,
      customerEmail: currentUser.email,
      orderNumber: tktOrderNo,
      category: 'Order & Delivery Inquiry',
      subject: tktSubject,
      message: tktMessage,
      isGrievanceEscalation: false,
    });
    setTktToast(res.message);
    setTktSubject('');
    setTktMessage('');
  };

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[rgba(160,170,210,0.16)]">
        <div>
          <span className="font-mono text-xs text-[#33D9FF] uppercase">
            AUTHENTICATED SESSION • ROLE: {currentUser.role}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F8FC]">
            Welcome, {currentUser.fullName}
          </h1>
        </div>
        <NeonButton
          variant="ghost"
          size="sm"
          onClick={() => {
            logout();
            navigate('/login');
          }}
          icon={<LogOut className="w-4 h-4" />}
        >
          SIGN OUT
        </NeonButton>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2">
        {navLinks.map((item) => {
          const IconComp = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/account'}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs transition-all ${
                  isActive
                    ? 'bg-[#8656FF] text-white shadow-neon-violet'
                    : 'bg-[#111525] text-[#A6AEC8] border border-[rgba(160,170,210,0.18)] hover:text-white'
                }`
              }
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Section Content */}
      {(section === 'overview' || section === 'orders') && (
        <div className="space-y-6">
          <h2 className="font-display text-xl font-bold text-[#F7F8FC]">
            Your MYSTIX Orders & Valuation Certificates
          </h2>

          {myOrders.length === 0 ? (
            <EmptyState
              title="No Orders Yet"
              description="Test our non-monetary checkout flow to generate a verified demo order."
              actionLabel="GO TO TEST CHECKOUT"
              actionTo="/checkout"
            />
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {myOrders.map((ord) => (
                <GlowingCard key={ord.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#33D9FF]">
                        {ord.orderNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#42E8AB]/15 border border-[#42E8AB]/40 font-mono text-[10px] text-[#42E8AB]">
                        {ord.status.replace(/_/g, ' ')}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#8656FF]/20 font-mono text-[10px] text-[#F7F8FC]">
                        Collector #{ord.collectorCardNumber}
                      </span>
                    </div>
                    <div className="font-display text-base font-bold text-[#F7F8FC]">
                      Tech Mystery Box ({ord.quantity}x) • Box {ord.assignedBoxCode}
                    </div>
                    <div className="text-xs font-mono text-[#A6AEC8]">
                      Total Paid (Simulated): ₹{ord.totalPayableInr.toLocaleString('en-IN')} •
                      Verified Merchandise Value:{' '}
                      <strong className="text-[#42E8AB]">
                        ₹{ord.verifiedBoxValueInr.toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link to={`/account/orders/${ord.id}`}>
                      <NeonButton variant="primary" size="sm">
                        ORDER DETAILS & CERTIFICATE →
                      </NeonButton>
                    </Link>
                  </div>
                </GlowingCard>
              ))}
            </div>
          )}
        </div>
      )}

      {section === 'addresses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F7F8FC]">Saved Addresses</h2>
            {addresses.map((addr) => (
              <GlowingCard key={addr.id} className="flex items-start justify-between gap-4">
                <div className="text-xs space-y-1">
                  <div className="font-mono text-xs text-[#33D9FF] font-bold">{addr.label}</div>
                  <div className="font-semibold text-[#F7F8FC]">{addr.fullName}</div>
                  <div className="text-[#A6AEC8]">{addr.line1}</div>
                  <div className="text-[#A6AEC8]">
                    {addr.city}, {addr.state} — {addr.pinCode} ({addr.country})
                  </div>
                  <div className="font-mono text-[11px] text-[#A6AEC8]">Phone: {addr.phone}</div>
                </div>
                <button
                  type="button"
                  onClick={() => removeAddress(addr.id)}
                  aria-label="Delete address"
                  className="p-2 text-[#FF4DD8] hover:bg-[#FF4DD8]/15 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </GlowingCard>
            ))}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="lg:col-span-5 mystix-panel rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">Add New Address</h3>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Label (Home / Office)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
            <input
              type="text"
              required
              value={newLine1}
              onChange={(e) => setNewLine1(e.target.value)}
              placeholder="Address Line 1 *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="City"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
              <input
                type="text"
                maxLength={6}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="PIN Code"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              />
            </div>
            <NeonButton type="submit" variant="primary" size="sm">
              SAVE ADDRESS
            </NeonButton>
          </form>
        </div>
      )}

      {section === 'profile' && (
        <div className="mystix-panel rounded-2xl p-6 max-w-xl space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F7F8FC]">Profile & Privacy</h2>
          <div className="space-y-2 text-xs font-mono">
            <div>Full Name: <span className="text-[#F7F8FC]">{currentUser.fullName}</span></div>
            <div>Email: <span className="text-[#33D9FF]">{currentUser.email}</span></div>
            <div>Phone: <span className="text-[#F7F8FC]">{currentUser.phone}</span></div>
            <div>Account Role: <span className="text-[#42E8AB]">{currentUser.role}</span></div>
          </div>
        </div>
      )}

      {section === 'reviews' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#F7F8FC]">
              Submitted Unboxing Reviews
            </h2>
            <Link to="/unboxings">
              <NeonButton variant="secondary" size="sm">
                SUBMIT NEW UNBOXING
              </NeonButton>
            </Link>
          </div>
          {reviews.map((r) => (
            <GlowingCard key={r.id} className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#33D9FF]">Order: {r.orderNumber}</span>
                <span className="text-[#42E8AB]">{r.status}</span>
              </div>
              <div className="font-display font-bold text-base text-[#F7F8FC]">{r.title}</div>
              <p className="text-xs text-[#A6AEC8]">{r.body}</p>
            </GlowingCard>
          ))}
        </div>
      )}

      {section === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F7F8FC]">Your Support Tickets</h2>
            {supportTickets.map((t) => (
              <GlowingCard key={t.id} className="space-y-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#33D9FF] font-bold">{t.ticketNumber}</span>
                  <span className="px-2 py-0.5 rounded bg-[#42E8AB]/15 text-[#42E8AB]">
                    {t.status}
                  </span>
                </div>
                <div className="font-display font-bold text-sm text-[#F7F8FC]">{t.subject}</div>
                <p className="text-xs text-[#A6AEC8]">{t.message}</p>
                {t.resolutionNotes && (
                  <div className="rounded-lg bg-[#080A12] p-2.5 text-xs font-mono text-[#42E8AB]">
                    Support Response: {t.resolutionNotes}
                  </div>
                )}
              </GlowingCard>
            ))}
          </div>

          <form
            onSubmit={handleCreateTicket}
            className="lg:col-span-5 mystix-panel rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">Create Support Ticket</h3>
            <input
              type="text"
              value={tktOrderNo}
              onChange={(e) => setTktOrderNo(e.target.value)}
              placeholder="Related Order Number"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
            />
            <input
              type="text"
              required
              value={tktSubject}
              onChange={(e) => setTktSubject(e.target.value)}
              placeholder="Ticket Subject *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
            <textarea
              rows={3}
              required
              value={tktMessage}
              onChange={(e) => setTktMessage(e.target.value)}
              placeholder="Describe your request or DOA claim..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
            <NeonButton type="submit" variant="primary" size="sm">
              SUBMIT TICKET
            </NeonButton>
            {tktToast && (
              <div className="text-xs font-mono text-[#42E8AB]">{tktToast}</div>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export const AccountOrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const orders = useMystixStore((s) => s.orders);
  const packedBoxes = useMystixStore((s) => s.packedBoxes);

  const order = orders.find((o) => o.id === id || o.orderNumber === id);

  if (!order) {
    return (
      <div className="py-16 max-w-xl mx-auto px-4">
        <EmptyState
          title="Order Not Found"
          description="Could not find the requested order record."
          actionLabel="BACK TO MY ORDERS"
          actionTo="/account/orders"
        />
      </div>
    );
  }

  const boxConfig =
    packedBoxes.find((b) => b.uniqueBoxCode === order.assignedBoxCode) || packedBoxes[0];

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-xs text-[#33D9FF]">
            ORDER REFERENCE: {order.orderNumber}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F8FC]">
            Order Details & Valuation Audit Certificate
          </h1>
        </div>
        <Link to="/account/orders" className="font-mono text-xs text-[#33D9FF] underline">
          ← All Orders
        </Link>
      </div>

      {/* Valuation Certificate Box */}
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#42E8AB]/50 shadow-neon-green space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(160,170,210,0.16)]">
          <div className="flex items-center gap-2 text-[#42E8AB] font-mono text-xs font-bold">
            <ShieldCheck className="w-5 h-5" />
            <span>OFFICIAL VALUATION AUDIT CERTIFICATE • {boxConfig.uniqueBoxCode}</span>
          </div>
          <span className="font-mono text-xs text-[#33D9FF]">
            Collector Card #{order.collectorCardNumber}
          </span>
        </div>

        <div className="space-y-2">
          {boxConfig.items.map((item) => (
            <div
              key={item.sku}
              className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3.5 flex items-center justify-between text-xs"
            >
              <div>
                <div className="font-display font-bold text-sm text-[#F7F8FC]">
                  {item.productName} ({item.quantity}x)
                </div>
                <div className="font-mono text-[11px] text-[#A6AEC8]">
                  SKU: {item.sku} • Condition: {item.condition} • Evidence ID: {item.valuationEvidenceId}
                </div>
              </div>
              <div className="font-mono text-sm font-bold text-[#42E8AB]">
                ₹{item.lineTotalValueInr.toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between pt-3 border-t border-[rgba(160,170,210,0.16)] text-sm">
          <span className="font-mono text-xs text-[#A6AEC8]">
            Audited by: {boxConfig.packerName}
          </span>
          <span className="font-display font-extrabold text-lg text-[#42E8AB]">
            Combined Verified Retail Value: ₹{order.verifiedBoxValueInr.toLocaleString('en-IN')} (&gt;= ₹1,999 Guaranteed)
          </span>
        </div>
      </div>

      {/* Shipment Timeline */}
      <div className="mystix-panel rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#F7F8FC]">
          Shipment & Scan History ({order.courierName} • AWB: {order.trackingNumber})
        </h2>
        <div className="space-y-3">
          {order.shipmentEvents.map((ev, i) => (
            <div
              key={i}
              className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div>
                <div className="font-semibold text-[#F7F8FC]">{ev.statusLabel}</div>
                <div className="text-[#A6AEC8]">{ev.details}</div>
              </div>
              <div className="font-mono text-[11px] text-[#33D9FF] shrink-0 text-right">
                <div>{ev.location}</div>
                <div>{ev.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ALL_TEN_STATUSES: OrderLifecycleStatus[] = [
  'ORDER_PLACED',
  'PAYMENT_VERIFIED',
  'PROCESSING',
  'PACKED',
  'SHIPPED',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'RETURN_REQUESTED',
  'REFUND_PROCESSING',
  'REFUNDED',
];

export const OrderTrackingPage: React.FC = () => {
  const findOrder = useMystixStore((s) => s.findOrderByTrackingChallenge);

  const [orderNumber, setOrderNumber] = useState('MX-DEMO-2026-001');
  const [challengeContact, setChallengeContact] = useState('arjun.sharma@example.in');
  const [trackedOrder, setTrackedOrder] = useState<MystixOrder | null>(() => {
    const initial = findOrder('MX-DEMO-2026-001', 'arjun.sharma@example.in');
    return initial.order || null;
  });
  const [error, setError] = useState<string | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const res = findOrder(orderNumber, challengeContact);
    if (!res.ok || !res.order) {
      setError(res.message);
      setTrackedOrder(null);
      return;
    }
    setError(null);
    setTrackedOrder(res.order);
  };

  const currentStageIdx = trackedOrder
    ? Math.max(0, ALL_TEN_STATUSES.indexOf(trackedOrder.status))
    : 0;

  return (
    <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="VERIFIED SHIPMENT TELEMETRY"
        title="TRACK YOUR MYSTIX ORDER"
        subtitle="Enter your MYSTIX Order Number and the email address or 10-digit mobile number used at checkout. Zero fake courier activity."
      />

      {/* Search & Challenge Form */}
      <form
        onSubmit={handleTrack}
        className="mystix-panel rounded-2xl p-6 border border-[#8656FF]/45 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Order Number *
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="MX-DEMO-2026-001"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Verified Email or Mobile Challenge *
            </label>
            <input
              type="text"
              required
              value={challengeContact}
              onChange={(e) => setChallengeContact(e.target.value)}
              placeholder="arjun.sharma@example.in or 9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
            />
          </div>

          <div className="md:col-span-2">
            <NeonButton type="submit" variant="primary" className="w-full">
              TRACK
            </NeonButton>
          </div>
        </div>

        {/* Demo Quick-Fill Helper */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-mono text-[#A6AEC8]">
          <span>Quick-Load Demo Records:</span>
          <button
            type="button"
            onClick={() => {
              setOrderNumber('MX-DEMO-2026-001');
              setChallengeContact('arjun.sharma@example.in');
              const r = findOrder('MX-DEMO-2026-001', 'arjun.sharma@example.in');
              setTrackedOrder(r.order || null);
              setError(null);
            }}
            className="px-2.5 py-1 rounded bg-[#111525] border border-[#33D9FF]/40 text-[#33D9FF]"
          >
            MX-DEMO-2026-001 (Delivered)
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderNumber('MX-DEMO-2026-002');
              setChallengeContact('9876543210');
              const r = findOrder('MX-DEMO-2026-002', '9876543210');
              setTrackedOrder(r.order || null);
              setError(null);
            }}
            className="px-2.5 py-1 rounded bg-[#111525] border border-[#8656FF]/40 text-[#F7F8FC]"
          >
            MX-DEMO-2026-002 (Shipped / In Transit)
          </button>
        </div>

        {error && (
          <div className="rounded-xl bg-[#FF4DD8]/15 border border-[#FF4DD8]/40 p-3 text-xs font-mono text-[#FF4DD8]">
            {error}
          </div>
        )}
      </form>

      {/* Tracking Result Panel */}
      {trackedOrder && (
        <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-6 border border-[#33D9FF]/40">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[rgba(160,170,210,0.16)]">
            <div>
              <div className="font-mono text-xs text-[#33D9FF]">
                ORDER: {trackedOrder.orderNumber} • BOX: {trackedOrder.assignedBoxCode}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F7F8FC]">
                Current Status: {trackedOrder.status.replace(/_/g, ' ')}
              </h2>
            </div>
            <div className="text-right font-mono text-xs text-[#A6AEC8]">
              <div>Courier: {trackedOrder.courierName}</div>
              <div className="text-[#42E8AB]">AWB: {trackedOrder.trackingNumber}</div>
              <div>Est. Delivery: {trackedOrder.estimatedDeliveryDate}</div>
            </div>
          </div>

          {/* 7 Primary Forward Milestones + Return/Refund States */}
          <div>
            <div className="font-mono text-xs uppercase text-[#A6AEC8] mb-3">
              Order Lifecycle Milestones
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
              {ALL_TEN_STATUSES.map((status, idx) => {
                const isReached = idx <= currentStageIdx && currentStageIdx <= 6 && idx <= 6;
                const isCurrent = trackedOrder.status === status;
                return (
                  <div
                    key={status}
                    className={`rounded-lg p-2.5 border text-center font-mono text-[10px] ${
                      isCurrent
                        ? 'bg-[#8656FF] border-[#33D9FF] text-white font-bold shadow-neon-violet'
                        : isReached
                        ? 'bg-[#42E8AB]/15 border-[#42E8AB]/40 text-[#42E8AB]'
                        : 'bg-[#080A12] border-[rgba(160,170,210,0.14)] text-[#A6AEC8]/60'
                    }`}
                  >
                    {status.replace(/_/g, ' ')}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chronological Scan Events */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase text-[#33D9FF]">
              Verified Courier & Warehouse Scan Events
            </h3>
            {trackedOrder.shipmentEvents.map((ev, index) => (
              <div
                key={index}
                className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#42E8AB] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#F7F8FC]">{ev.statusLabel}</div>
                    <div className="text-[#A6AEC8] mt-0.5">{ev.details}</div>
                  </div>
                </div>
                <div className="font-mono text-[11px] text-[#33D9FF] sm:text-right shrink-0">
                  <div>{ev.location}</div>
                  <div className="text-[#A6AEC8]">{ev.timestamp}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#42E8AB]">
              Verified Merchandise Value in Box: ₹{trackedOrder.verifiedBoxValueInr.toLocaleString('en-IN')}
            </span>
            <Link to="/contact" className="text-[#33D9FF] underline">
              Need Shipment Assistance? Contact Support →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
