// ─── API response wrapper ───────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export interface LoginPayload {
  email: string
  password: string
  remember?: boolean
  deviceInfo?: string
}

export interface RegisterPayload {
  name: string
  company?: string
  email: string
  password: string
  phone?: string
  role?: 'admin' | 'user' | 'manager'
  termsAccepted: boolean
  marketingOptIn?: boolean
}

// User (shared) — backend sends lowercase roles but we normalise to uppercase in guards
export type UserRole = 'owner' | 'admin' | 'manager' | 'agent' | 'OWNER' | 'ADMIN' | 'MANAGER' | 'AGENT'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  companyId?: string
  companyName?: string
  logoUrl?: string
  wabaId?: string
  phone?: string
  whatsappSetupDone?: boolean
  setupStep?: 1 | 2 | 3 | 4

  // subscription / account state
  status?: 'active' | 'suspended' | 'ACTIVE' | 'SUSPENDED'
  emailVerified?: boolean
  createdAt?: string
  plan?: string
  // Set at two points: plan selection (POST /billing/subscribe) and again on
  // payment verification / webhook — the authoritative "what's actually active"
  // pair, since `plan` alone can lag behind the real subscription state.
  billingPlan?: string
  billingCycle?: BillingCycle
  trialEndsAt?: string
  subscriptionType?: 'FREE' | 'PAID'
  subscriptionActive?: boolean
  paidUser?: boolean
  wabaTokenExpired?: boolean
  paymentFailed?: boolean
  qualityRating?: 'GREEN' | 'YELLOW' | 'RED'
  onboardingComplete?: boolean
  onboardingStep?: number
  provider?: 'email' | 'google'
  gender?: 'male' | 'female' | 'other'
  bio?: string
  city?: string
  department?: string
  jobTitle?: string
}

// ─── WhatsApp / WABA ─────────────────────────────────────────────────────────
export type QualityRating = 'GREEN' | 'YELLOW' | 'RED'
export type MessagingTier = 'TIER_1K' | 'TIER_10K' | 'TIER_100K' | 'TIER_UNLIMITED'

export interface WabaAccount {
  id: string
  name: string
  phoneNumber: string
  displayName: string
  qualityRating: QualityRating
  messagingTier: MessagingTier
  isVerified: boolean
}

// ─── Conversations & Messages ─────────────────────────────────────────────────
export type ConversationStatus = 'open' | 'pending' | 'resolved' | 'snoozed'
export type MessageType = 'text' | 'image' | 'video' | 'sticker' | 'audio' | 'document' | 'location' | 'template' | 'interactive' | 'note' | 'system'
export type MessageDirection = 'inbound' | 'outbound'
export type MessageStatus = 'SENDING' | 'QUEUED' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED'

export type ContactStatus = 'active' | 'inactive' | 'opted_out' | 'new'

export interface Contact {
  id: string
  name: string
  phone: string
  email?: string
  company?: string
  city?: string
  jobTitle?: string
  avatarUrl?: string
  tags: string[]
  customFields: Record<string, string>
  isOptedOut: boolean
  status: ContactStatus
  languagePreference?: string
  totalCampaigns: number
  totalMessages: number
  lastSeenAt?: string
  lastMessageAt?: string
  createdAt: string
}

