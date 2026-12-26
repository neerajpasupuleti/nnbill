export type BizKey = 'restaurant' | 'retail' | 'grocery' | 'salon' | 'services' | 'other'
export type GoalKey = 'billing' | 'inventory' | 'customers' | 'insights'
export type SizeKey = 'solo' | 'small' | 'growing' | 'multi'

export type OnboardingProfile = {
  biz: BizKey | null
  goals: GoalKey[]
  size: SizeKey | null
}

export type BusinessProfile = {
  businessName: string
  ownerName: string
  phone: string
  email: string
  address: string
  city: string
  gstin: string
  biz: BizKey
  logoDataUrl: string
  createdAt: string
}

export type ProductCategory = 'food' | 'beverage' | 'grocery' | 'retail' | 'service' | 'other'

export type DemoProduct = {
  id: string
  name: string
  price: number
  stock: number
  unit: string
  category?: ProductCategory
  costPrice?: number
}

export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Bank Transfer'

export type DemoBill = {
  id: string
  customer: string
  items: { name: string; qty: number; price: number }[]
  subtotal: number
  gst: number
  total: number
  paid: boolean
  date: string
  createdAt: string
  paymentMethod: PaymentMethod
}

export type WorkspaceData = {
  products: DemoProduct[]
  bills: DemoBill[]
  customers: string[]
}

const ONBOARD_KEY = 'nn_onboard_profile_v1'
const PROFILE_KEY = 'nn_business_profile'
const WORKSPACE_KEY = 'nn_workspace_data_v1'

export const DEFAULT_PRODUCTS: DemoProduct[] = [
  { id: 'p1', name: 'Classic Masala Dosa', price: 120, stock: 48, unit: 'plate', category: 'food', costPrice: 55 },
  { id: 'p2', name: 'Filter Coffee', price: 45, stock: 90, unit: 'cup', category: 'beverage', costPrice: 12 },
  { id: 'p3', name: 'Idli Plate (2 pcs)', price: 80, stock: 32, unit: 'plate', category: 'food', costPrice: 30 },
  { id: 'p4', name: 'Vada (2 pcs)', price: 60, stock: 8, unit: 'plate', category: 'food', costPrice: 22 },
  { id: 'p5', name: 'Masala Tea', price: 30, stock: 64, unit: 'cup', category: 'beverage', costPrice: 8 },
  { id: 'p6', name: 'Lunch Combo', price: 220, stock: 15, unit: 'combo', category: 'food', costPrice: 110 },
]

function daysAgo(n: number, hour = 12, min = 30) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, min, 0, 0)
  return d.toISOString()
}

