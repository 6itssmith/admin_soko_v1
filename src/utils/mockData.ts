import type { Rider, Pass, Transaction, Route, Vehicle, Conductor, StaffUser, SupportTicket, AuditLog, BroadcastCampaign, ActivityEvent } from '../types'

// ─── Helpers ─────────────────────────────────────────────────────────────────
const rnd = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
const isoAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()

const NAMES = ['Jane Wanjiku','Smith Mwangi','Alice Njeri','Brian Otieno','Carol Kamau','David Mutua','Eve Achieng','Frank Kipchoge','Grace Wanjiku','Hassan Abdi','Irene Mwende','James Kariuki','Kate Ndungu','Liam Mwangi','Mary Ochieng']
const ROUTES_LIST = ['CBD – JKIA','Westlands – CBD','Nairobi – Limuru','Nairobi – Kiambu','Nairobi – Juja','Nairobi – Rongai','Nairobi – Kitengela','Nairobi – Thika']

// ─── Riders ──────────────────────────────────────────────────────────────────
export const MOCK_RIDERS: Rider[] = Array.from({ length: 60 }, (_, i) => ({
  id: `rider-${i + 1}`,
  name: NAMES[i % NAMES.length] + (i >= NAMES.length ? ` ${Math.ceil(i / NAMES.length)}` : ''),
  email: `user${i + 1}@example.com`,
  phone: `07${rnd(10, 99)}${rnd(100000, 999999)}`,
  emailVerified: Math.random() > 0.15,
  phoneVerified: Math.random() > 0.1,
  mpesaNumber: `07${rnd(10, 99)}${rnd(100000, 999999)}`,
  walletBalance: rnd(0, 5000),
  loyaltyPoints: rnd(0, 500),
  totalTrips: rnd(0, 200),
  activePasses: rnd(0, 2),
  status: pick(['active', 'active', 'active', 'suspended', 'active'] as Rider['status'][]),
  joinedAt: isoAgo(rnd(24, 8760)),
  lastSeenAt: isoAgo(rnd(0, 72)),
}))

