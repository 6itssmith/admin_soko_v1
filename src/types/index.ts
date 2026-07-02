// ─── Rider / Passenger ──────────────────────────────────────────────────────
export interface Rider {
  id: string
  name: string
  email: string
  phone?: string
  emailVerified: boolean
  phoneVerified: boolean
  mpesaNumber?: string
  walletBalance: number
  loyaltyPoints: number
  totalTrips: number
  activePasses: number
  status: 'active' | 'suspended' | 'deleted'
  joinedAt: string
  lastSeenAt: string
  avatarUrl?: string
}

// ─── Pass ───────────────────────────────────────────────────────────────────
export interface Pass {
  id: string
  passCode: string
  riderId: string
  riderName: string
  routeId: string
  routeName: string
  plan: 'Daily' | 'Weekly' | 'Monthly'
  tripsLeft: number
  totalTrips: number
  price: number
  status: 'active' | 'expired' | 'refunded'
  issuedVia: 'mpesa' | 'stripe' | 'paypal' | 'comp'
  activatedAt: string
  expiresAt: string
}

// ─── Transaction ─────────────────────────────────────────────────────────────
export interface Transaction {
  id: string
  riderId: string
  riderName: string
  amount: number
  type: 'credit' | 'debit'
  gateway: 'mpesa' | 'stripe' | 'paypal' | 'internal'
  status: 'success' | 'failed' | 'pending' | 'refunded'
  reference?: string
  description: string
  createdAt: string
}

// ─── Route ───────────────────────────────────────────────────────────────────
export interface Route {
  id: string
  name: string
  from: string
  to: string
  duration: string
  distance: string
  price: number
  status: 'active' | 'inactive'
  totalTripsToday: number
  coordinates?: [number, number][]
}

// ─── Fleet ───────────────────────────────────────────────────────────────────
export interface Vehicle {
  id: string
  plate: string
  sacco?: string
  capacity: number
  status: 'active' | 'maintenance' | 'retired'
  routeIds: string[]
  primaryConductorId?: string
}

export interface Conductor {
  id: string
  name: string
  phone: string
  sacco?: string
  vehicleId?: string
  status: 'on_shift' | 'off_shift' | 'suspended'
  scansToday: number
  fareCollectedToday: number
  lastPingAt?: string
  lastLocation?: { lat: number; lng: number }
}

// ─── Staff ───────────────────────────────────────────────────────────────────
export type StaffRole = 'super_admin' | 'ops' | 'finance' | 'support' | 'analyst' | 'conductor_manager'

export interface StaffUser {
  id: string
  name: string
  email: string
  role: StaffRole
  twoFactorEnabled: boolean
  lastLoginAt?: string
  status: 'active' | 'invited' | 'suspended'
}

// ─── Support ─────────────────────────────────────────────────────────────────
export interface SupportTicket {
  id: string
  riderId: string
  riderName: string
  source: 'email' | 'in_app_chat' | 'conductor' | 'profile_support'
  subject: string
  status: 'new' | 'open' | 'waiting' | 'resolved' | 'closed'
  priority: 'low' | 'normal' | 'high' | 'urgent'
  assigneeId?: string
  assigneeName?: string
  messages: SupportMessage[]
  createdAt: string
  updatedAt: string
  slaDueAt?: string
}

export interface SupportMessage {
  id: string
  authorType: 'rider' | 'staff' | 'system'
  authorName?: string
  body: string
  internal?: boolean
  at: string
}

// ─── Audit ───────────────────────────────────────────────────────────────────
export interface AuditLog {
  id: string
  actorId: string
  actorName: string
  action: string
  targetType: 'rider' | 'pass' | 'transaction' | 'route' | 'vehicle' | 'staff'
  targetId: string
  targetLabel: string
  before?: unknown
  after?: unknown
  ip?: string
  at: string
}

// ─── Comms ───────────────────────────────────────────────────────────────────
export interface BroadcastCampaign {
  id: string
  name: string
  channels: ('push' | 'in_app' | 'email')[]
  template: string
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'cancelled'
  scheduledAt?: string
  sentAt?: string
  audienceSize: number
  metrics?: { sent: number; delivered: number; opened: number; clicked: number }
  createdAt: string
}

// ─── Activity feed ───────────────────────────────────────────────────────────
export interface ActivityEvent {
  id: string
  type: 'pass.activated' | 'txn.success' | 'txn.failed' | 'rider.signup' | 'support.opened' | 'pass.expired'
  label: string
  meta: string
  at: string
}