export const DEFAULT_WORKSPACE: WorkspaceData = {
  products: DEFAULT_PRODUCTS,
  bills: [
    { id: '#1052', customer: 'Priya Nair', items: [{ name: 'Lunch Combo', qty: 4, price: 220 }, { name: 'Filter Coffee', qty: 4, price: 45 }], subtotal: 1060, gst: 53, total: 1113, paid: true, date: 'Today', createdAt: daysAgo(0, 13, 10), paymentMethod: 'UPI' },
    { id: '#1051', customer: 'Karthik Reddy', items: [{ name: 'Classic Masala Dosa', qty: 6, price: 120 }, { name: 'Vada (2 pcs)', qty: 3, price: 60 }], subtotal: 900, gst: 45, total: 945, paid: true, date: 'Today', createdAt: daysAgo(0, 12, 5), paymentMethod: 'Cash' },
    { id: '#1050', customer: 'Walk-in', items: [{ name: 'Lunch Combo', qty: 3, price: 220 }, { name: 'Masala Tea', qty: 3, price: 30 }], subtotal: 750, gst: 38, total: 788, paid: true, date: 'Today', createdAt: daysAgo(0, 11, 20), paymentMethod: 'UPI' },
    { id: '#1049', customer: 'Meera Iyer', items: [{ name: 'Idli Plate (2 pcs)', qty: 5, price: 80 }, { name: 'Filter Coffee', qty: 5, price: 45 }], subtotal: 625, gst: 31, total: 656, paid: true, date: 'Today', createdAt: daysAgo(0, 9, 45), paymentMethod: 'Card' },
    { id: '#1048', customer: 'Aarav Sharma', items: [{ name: 'Lunch Combo', qty: 2, price: 220 }], subtotal: 440, gst: 22, total: 462, paid: true, date: 'Today', createdAt: daysAgo(0, 9, 5), paymentMethod: 'Cash' },
    { id: '#1047', customer: 'Maya Patel', items: [{ name: 'Classic Masala Dosa', qty: 2, price: 120 }, { name: 'Filter Coffee', qty: 2, price: 45 }], subtotal: 330, gst: 17, total: 347, paid: false, date: 'Today', createdAt: daysAgo(0, 8, 40), paymentMethod: 'UPI' },
    { id: '#1046', customer: 'Rohan & Co.', items: [{ name: 'Lunch Combo', qty: 5, price: 220 }], subtotal: 1100, gst: 55, total: 1155, paid: false, date: 'Yesterday', createdAt: daysAgo(1, 18, 10), paymentMethod: 'Bank Transfer' },
    { id: '#1045', customer: 'Priya Nair', items: [{ name: 'Masala Tea', qty: 6, price: 30 }, { name: 'Vada (2 pcs)', qty: 4, price: 60 }], subtotal: 420, gst: 21, total: 441, paid: true, date: 'Yesterday', createdAt: daysAgo(1, 14, 30), paymentMethod: 'UPI' },
    { id: '#1044', customer: 'Walk-in', items: [{ name: 'Filter Coffee', qty: 8, price: 45 }, { name: 'Idli Plate (2 pcs)', qty: 4, price: 80 }], subtotal: 680, gst: 34, total: 714, paid: true, date: 'Yesterday', createdAt: daysAgo(1, 10, 15), paymentMethod: 'Cash' },
    { id: '#1043', customer: 'Karthik Reddy', items: [{ name: 'Classic Masala Dosa', qty: 3, price: 120 }, { name: 'Lunch Combo', qty: 2, price: 220 }], subtotal: 800, gst: 40, total: 840, paid: true, date: '2 days ago', createdAt: daysAgo(2, 13, 0), paymentMethod: 'UPI' },
    { id: '#1042', customer: 'Meera Iyer', items: [{ name: 'Lunch Combo', qty: 2, price: 220 }, { name: 'Masala Tea', qty: 2, price: 30 }], subtotal: 500, gst: 25, total: 525, paid: true, date: '3 days ago', createdAt: daysAgo(3, 12, 40), paymentMethod: 'Card' },
    { id: '#1041', customer: 'Aarav Sharma', items: [{ name: 'Filter Coffee', qty: 10, price: 45 }], subtotal: 450, gst: 23, total: 473, paid: true, date: '4 days ago', createdAt: daysAgo(4, 16, 20), paymentMethod: 'Cash' },
    { id: '#1040', customer: 'Walk-in', items: [{ name: 'Classic Masala Dosa', qty: 5, price: 120 }, { name: 'Filter Coffee', qty: 5, price: 45 }], subtotal: 825, gst: 41, total: 866, paid: true, date: '5 days ago', createdAt: daysAgo(5, 11, 50), paymentMethod: 'UPI' },
    { id: '#1039', customer: 'Maya Patel', items: [{ name: 'Lunch Combo', qty: 3, price: 220 }], subtotal: 660, gst: 33, total: 693, paid: true, date: '6 days ago', createdAt: daysAgo(6, 13, 35), paymentMethod: 'UPI' },
  ],
  customers: ['Aarav Sharma', 'Maya Patel', 'Rohan & Co.', 'Priya Nair', 'Karthik Reddy', 'Meera Iyer'],
}

function readJson<T>(key: string, storage: Storage): T | null {
  try {
    const raw = storage.getItem(key)
    return raw ? JSON.parse(raw) as T : null
  } catch { return null }
}

function writeJson(key: string, value: unknown, storage: Storage) {
  try { storage.setItem(key, JSON.stringify(value)) } catch {}
}

export function getOnboardingProfile(): OnboardingProfile | null {
  return readJson<OnboardingProfile>(ONBOARD_KEY, sessionStorage) || readJson<OnboardingProfile>(ONBOARD_KEY, localStorage)
}

export function saveOnboardingProfile(profile: OnboardingProfile) {
  writeJson(ONBOARD_KEY, profile, sessionStorage)
  writeJson(ONBOARD_KEY, profile, localStorage)
}

export function getBusinessProfile(): BusinessProfile | null {
  return readJson<BusinessProfile>(PROFILE_KEY, localStorage)
}

export function saveBusinessProfile(profile: BusinessProfile) {
  writeJson(PROFILE_KEY, profile, localStorage)
}

export function getWorkspaceData(): WorkspaceData {
  const stored = readJson<WorkspaceData>(WORKSPACE_KEY, localStorage)
  if (!stored) return DEFAULT_WORKSPACE
  // migrate older records that may miss createdAt/paymentMethod
  return {
    ...stored,
    products: (stored.products || []).map((p) => ({ ...p })),
    bills: (stored.bills || []).map((b) => ({
      ...b,
      createdAt: b.createdAt || new Date().toISOString(),
      paymentMethod: b.paymentMethod || 'Cash',
    })),
    customers: stored.customers || [],
  }
}

export function saveWorkspaceData(data: WorkspaceData) {
  writeJson(WORKSPACE_KEY, data, localStorage)
}

export function nextBillId(bills: DemoBill[]) {
  const nums = bills.map((b) => Number(String(b.id).replace(/\D/g, '')) || 0)
  return `#${Math.max(1046, ...nums) + 1}`
}

export function formatMoney(amount: number) {
  return '₹' + Math.round(amount).toLocaleString('en-IN')
}
