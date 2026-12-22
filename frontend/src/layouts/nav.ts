import {
  ArrowLeftRight, Bell, CalendarDays, ChartColumn, CircleHelp, ClipboardCheck, ClipboardList,
  Clock, CreditCard, Crown, DoorOpen, FileText, Gift, House, KeyRound, LayoutDashboard,
  ListChecks, Megaphone, MessageSquareQuote, ScrollText, Settings, ShieldCheck, SquareCheck,
  Star, Tag, Ticket, TriangleAlert, Undo2, User, UserCheck, Users, Wallet,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type NavItem = { label: string; to: string; icon: LucideIcon; end?: boolean }
export type NavGroup = { label?: string; items: NavItem[] }

export const publicNav: { label: string; to: string }[] = [
  { label: "Classes", to: "/classes" },
  { label: "Instructors", to: "/instructors" },
  { label: "Rental", to: "/rental" },
  { label: "Getting started", to: "/getting-started" },
  { label: "Track booking", to: "/track" },
]

export const accountNav: NavGroup[] = [
  { label: "Overview", items: [{ label: "Dashboard", to: "/account", icon: LayoutDashboard, end: true }] },
  {
    label: "My Activities",
    items: [
      { label: "My Classes", to: "/account/classes", icon: Ticket },
      { label: "Booking History", to: "/account/bookings", icon: ListChecks },
      { label: "My Rentals", to: "/account/rentals", icon: KeyRound },
      { label: "Attendance History", to: "/account/attendance", icon: UserCheck },
    ],
  },
  {
    label: "My Wallet",
    items: [
      { label: "Credit Balance", to: "/account/wallet", icon: Wallet, end: true },
      { label: "Top Up Credits", to: "/account/wallet/top-up", icon: CreditCard },
      { label: "Credit Transactions", to: "/account/wallet/transactions", icon: ScrollText },
    ],
  },
  {
    label: "Membership",
    items: [
      { label: "My Membership", to: "/account/membership", icon: Crown, end: true },
      { label: "Purchase Membership", to: "/account/membership/purchase", icon: Tag },
      { label: "Gift Membership", to: "/account/membership/gift", icon: Gift },
    ],
  },
  {
    label: "Rewards",
    items: [
      { label: "Referrals", to: "/account/referrals", icon: Users },
      { label: "Reward Points", to: "/account/points", icon: Star },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Notifications", to: "/account/notifications", icon: Bell },
      { label: "Profile", to: "/account/profile", icon: User },
      { label: "Settings", to: "/account/settings", icon: Settings },
    ],
  },
]

export const instructorNav: NavGroup[] = [
  {
    items: [
      { label: "Dashboard", to: "/instructor", icon: LayoutDashboard, end: true },
      { label: "Schedule & Availability", to: "/instructor/schedule", icon: CalendarDays },
      { label: "Notifications", to: "/instructor/notifications", icon: Bell },
      { label: "My Profile", to: "/instructor/profile", icon: User },
    ],
  },
]

export const adminNav: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
      { label: "Daily Operations", to: "/admin/operations", icon: ClipboardCheck },
    ],
  },
  {
    label: "Studio Management",
    items: [
      { label: "Classes", to: "/admin/classes", icon: Ticket },
      { label: "Schedules / Slotboard", to: "/admin/slotboard", icon: CalendarDays },
      { label: "Instructors", to: "/admin/instructors", icon: User },
      { label: "Studios / Rooms", to: "/admin/rooms", icon: DoorOpen },
    ],
  },
  {
    label: "Customers and Bookings",
    items: [
      { label: "Customers", to: "/admin/customers", icon: Users },
      { label: "Bookings", to: "/admin/bookings", icon: ListChecks },
      { label: "Attendance", to: "/admin/attendance", icon: UserCheck },
      { label: "Waitlist", to: "/admin/waitlist", icon: Clock },
    ],
  },
  {
    label: "Financial Management",
    items: [
      { label: "Payments", to: "/admin/payments", icon: CreditCard },
      { label: "Credit Wallets", to: "/admin/credits", icon: Wallet },
      { label: "Memberships", to: "/admin/memberships", icon: Crown },
      { label: "Referrals", to: "/admin/referrals", icon: Gift },
      { label: "Rentals", to: "/admin/rentals", icon: KeyRound },
      { label: "Refunds", to: "/admin/refunds", icon: Undo2 },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Tasks", to: "/admin/tasks", icon: ClipboardList },
      { label: "Checklists", to: "/admin/checklists", icon: SquareCheck },
      { label: "Handovers", to: "/admin/handovers", icon: ArrowLeftRight },
      { label: "Incident Reports", to: "/admin/incidents", icon: TriangleAlert },
      { label: "Staff Management", to: "/admin/staff", icon: ShieldCheck },
    ],
  },
  {
    label: "Marketing",
    items: [
      { label: "Announcements", to: "/admin/announcements", icon: Megaphone },
      { label: "Promotions", to: "/admin/promotions", icon: Tag },
      { label: "Testimonials", to: "/admin/testimonials", icon: MessageSquareQuote },
      { label: "FAQs", to: "/admin/faqs", icon: CircleHelp },
      { label: "Customer Insights", to: "/admin/insights", icon: ChartColumn },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Notifications", to: "/admin/notifications", icon: Bell },
      { label: "Audit Logs", to: "/admin/audit", icon: ScrollText },
      { label: "Reports", to: "/admin/reports", icon: FileText },
      { label: "Settings", to: "/admin/settings", icon: Settings },
    ],
  },
]

export const publicHomeIcon = House