export interface ContactFilters {
  search?: string
  tags?: string[]
  status?: ContactStatus
  dateFrom?: string
  dateTo?: string
  lastSeenFrom?: string
  lastSeenTo?: string
  minCampaigns?: number
  segmentId?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface ContactSegment {
  id: string
  name: string
  color: string
  filters: ContactFilters
  contactIds?: string[]
  contactCount: number
  isBuiltIn?: boolean
  createdAt: string
}

export interface ImportJob {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  totalRows: number
  processedRows: number
  importedCount: number
  skippedCount: number
  failedCount: number
  errorFileUrl?: string
  createdAt: string
  completedAt?: string
}

export interface ImportRowError {
  row: number
  reason: string
}

/** Synchronous result returned by POST /contacts/import when no background job is used. */
export interface ImportResult {
  jobId?: string
  totalRows?: number
  imported?: number
  updated?: number
  skipped?: number
  failed?: number
  errors?: ImportRowError[]
}

export interface CreateContactPayload {
  name: string
  phone: string
  email?: string
  company?: string
  city?: string
  tags?: string[]
  customFields?: Record<string, string>
}

export interface ImportPayload {
  fileUrl: string
  columnMapping: Record<string, string>
  duplicateHandling: 'skip' | 'update'
}

// ─── Team ─────────────────────────────────────────────────────────────────────
export type MemberStatus = 'active' | 'pending' | 'inactive'
export type OnlineStatus = 'online' | 'away' | 'offline'

export interface TeamMemberStats {
  conversationsThisMonth: number
  messagesThisMonth: number
  avgResponseTimeSeconds: number
  resolutionRate: number
  csatScore?: number
  csatCount?: number
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: UserRole
  status: MemberStatus
  avatarUrl?: string
  department?: string
  phone?: string
  onlineStatus: OnlineStatus
  lastActiveAt?: string
  invitedAt?: string
  invitedBy?: { id: string; name: string }
  joinedAt?: string
  permissions: string[]
  stats?: TeamMemberStats
  openConversations: number
}

export interface InvitePayload {
  emails: string[]
  role: UserRole
  department?: string
  message?: string
  expiresIn: '24h' | '3d' | '7d' | 'never'
}

export interface TeamFilters {
  role?: UserRole
  status?: MemberStatus
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface ActivityLog {
  id: string
  memberId: string
  memberName: string
  memberAvatar?: string
  action: string
  actionType: 'conversation' | 'campaign' | 'contact' | 'template' | 'team' | 'settings'
  targetId?: string
  targetName?: string
  targetType?: string
  ipAddress?: string
  location?: string
  createdAt: string
}

export interface UserActivityItem {
  _id?: string
  id?: string
  type: string
  description: string
  device?: 'mobile' | 'tablet' | 'desktop' | 'unknown' | string
  ipAddress?: string
  status?: 'success' | 'failed' | string
  createdAt: string
}

export interface UserActivityData {
  activities: UserActivityItem[]
  totalPages?: number
  page?: number
}

export interface RawNotificationDTO {
  _id?: string
  id?: string
  type?: string
  kind?: string
  title?: string
  body?: string
  message?: string
  read?: boolean
  isRead?: boolean
  link?: string
  actionUrl?: string
  createdAt: string
}

export interface AssignableMember {
  _id: string
  id?: string
  name: string
  email: string
  avatarUrl?: string
  role?: UserRole | string
  status?: 'online' | 'offline' | string
}

export interface PendingInvite {
  _id: string
  id?: string
  email: string
  role: UserRole | string
  createdAt: string
  expiresAt: string
}

export interface ActivityFilters {
  memberId?: string
  actionType?: string
  dateFrom?: string
  dateTo?: string
}

export interface Message {
  id: string
  _id?: string
  metaMessageId?: string
  conversationId: string
  direction: MessageDirection
  type: MessageType
  status: MessageStatus
  content: string
  mediaUrl?: string
  mediaName?: string
  mediaSize?: number
  mimeType?: string
  caption?: string
  agentId?: string
  agentName?: string
  templateName?: string
  templateData?: {
    name: string
    header?: string
    body: string
    footer?: string
    buttons?: Array<{ text: string }>
  }
  createdAt: string
}

export interface QuickReply {
  id: string
  shortcode?: string
  title: string
  content: string
  tags?: string[]
  usageCount?: number
}

export interface Conversation {
  id: string
  contact: Contact
  status: ConversationStatus
  assignedTo?: { id: string; name: string; avatarUrl?: string }
  labels: string[]
  lastMessage?: Message
  unreadCount: number
  isBot: boolean
  createdAt: string
  updatedAt: string
}

// ─── Templates ────────────────────────────────────────────────────────────────
export type TemplateStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAUSED' | 'DRAFT'
export type TemplateCategory = 'MARKETING' | 'UTILITY' | 'AUTHENTICATION'

export interface TemplateButton {
  type: 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER'
  text: string
  url?: string
  phone_number?: string
}

export interface Template {
  id: string
  name: string
  category: TemplateCategory
  language: string
  status: TemplateStatus
  header?: {
    type: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'
    text?: string
    /** Our own uploaded media — the only URL that is safe to send. */
    mediaUrl?: string
    /** Meta's hosted sample (scontent link) — display-only, never send it. */
    sampleUrl?: string
  }
  body: string
  footer?: string
  buttons?: TemplateButton[]
  variables: string[]
  sampleVariables?: Record<string, string>
  variableTypes?: Record<string, string>
  rejectionReason?: string
  namespace?: string
  usedInCampaigns: number
  avgDeliveryRate?: number
  createdAt: string
  updatedAt: string
}

export interface CreateTemplateHeader {
  format: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'
  text?: string
  /** Set for IMAGE/DOCUMENT headers — the URL returned by POST /upload/image or /upload/document. */
  mediaUrl?: string
}

export interface CreateTemplatePayload {
  id?: string
  name: string
  category: TemplateCategory
  language: string
  header?: CreateTemplateHeader
  body: string
  footer?: string
  buttons?: { buttons: TemplateButton[] }
  sampleVariables: Record<string, string>
  variableTypes?: Record<string, string>
}

// ─── Campaigns ────────────────────────────────────────────────────────────────
export type CampaignStatus = 'draft' | 'scheduled' | 'running' | 'completed' | 'failed' | 'paused' | 'cancelled'

export interface CampaignCsvStats {
  totalRows: number
  invalid: number
  duplicatesInFile: number
  optedOut: number
  newContacts: number
}

export interface Campaign {
  id: string
  name: string
  status: CampaignStatus
  templateId: string
  templateName: string
  audienceType: 'all' | 'tag' | 'csv' | 'selected'
  audienceTags?: string[]
  totalContacts: number
  csvStats?: CampaignCsvStats
  validContacts: number
  sent: number
  delivered: number
  read: number
  replied: number
  failed: number
  clicked?: number
  scheduledAt?: string
  startedAt?: string
  completedAt?: string
  sendSpeed: 'slow' | 'normal' | 'fast'
  isAbTest: boolean
  variableMapping: Record<string, string>
  createdBy: { id: string; name: string }
  createdAt: string
}

export interface CampaignRecipient {
  id: string
  contactId: string
  contactName: string
  phone: string
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed'
  sentAt?: string
  deliveredAt?: string
  readAt?: string
  failureReason?: string
}

export interface CreateCampaignPayload {
  name: string
  templateId: string
  audienceType: 'all' | 'tag' | 'csv' | 'selected'
  audienceTags?: string[]
  contactIds?: string[]
  csvFileUrl?: string
  /** { contactField: "CSV column header" } — note: the inverse of the wizard's UI mapping */
  csvColumnMapping?: Record<string, string>
  variableMapping: Record<string, string>
  scheduledAt?: string
  sendSpeed: 'slow' | 'normal' | 'fast'
  isAbTest: boolean
  abTestTemplateId?: string
  abTestSplit?: number
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export interface DashboardStats {
  totalSent: number
  totalDelivered: number
  totalRead: number
  totalFailed: number
  openConversations: number
  activeCampaigns: number
  deliveryRate: number
  readRate: number
}

export interface ChartDataPoint {
  date: string
  inbound: number
  outbound: number
  total: number
  delivered?: number
  read?: number
  failed?: number
}

export interface DashboardStatMetric {
  value: number
  trend: number
  label?: string
}

export interface DashboardStatsData {
  conversations: DashboardStatMetric
  messagesSent: DashboardStatMetric
  activeContacts: DashboardStatMetric
  campaigns: DashboardStatMetric
}

export interface DashboardHealthData {
  connected: boolean
  qualityRating: 'GREEN' | 'YELLOW' | 'RED'
  messagingTier: string
  tokenExpired: boolean
  phoneNumber: string
  displayName: string
  phoneNumberId: string
  messagesSentToday: number
  tierLimit: number
  usagePercent: number
}

export interface MessageUsageMonth {
  year: number
  month: number
  totalOutbound: number
  totalInbound: number
  campaignMessages: number
  inboxMessages: number
  marketingCount: number
  utilityCount: number
  authenticationCount: number
  serviceCount: number
  estimatedCostRupees: number
  estimatedCostFormatted: string
}

export interface MessageUsageRates {
  marketing: number
  utility: number
  authentication: number
}

export interface MessageUsageData {
  currentMonth: MessageUsageMonth
  metaRates: MessageUsageRates
}

export interface AllTimeUsageData {
  messages: {
    totalOutbound: number
    totalInbound: number
    byCategory: {
      marketing: number
      utility: number
      authentication: number
      service: number
      /** Category breakdown only covers messages sent since usage tracking was enabled — unlike totalOutbound/totalInbound, which cover full history. */
      note?: string
    }
    campaignMessages: number
    inboxMessages: number
    estimatedCostPaise: number
    estimatedCostRupees: number
    estimatedCostFormatted: string
  }
  contacts: {
    total: number
  }
  conversations: {
    total: number
  }
  campaigns: {
    total: number
    totalSent: number
    totalDelivered: number
    totalRead: number
    totalFailed: number
  }
  automation: {
    totalRules: number
    activeRules: number
    automatedConversations: number
  }
  metaRates: MessageUsageRates
}

export interface DashboardRecentItem {
  id: string
  type: string
  title: string
  subtitle: string
  timestamp: string
  link: string
  meta: {
    contactId?: string
    name?: string
    phone?: string
  }
}

export interface ChecklistStep {
  id: string
  title: string
  completed: boolean
  actionUrl?: string
}

export interface ChecklistData {
  steps: ChecklistStep[]
  progressPercent: number
  completedCount: number
  totalSteps: number
}

export interface UploadResponse {
  url: string
  key: string
}

// ─── Settings ─────────────────────────────────────────────────────────────────
export interface AccountSettings {
  companyName: string
  companyLogoUrl?: string
  industry?: string
  description?: string
  website?: string
  email: string
  phone?: string
  address?: string
  city?: string
  state?: string
  country: string
  postalCode?: string
  timezone: string
  dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD'
  language: string
  currency: 'INR' | 'USD' | 'EUR'
}

export interface NotificationPreferences {
  channels: { email: boolean; inApp: boolean; whatsapp: boolean; whatsappNumber?: string }
  events: Record<string, { email: boolean; inApp: boolean; whatsapp: boolean }>
  quietHours: { enabled: boolean; from: string; to: string; days: number[] }
  digest: { enabled: boolean; frequency: 'daily' | 'weekly' | 'never' }
}

export type BillingCycle = 'monthly' | 'quarterly' | 'yearly'

export interface PlanPricingTier {
  price: number
  billedAs: string
  savings?: string
}

export interface BillingPlan {
  id: string
  name: string
  desc: string
  badge: string | null
  highlight: boolean
  cta: string
  ctaHref: string
  currency: string
  custom?: boolean
  pricing: Record<BillingCycle, PlanPricingTier>
  razorpayPlanIds?: Partial<Record<BillingCycle, string>>
  features: string[]
  notIncluded: string[]
}

export interface Subscription {
  planId: string
  planName: string
  status: 'active' | 'trial' | 'cancelled' | 'past_due'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  cancelledAt?: string
  trialEndsAt?: string
  // Matches one of a BillingPlan's `razorpayPlanIds[cycle]` values — the
  // authoritative way to tell which plan AND which billing cycle is active.
  razorpayPlanId?: string
  usage: { messages: number; contacts: number; storage: number; teamMembers: number; campaigns: number }
}

export interface Payment {
  _id: string
  plan: string
  billingCycle: string
  amount: number // paise
  status: 'success' | 'failed' | 'pending'
  invoiceUrl?: string
  createdAt: string
}

export interface PaymentMethod {
  paymentMethod: 'upi' | 'card' | string
  bankAccount: string | null
  subscriptionId: string
  customerId: string
  plan: string
  billingCycle: BillingCycle
  status: 'ACTIVE' | 'TRIALING' | 'CANCELLED' | 'PAST_DUE' | string
}

export interface Invoice {
  id: string
  number: string
  amount: number
  currency: string
  status: 'paid' | 'failed' | 'pending'
  paidAt?: string
  createdAt: string
  downloadUrl?: string
}

export interface APIKey {
  id: string
  name: string
  keyPreview: string
  permissions: string[]
  expiresAt?: string
  lastUsedAt?: string
  createdAt: string
  isActive: boolean
  requestsToday: number
  key?: string
}

export interface IntegrationPlatform {
  id: string
  name: string
  description: string
  category: string
  logoUrl?: string
  logoText?: string
  isActive: boolean
  isComingSoon?: boolean
  connectUrl?: string
  createdAt?: string
}

export interface Webhook {
  id: string
  url: string
  description?: string
  events: string[]
  isEnabled: boolean
  createdAt: string
  stats: { totalDeliveries: number; successRate: number; lastDeliveredAt?: string }
  recentDeliveries: Array<{ id: string; event: string; statusCode: number; responseTime: number; createdAt: string }>
}

export interface WebhookTestResult {
  success?: boolean
  statusCode?: number
  responseTime?: number
  error?: string
}

export interface ActiveSession {
  id: string
  device: string
  browser: string
  os: string
  location?: string
  ipAddress: string
  isCurrent: boolean
  lastActiveAt: string
  createdAt: string
}

export interface UpdateProfilePayload {
  firstName?: string; lastName?: string; displayName?: string
  bio?: string; phone?: string; department?: string
  jobTitle?: string; city?: string; timezone?: string; language?: string
}

export interface ChangePasswordPayload { currentPassword: string; newPassword: string }

// ─── Notifications ────────────────────────────────────────────────────────────
export type NotificationKind = 'message' | 'campaign' | 'template' | 'system' | 'billing' | 'team' | 'broadcast'

export interface AppNotification {
  id: string
  kind: NotificationKind
  title: string
  body: string
  isRead: boolean
  actionUrl?: string
  createdAt: string
}

// ─── Help & Support ───────────────────────────────────────────────────────────
// Shapes below match the raw Mongo documents returned by /help/docs and
// /help/faq — no derived fields (excerpt, readTime, color, ToC) come from the
// API; those are computed client-side, see src/lib/utils.ts and src/lib/markdown.ts.
export interface HelpArticle {
  _id: string
  title: string
  slug: string
  category: string
  order: number
  tags: string[]
  content: string
  createdAt: string
  updatedAt: string
}

export interface HelpCategory {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  color: string
  bgColor: string
  articleCount: number
}

export interface FAQ {
  _id: string
  category: string
  order: number
  question: string
  answer: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface VideoTutorial {
  id: string
  title: string
  videoUrl: string
  order: number
}

export interface SystemStatus {
  overall: 'operational' | 'degraded' | 'outage'
  services: Array<{
    name: string
    status: 'operational' | 'degraded' | 'outage'
    uptime?: number
    history?: Array<'operational' | 'degraded' | 'outage'>
  }>
  incidents: Array<{
    id: string
    title: string
    status: 'resolved' | 'monitoring' | 'identified'
    createdAt: string
    resolvedAt?: string
  }>
  lastUpdated: string
}

export interface TicketPayload {
  subject: string
  category: string
  priority: 'low' | 'medium' | 'high'
  description: string
  /** URLs returned by POST /upload/image or /upload/document — not raw files. */
  attachments?: string[]
}

export interface SupportTicket {
  id: string
  ticketNumber: string
  subject: string
  category: string
  priority: 'low' | 'medium' | 'high'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  description: string
  attachments: string[]
  createdAt: string
  updatedAt?: string
}

export interface SearchResult {
  id: string
  type: 'article' | 'faq' | 'video'
  title: string
  excerpt: string
  category: string
  url: string
  relevanceScore: number
  meta: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Raw API DTOs — loosely-typed shapes as returned by the backend, before the
// various `normalize*` helpers in the hooks massage them into the strict
// frontend types above. Field names/casing intentionally mirror what the
// backend sends (which sometimes differs from our normalized types, e.g.
// `_id` vs `id`).
// ---------------------------------------------------------------------------

export interface ApiErrorResponse {
  message?: string
  code?: string
  error?: { message?: string; code?: string }
}

export interface RawContactDTO {
  _id?: string
  id?: string
  status?: string
  customFields?: Record<string, unknown>
  tags?: string[]
  [key: string]: unknown
}

export interface RawConversationDTO {
  _id?: string
  id?: string
  contact?: RawContactDTO
  contactId?: string
  contactName?: string
  contactPhone?: string
  status?: string
  assignedAgent?: { _id?: string; id?: string; name?: string; avatarUrl?: string }
  labels?: string[]
  lastMessage?: unknown
  unreadCount?: number
  botActive?: boolean
  isBot?: boolean
  createdAt?: string
  updatedAt?: string
  [key: string]: unknown
}

export interface RawContactSegmentDTO {
  id?: string
  _id?: string
  name?: string
  color?: string
  filters?: Record<string, unknown>
  contactIds?: string[]
  count?: number
  contactCount?: number
  type?: string
  isBuiltIn?: boolean
  createdAt?: string
}

export interface RawWebhookDTO {
  _id?: string
  id?: string
  url?: string
  description?: string
  events?: string[]
  isEnabled?: boolean
  enabled?: boolean
  createdAt?: string
  stats?: { totalDeliveries: number; successRate: number; lastDeliveredAt?: string }
  recentDeliveries?: Array<{ id: string; event: string; statusCode: number; responseTime: number; createdAt: string }>
}

export interface RawIntegrationPlatformDTO {
  _id?: string
  id?: string
  name?: string
  description?: string
  category?: string
  logoUrl?: string
  logo?: string
  logoText?: string
  isActive?: boolean
  isComingSoon?: boolean
  isSoon?: boolean
  connectUrl?: string
  url?: string
  createdAt?: string
}

export interface RawVideoTutorialDTO {
  _id?: string
  id?: string
  title?: string
  url?: string
  videoUrl?: string
  order?: number
}

export interface RawTicketDTO {
  _id?: string
  id?: string
  status?: string
  ticketNumber?: string
  number?: string
  subject?: string
  category?: string
  priority?: string
  description?: string
  attachments?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface RawSystemStatusServiceDTO {
  name?: string
  status?: string
  uptime?: number
  history?: string[]
}

export interface RawSystemStatusIncidentDTO {
  id?: string
  _id?: string
  title?: string
  subject?: string
  status?: string
  createdAt?: string
  resolvedAt?: string
  updatedAt?: string
}

export interface RawSystemStatusTicketDTO {
  _id?: string
  id?: string
  subject?: string
  status?: string
  createdAt?: string
  updatedAt?: string
}

export interface RawFAQResultDTO {
  _id?: string
  id?: string
  question?: string
  answer?: string
  category?: string
  score?: number
}

export interface RawDocResultDTO {
  _id?: string
  id?: string
  title?: string
  content?: string
  category?: string
  slug?: string
  score?: number
}

export interface RawCampaignDTO {
  id?: string
  _id?: string
  status?: string
  [key: string]: unknown
}

export interface RawCampaignRecipientDTO {
  id?: string
  _id?: string
  phone?: string
  phoneNumber?: string
  waId?: string
  contactName?: string
  name?: string
  recipientName?: string
  recipient_name?: string
  contact?: { name?: string; displayName?: string; phone?: string }
  status?: string
  [key: string]: unknown
}

// ── Auth ──────────────────────────────────────────────────────────────────

export interface RawAuthUserDTO {
  id?: string
  _id?: string
  role?: string
  plan?: string
  emailVerified?: boolean
  provider?: string
  whatsappSetupDone?: boolean
  [key: string]: unknown
}

export interface RawAuthResponseDTO {
  accessToken?: string
  token?: string
  refreshToken?: string
  user?: RawAuthUserDTO
  [key: string]: unknown
}

export interface RegisterFormPayload {
  name?: string
  firstName?: string
  lastName?: string
  company?: string
  companyName?: string
  email: string
  password: string
  phone?: string
  terms?: boolean
  termsAccepted?: boolean
  updates?: boolean
  marketingOptIn?: boolean
}

// ── Team ──────────────────────────────────────────────────────────────────

export interface RawTeamMemberDTO {
  id?: string
  _id?: string
  role?: string
  status?: string
  onlineStatus?: string
  permissions?: string[]
  openConversations?: number
  [key: string]: unknown
}

export interface InviteVerifyData {
  name?: string
  email?: string
  invitedByName?: string
  tenantName?: string
  role?: UserRole | string
}

export interface ApiErrorResponseWithCode extends ApiErrorResponse {
  code?: string
}

// ── Automation ────────────────────────────────────────────────────────────

export interface RawAutomationRuleDTO {
  id?: string
  _id?: string
  trigger?: { type?: string; [key: string]: unknown }
  stats?: { totalTriggered: number; lastTriggeredAt?: string }
  totalTriggered?: number
  lastTriggeredAt?: string
  [key: string]: unknown
}

export interface RawFlowDTO {
  id?: string
  _id?: string
  stats?: { totalTriggered: number; completionRate: number; avgSteps: number }
  totalTriggered?: number
  completionRate?: number
  [key: string]: unknown
}

// ── Templates ─────────────────────────────────────────────────────────────

export interface RawTemplateDTO {
  id?: string
  _id?: string | { $oid: string }
  header?: { type?: string; format?: string; text?: string; mediaUrl?: string; example?: { header_handle?: string[] } }
  buttons?: TemplateButton[] | { buttons?: TemplateButton[] }
  [key: string]: unknown
}

export interface RawSampleTemplateDTO {
  id?: string
  _id?: string
  title?: string
  name?: string
  description?: string
  category?: TemplateCategory
  language?: string
  body?: string
  header?: CreateTemplatePayload['header']
  footer?: string
  buttons?: TemplateButton[]
  sampleVariables?: Record<string, string>
  variableTypes?: Record<string, string>
  payload?: Partial<CreateTemplatePayload> & { name?: string; category?: TemplateCategory }
  [key: string]: unknown
}

// ── Billing ───────────────────────────────────────────────────────────────

export interface RawBillingPlanDTO {
  id?: string
  _id?: string
  features?: string[]
  notIncluded?: string[]
  [key: string]: unknown
}

// ── WhatsApp connect (Embedded Signup) ───────────────────────────────────

export interface RawWabaConnectDTO {
  wabaId?: string
  wabaName?: string
  phoneNumberId?: string
  phoneNumber?: string
  displayName?: string
  qualityRating?: string
  messagingTier?: string
  isVerified?: boolean
  currency?: string
  timezone?: string
  connectedAt?: string
  [key: string]: unknown
}