// ─── Passes ──────────────────────────────────────────────────────────────────
export const MOCK_PASSES: Pass[] = Array.from({ length: 40 }, (_, i) => {
  const plan = pick(['Daily', 'Weekly', 'Monthly'] as Pass['plan'][])
  const totalTrips = plan === 'Daily' ? 2 : plan === 'Weekly' ? 14 : 60
  const tripsLeft = rnd(0, totalTrips)
  return {
    id: `pass-${i + 1}`,
    passCode: `SOKO-${Date.now() + i}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    riderId: `rider-${rnd(1, 60)}`,
    riderName: NAMES[i % NAMES.length],
    routeId: `${rnd(1, 8)}`,
    routeName: ROUTES_LIST[i % ROUTES_LIST.length],
    plan,
    tripsLeft,
    totalTrips,
    price: plan === 'Daily' ? 200 : plan === 'Weekly' ? 1200 : 4500,
    status: tripsLeft === 0 ? 'expired' : pick(['active', 'active', 'active', 'expired', 'refunded'] as Pass['status'][]),
    issuedVia: pick(['mpesa', 'mpesa', 'stripe', 'paypal', 'comp'] as Pass['issuedVia'][]),
    activatedAt: isoAgo(rnd(1, 720)),
    expiresAt: new Date(Date.now() + rnd(-24, 720) * 3_600_000).toISOString(),
  }
})

// ─── Transactions ────────────────────────────────────────────────────────────
export const MOCK_TRANSACTIONS: Transaction[] = Array.from({ length: 80 }, (_, i) => ({
  id: `txn-${i + 1}`,
  riderId: `rider-${rnd(1, 60)}`,
  riderName: NAMES[i % NAMES.length],
  amount: pick([50, 100, 200, 350, 500, 1000, 1200, 2500]),
  type: pick(['credit', 'credit', 'debit'] as Transaction['type'][]),
  gateway: pick(['mpesa', 'mpesa', 'mpesa', 'stripe', 'paypal'] as Transaction['gateway'][]),
  status: pick(['success', 'success', 'success', 'failed', 'pending'] as Transaction['status'][]),
  reference: `REF${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
  description: pick(['M-Pesa Top Up', 'Weekly Pass – CBD–JKIA', 'Daily Pass – Rongai', 'Monthly Pass', 'Wallet Refund']),
  createdAt: isoAgo(rnd(0, 168)),
}))

// ─── Routes ──────────────────────────────────────────────────────────────────
export const MOCK_ROUTES: Route[] = [
  { id: '1', name: 'CBD – JKIA', from: 'Nairobi CBD', to: 'JKIA Airport', duration: '35 min', distance: '18 km', price: 250, status: 'active', totalTripsToday: 312 },
  { id: '2', name: 'Westlands – CBD', from: 'Westlands', to: 'Nairobi CBD', duration: '15 min', distance: '5 km', price: 50, status: 'active', totalTripsToday: 890 },
  { id: '3', name: 'Nairobi – Limuru', from: 'Nairobi CBD', to: 'Limuru', duration: '55 min', distance: '33 km', price: 180, status: 'active', totalTripsToday: 156 },
  { id: '4', name: 'Nairobi – Kiambu', from: 'Nairobi CBD', to: 'Kiambu', duration: '30 min', distance: '16 km', price: 100, status: 'active', totalTripsToday: 421 },
  { id: '5', name: 'Nairobi – Juja', from: 'Nairobi CBD', to: 'Juja', duration: '45 min', distance: '36 km', price: 150, status: 'active', totalTripsToday: 203 },
  { id: '6', name: 'Nairobi – Rongai', from: 'Nairobi CBD', to: 'Rongai', duration: '40 min', distance: '22 km', price: 120, status: 'inactive', totalTripsToday: 88 },
  { id: '7', name: 'Nairobi – Kitengela', from: 'Nairobi CBD', to: 'Kitengela', duration: '50 min', distance: '30 km', price: 170, status: 'active', totalTripsToday: 267 },
  { id: '8', name: 'Nairobi – Thika', from: 'Nairobi CBD', to: 'Thika', duration: '1 hr', distance: '45 km', price: 200, status: 'active', totalTripsToday: 334 },
]

// ─── Fleet ───────────────────────────────────────────────────────────────────
export const MOCK_VEHICLES: Vehicle[] = Array.from({ length: 12 }, (_, i) => ({
  id: `v-${i + 1}`,
  plate: `K${String.fromCharCode(65 + i % 26)}${String.fromCharCode(65 + (i + 2) % 26)} ${rnd(100, 999)}${String.fromCharCode(65 + i % 5)}`,
  sacco: pick(['Nairobi Express SACCO', 'CBD Commuters', 'Metro Shuttle', 'Rongai Riders']),
  capacity: pick([33, 45, 51, 60]),
  status: pick(['active', 'active', 'active', 'maintenance', 'retired'] as Vehicle['status'][]),
  routeIds: [`${rnd(1, 8)}`],
  primaryConductorId: `c-${i + 1}`,
}))

export const MOCK_CONDUCTORS: Conductor[] = Array.from({ length: 12 }, (_, i) => ({
  id: `c-${i + 1}`,
  name: NAMES[(i + 3) % NAMES.length],
  phone: `07${rnd(10, 99)}${rnd(100000, 999999)}`,
  sacco: pick(['Nairobi Express SACCO', 'CBD Commuters', 'Metro Shuttle']),
  vehicleId: `v-${i + 1}`,
  status: pick(['on_shift', 'on_shift', 'off_shift', 'suspended'] as Conductor['status'][]),
  scansToday: rnd(20, 180),
  fareCollectedToday: rnd(2000, 40000),
  lastPingAt: isoAgo(rnd(0, 1)),
  lastLocation: { lat: -1.2921 + (Math.random() - 0.5) * 0.3, lng: 36.8219 + (Math.random() - 0.5) * 0.3 },
}))

// ─── Staff ───────────────────────────────────────────────────────────────────
export const MOCK_STAFF: StaffUser[] = [
  { id: 's-1', name: 'Admin Smith', email: 'smith@sokotransit.com', role: 'super_admin', twoFactorEnabled: true, lastLoginAt: isoAgo(1), status: 'active' },
  { id: 's-2', name: 'Alice Ops', email: 'alice@sokotransit.com', role: 'ops', twoFactorEnabled: true, lastLoginAt: isoAgo(3), status: 'active' },
  { id: 's-3', name: 'Brian Finance', email: 'brian@sokotransit.com', role: 'finance', twoFactorEnabled: true, lastLoginAt: isoAgo(5), status: 'active' },
  { id: 's-4', name: 'Carol Support', email: 'carol@sokotransit.com', role: 'support', twoFactorEnabled: false, lastLoginAt: isoAgo(0), status: 'active' },
  { id: 's-5', name: 'David Analyst', email: 'david@sokotransit.com', role: 'analyst', twoFactorEnabled: false, lastLoginAt: isoAgo(24), status: 'active' },
  { id: 's-6', name: 'Eve Fleet', email: 'eve@sokotransit.com', role: 'conductor_manager', twoFactorEnabled: false, lastLoginAt: isoAgo(48), status: 'invited' },
]

// ─── Support Tickets ─────────────────────────────────────────────────────────
export const MOCK_TICKETS: SupportTicket[] = Array.from({ length: 20 }, (_, i) => ({
  id: `tkt-${i + 1}`,
  riderId: `rider-${rnd(1, 60)}`,
  riderName: NAMES[i % NAMES.length],
  source: pick(['email', 'in_app_chat', 'conductor', 'profile_support'] as SupportTicket['source'][]),
  subject: pick(['M-Pesa payment not credited','Pass not working at scanner','Wrong route assigned','Refund request','App not loading','OTP not received','Conductor refused my QR']),
  status: pick(['new', 'open', 'open', 'waiting', 'resolved', 'closed'] as SupportTicket['status'][]),
  priority: pick(['low', 'normal', 'normal', 'high', 'urgent'] as SupportTicket['priority'][]),
  assigneeName: Math.random() > 0.4 ? 'Carol Support' : undefined,
  messages: [
    { id: `msg-${i}-1`, authorType: 'rider', authorName: NAMES[i % NAMES.length], body: 'I paid via M-Pesa but my wallet is not updated.', at: isoAgo(rnd(2, 48)) },
    { id: `msg-${i}-2`, authorType: 'staff', authorName: 'Carol Support', body: 'Hi! We are looking into this. Can you share your M-Pesa confirmation code?', at: isoAgo(rnd(0, 2)) },
  ],
  createdAt: isoAgo(rnd(1, 72)),
  updatedAt: isoAgo(rnd(0, 12)),
  slaDueAt: new Date(Date.now() + rnd(-2, 24) * 3_600_000).toISOString(),
}))

// ─── Audit Log ───────────────────────────────────────────────────────────────
export const MOCK_AUDIT: AuditLog[] = Array.from({ length: 30 }, (_, i) => ({
  id: `audit-${i + 1}`,
  actorId: `s-${rnd(1, 4)}`,
  actorName: pick(['Admin Smith', 'Alice Ops', 'Brian Finance', 'Carol Support']),
  action: pick(['payment.refund', 'rider.suspend', 'pass.refund', 'route.update', 'staff.invite', 'rider.ban', 'wallet.credit']),
  targetType: pick(['rider', 'pass', 'transaction', 'route', 'staff'] as AuditLog['targetType'][]),
  targetId: `entity-${rnd(1, 100)}`,
  targetLabel: pick(['Jane Wanjiku', 'SOKO-1782…-KAYMMA', 'REF9A2B3C', 'CBD–JKIA', 'Carol Support']),
  ip: `197.${rnd(100, 200)}.${rnd(0, 255)}.${rnd(1, 254)}`,
  at: isoAgo(rnd(0, 168)),
}))

// ─── Campaigns ───────────────────────────────────────────────────────────────
export const MOCK_CAMPAIGNS: BroadcastCampaign[] = [
  { id: 'c-1', name: 'Route 23 Delay Alert', channels: ['push', 'in_app'], template: 'Route 23 (Rongai) is running 20 min late due to traffic on Langata Road.', status: 'sent', sentAt: isoAgo(3), audienceSize: 4312, metrics: { sent: 4312, delivered: 4198, opened: 3100, clicked: 820 }, createdAt: isoAgo(4) },
  { id: 'c-2', name: 'Weekly Pass Promo', channels: ['push', 'email'], template: 'Get 10% off your next Weekly Pass this weekend!', status: 'scheduled', scheduledAt: new Date(Date.now() + 3_600_000 * 6).toISOString(), audienceSize: 12430, createdAt: isoAgo(1) },
  { id: 'c-3', name: 'New Route Launch', channels: ['push', 'in_app', 'email'], template: 'Nairobi–Ngong route is now live! Try it today.', status: 'draft', audienceSize: 0, createdAt: isoAgo(0.5) },
]

// ─── Activity feed ───────────────────────────────────────────────────────────
export const MOCK_ACTIVITY: ActivityEvent[] = Array.from({ length: 20 }, (_, i) => ({
  id: `ev-${i}`,
  type: pick(['pass.activated', 'txn.success', 'txn.failed', 'rider.signup', 'support.opened'] as ActivityEvent['type'][]),
  label: pick(['pass.activated', 'txn.success', 'txn.failed', 'rider.signup', 'support.opened']),
  meta: pick(['Weekly pass · Route CBD–JKIA · rider #8421', 'KES 1,200 via M-Pesa · rider #3312', 'KES 500 M-Pesa timeout · rider #7720', 'New account · +254 712 ***', 'Payment dispute · rider #5541']),
  at: isoAgo(i * 0.05),
}))

// ─── Revenue chart data ───────────────────────────────────────────────────────
export const REVENUE_30D = Array.from({ length: 30 }, (_, i) => ({
  day: new Date(Date.now() - (29 - i) * 86_400_000).toLocaleDateString('en-KE', { month: 'short', day: 'numeric' }),
  mpesa: rnd(40000, 120000),
  stripe: rnd(5000, 25000),
  paypal: rnd(1000, 8000),
}))

export const TRIPS_BY_ROUTE = MOCK_ROUTES.map(r => ({ route: r.name, trips: r.totalTripsToday }))
  .sort((a, b) => b.trips - a.trips).slice(0, 8)

export const PASS_MIX = [
  { name: 'Weekly', value: 58, color: '#22C55E' },
  { name: 'Monthly', value: 27, color: '#D4AF37' },
  { name: 'Daily', value: 15, color: '#3B82F6' },
]
