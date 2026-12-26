import type { DemoBill, DemoProduct, WorkspaceData, BizKey } from './appStore'

export type RangeKey = 'today' | '7d' | '30d' | '12m'

export type ChartPoint = { label: string; sales: number; orders: number }

export type ProductPerformance = {
  id: string
  name: string
  units: number
  revenue: number
  share: number
  trend: 'up' | 'down' | 'flat'
  stock: number
}

export type Insight = {
  tone: 'good' | 'warn' | 'info'
  title: string
  body: string
}

export type Forecast = {
  name: string
  avgDaily: number
  daysLeft: number | null
  suggestedRestock: number
  confidence: 'low' | 'medium' | 'high'
}

export type Activity = {
  id: string
  kind: 'bill' | 'payment' | 'stock' | 'alert'
  title: string
  meta: string
  at: string
  tone: 'good' | 'warn' | 'neutral'
}

function toDate(iso?: string) {
  if (!iso) return new Date()
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? new Date() : d
}

function startOfDay(d: Date) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x }
function sameDay(a: Date, b: Date) { return startOfDay(a).getTime() === startOfDay(b).getTime() }
function withinDays(d: Date, now: Date, days: number) {
  const from = startOfDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)))
  return d >= from && d <= now
}

export function inRange(b: DemoBill, range: RangeKey, now = new Date()) {
  const d = toDate(b.createdAt)
  if (range === 'today') return sameDay(d, now)
  if (range === '7d') return withinDays(d, now, 7)
  if (range === '30d') return withinDays(d, now, 30)
  const from = new Date(now.getFullYear(), now.getMonth() - 11, 1)
  return d >= from && d <= now
}

export function previousRangeTotal(bills: DemoBill[], range: RangeKey, now = new Date()) {
  if (range === 'today') {
    const y = new Date(now); y.setDate(y.getDate() - 1)
    return bills.filter((b) => sameDay(toDate(b.createdAt), y)).reduce((s, b) => s + b.total, 0)
  }
  const days = range === '7d' ? 7 : range === '30d' ? 30 : 365
  const curFrom = startOfDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)))
  const prevFrom = startOfDay(new Date(curFrom.getFullYear(), curFrom.getMonth(), curFrom.getDate() - days))
  const prevTo = new Date(curFrom.getTime() - 1)
  return bills.filter((b) => { const d = toDate(b.createdAt); return d >= prevFrom && d <= prevTo }).reduce((s, b) => s + b.total, 0)
}

export function sumSales(bills: DemoBill[]) { return bills.reduce((s, b) => s + b.total, 0) }

export function averageOrderValue(bills: DemoBill[]) {
  if (!bills.length) return 0
  return sumSales(bills) / bills.length
}

export function estimateProfit(bills: DemoBill[], products: DemoProduct[]) {
  const costMap = new Map(products.map((p) => [p.name, p.costPrice]))
  let revenue = 0
  let cost = 0
  let hasCost = false
  for (const b of bills) {
    for (const it of b.items) {
      const lineRev = it.qty * it.price
      revenue += lineRev
      const cp = costMap.get(it.name)
      if (typeof cp === 'number') { cost += it.qty * cp; hasCost = true }
      else { cost += lineRev * 0.65 }
    }
  }
  if (!bills.length) return { value: 0, basis: 'No sales in this period', estimated: true }
  return { value: Math.max(0, revenue - cost), basis: hasCost ? 'Estimated from item costs' : 'Estimated at ~35% margin (set item costs for accuracy)', estimated: true }
}

export function buildChart(bills: DemoBill[], range: RangeKey, now = new Date()): ChartPoint[] {
  const map = new Map<string, ChartPoint>()
  const push = (key: string, label: string) => { if (!map.has(key)) map.set(key, { label, sales: 0, orders: 0 }) }
  if (range === 'today') {
    for (let h = 8; h <= 20; h += 2) { const label = `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`; push(String(h), label) }
    for (const b of bills) {
      const d = toDate(b.createdAt); const bucket = Math.min(20, Math.max(8, Math.floor(d.getHours() / 2) * 2))
      const k = String(bucket); const p = map.get(k); if (p) { p.sales += b.total; p.orders += 1 }
    }
    return Array.from(map.values())
  }
  if (range === '7d') {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)
      push(d.toDateString(), d.toLocaleDateString('en-IN', { weekday: 'short' }))
    }
    for (const b of bills) {
      const key = startOfDay(toDate(b.createdAt)).toDateString(); const p = map.get(key)
      if (p) { p.sales += b.total; p.orders += 1 }
    }
    return Array.from(map.values())
  }
  if (range === '30d') {
    for (let i = 5; i >= 0; i--) {
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i * 5)
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 4)
      push(String(i), `${start.getDate()}-${end.getDate()} ${end.toLocaleDateString('en-IN', { month: 'short' })}`)
    }
    for (const b of bills) {
      const d = startOfDay(toDate(b.createdAt))
      const diff = Math.floor((startOfDay(now).getTime() - d.getTime()) / 86400000)
      if (diff < 0 || diff > 29) continue
      const bucket = 5 - Math.floor(diff / 5)
      const p = map.get(String(bucket)); if (p) { p.sales += b.total; p.orders += 1 }
    }
    return Array.from(map.values())
  }
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    push(`${d.getFullYear()}-${d.getMonth()}`, d.toLocaleDateString('en-IN', { month: 'short' }))
  }
  for (const b of bills) {
    const d = toDate(b.createdAt); const p = map.get(`${d.getFullYear()}-${d.getMonth()}`)
    if (p) { p.sales += b.total; p.orders += 1 }
  }
  return Array.from(map.values())
}

export function productPerformance(bills: DemoBill[], products: DemoProduct[], range: RangeKey, now = new Date()): ProductPerformance[] {
  const inCur = bills.filter((b) => inRange(b, range, now))
  const days = range === 'today' ? 1 : range === '7d' ? 7 : range === '30d' ? 30 : 365
  const curFrom = range === 'today' ? startOfDay(now) : startOfDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)))
  const prevFrom = new Date(curFrom.getTime() - days * 86400000)
  const prevTo = new Date(curFrom.getTime() - 1)
  const inPrev = bills.filter((b) => { const d = toDate(b.createdAt); return d >= prevFrom && d <= prevTo })

  const tally = (list: DemoBill[]) => {
    const m = new Map<string, { units: number; revenue: number }>()
    for (const b of list) for (const it of b.items) {
      const e = m.get(it.name) || { units: 0, revenue: 0 }
      e.units += it.qty; e.revenue += it.qty * it.price; m.set(it.name, e)
    }
    return m
  }
  const cur = tally(inCur)
  const prev = tally(inPrev)
  const totalRev = Array.from(cur.values()).reduce((s, v) => s + v.revenue, 0) || 1

  const names = new Set<string>([...products.map((p) => p.name), ...Array.from(cur.keys())])
  const rows: ProductPerformance[] = Array.from(names).map((name) => {
    const c = cur.get(name) || { units: 0, revenue: 0 }
    const p = prev.get(name) || { units: 0, revenue: 0 }
    const prod = products.find((x) => x.name === name)
    let trend: 'up' | 'down' | 'flat' = 'flat'
    if (c.units > p.units * 1.1) trend = 'up'
    else if (c.units < p.units * 0.9) trend = 'down'
    return { id: prod?.id || name, name, units: c.units, revenue: c.revenue, share: (c.revenue / totalRev) * 100, trend, stock: prod?.stock ?? 0 }
  })
  rows.sort((a, b) => b.revenue - a.revenue || b.units - a.units)
  return rows
}

function fmt(n: number) { return '\u20B9' + Math.round(n).toLocaleString('en-IN') }
export function formatMoney(n: number) { return fmt(n) }

function formatHour(h: number) {
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:00 ${suffix}`
}

export function buildInsights(data: WorkspaceData, range: RangeKey, now = new Date()): Insight[] {
  const bills = data.bills.filter((b) => inRange(b, range, now))
  const products = data.products
  const insights: Insight[] = []
  const perf = productPerformance(data.bills, products, range, now)
  const top = perf[0]
  if (top && top.units > 0) {
    insights.push({ tone: 'good', title: `${top.name} is your top seller`, body: `${top.units} units sold in this period, generating ${fmt(top.revenue)}. Keep enough stock ready.` })
  }
  const low = [...products].filter((p) => p.stock > 0 && p.stock < 10).sort((a, b) => a.stock - b.stock)[0]
  if (low) {
    insights.push({ tone: 'warn', title: `${low.name} is running low`, body: `Only ${low.stock} left in stock. Restocking soon can prevent missed sales.` })
  }
  const out = products.find((p) => p.stock <= 0)
  if (out) {
    insights.push({ tone: 'warn', title: `${out.name} is out of stock`, body: `This item is unavailable right now. Restock it to avoid losing orders.` })
  }
  const hourCounts = new Map<number, number>()
  for (const b of bills) { const h = toDate(b.createdAt).getHours(); hourCounts.set(h, (hourCounts.get(h) || 0) + 1) }
  let bestHour: number | null = null; let bestCount = 0
  for (const [h, c] of hourCounts) { if (c > bestCount) { bestCount = c; bestHour = h } }
  if (bestHour !== null && bestCount >= 2) {
    insights.push({ tone: 'info', title: `Busiest time: around ${formatHour(bestHour)}`, body: `${bestCount} bills were recorded around this time. Plan staffing and prep for this window.` })
  }
  const slow = perf.find((p) => p.units === 0 && p.stock > 0)
  if (slow) {
    insights.push({ tone: 'info', title: `${slow.name} had no sales in this period`, body: `It is in stock but hasn't moved recently. Consider a promotion, combo, or better placement.` })
  }
  const curSales = sumSales(bills)
  const prevSales = previousRangeTotal(data.bills, range, now)
  if (prevSales > 0) {
    const pct = ((curSales - prevSales) / prevSales) * 100
    if (Math.abs(pct) >= 1) {
      insights.push({
        tone: pct >= 0 ? 'good' : 'warn',
        title: pct >= 0 ? `Sales up ${pct.toFixed(1)}% vs previous period` : `Sales down ${Math.abs(pct).toFixed(1)}% vs previous period`,
        body: `You made ${fmt(curSales)} this period compared to ${fmt(prevSales)} in the previous equivalent period.`,
      })
    }
  }
  if (!insights.length) {
    insights.push({ tone: 'info', title: 'More data unlocks better insights', body: 'As you create bills and track stock, NN BILL will surface trends, peak hours, and restock suggestions here.' })
  }
  return insights.slice(0, 4)
}

export function buildForecasts(data: WorkspaceData, now = new Date()): { forecasts: Forecast[]; hasHistory: boolean } {
  const recent = data.bills.filter((b) => withinDays(toDate(b.createdAt), now, 7))
  const dayKeys = new Set(recent.map((b) => startOfDay(toDate(b.createdAt)).toDateString()))
  const daysObserved = Math.max(1, dayKeys.size)
  const hasHistory = recent.length >= 3 && dayKeys.size >= 2
  const sold = new Map<string, number>()
  for (const b of recent) for (const it of b.items) sold.set(it.name, (sold.get(it.name) || 0) + it.qty)
  const rows: Forecast[] = data.products.map((p) => {
    const units = sold.get(p.name) || 0
    const avgDaily = units / daysObserved
    const daysLeft = avgDaily > 0 ? p.stock / avgDaily : null
    const suggestedRestock = avgDaily > 0 ? Math.max(0, Math.ceil(avgDaily * 7 - p.stock)) : (p.stock < 10 ? 10 - p.stock : 0)
    const confidence: 'low' | 'medium' | 'high' = daysObserved >= 5 && units >= 10 ? 'high' : daysObserved >= 3 && units >= 3 ? 'medium' : 'low'
    return { name: p.name, avgDaily, daysLeft, suggestedRestock, confidence }
  })
  rows.sort((a, b) => {
    const aScore = (a.daysLeft === null ? 999 : a.daysLeft) - a.avgDaily * 2
    const bScore = (b.daysLeft === null ? 999 : b.daysLeft) - b.avgDaily * 2
    return aScore - bScore
  })
  return { forecasts: rows.slice(0, 5), hasHistory }
}

function relativeTime(d: Date) {
  const diff = Date.now() - d.getTime()
  const min = Math.floor(diff / 60000)
  if (min < 1) return 'Just now'
  if (min < 60) return `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ago`
  const days = Math.floor(hr / 24)
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

export function buildActivity(data: WorkspaceData): Activity[] {
  const items: Activity[] = []
  for (const b of data.bills.slice(0, 6)) {
    const when = toDate(b.createdAt)
    items.push({
      id: `bill-${b.id}`,
      kind: b.paid ? 'payment' : 'bill',
      title: b.paid ? `Payment received ${fmt(b.total)}` : `Bill ${b.id} created (pending)`,
      meta: `${b.customer} · ${b.items.length} item${b.items.length === 1 ? '' : 's'} · ${b.paymentMethod || 'Cash'}`,
      at: relativeTime(when),
      tone: b.paid ? 'good' : 'warn',
    })
  }
  for (const p of data.products.filter((x) => x.stock < 10).slice(0, 2)) {
    items.push({
      id: `stock-${p.id}`,
      kind: 'alert',
      title: p.stock <= 0 ? `${p.name} is out of stock` : `${p.name} stock is low`,
      meta: `${p.stock} ${p.unit} remaining`,
      at: 'Now',
      tone: 'warn',
    })
  }
  return items.slice(0, 6)
}

export function percentDelta(current: number, previous: number) {
  if (previous === 0) return current > 0 ? { label: '+100%', tone: 'up' as const } : { label: 'No change', tone: 'neutral' as const }
  const pct = ((current - previous) / previous) * 100
  const sign = pct > 0 ? '+' : ''
  return { label: `${sign}${pct.toFixed(1)}%`, tone: pct > 0 ? 'up' as const : pct < 0 ? 'down' as const : 'neutral' as const }
}

export function rangeLabel(r: RangeKey) {
  return r === 'today' ? 'Today' : r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '12 Months'
}

export function businessLabel(biz: BizKey) {
  const map: Record<BizKey, string> = { restaurant: 'Cafe / Restaurant', retail: 'Retail Store', grocery: 'Grocery Store', salon: 'Salon / Wellness', services: 'Services', other: 'Business' }
  return map[biz] || 'Business'
}

export function businessNouns(biz: BizKey) {
  switch (biz) {
    case 'restaurant': return { item: 'Item', items: 'Menu items', sale: 'Order', sales: 'Orders', stock: 'Stock', customer: 'Customer', hint: 'Track orders, best-selling dishes, and busy hours.' }
    case 'grocery': return { item: 'Product', items: 'Products', sale: 'Bill', sales: 'Bills', stock: 'Stock', customer: 'Customer', hint: 'Track fast-moving products and restock on time.' }
    case 'retail': return { item: 'Product', items: 'Products', sale: 'Sale', sales: 'Sales', stock: 'Inventory', customer: 'Customer', hint: 'Track product performance, revenue, and inventory.' }
    case 'salon': return { item: 'Service', items: 'Services', sale: 'Booking', sales: 'Bookings', stock: 'Supplies', customer: 'Client', hint: 'Track bookings, popular services, and client activity.' }
    case 'services': return { item: 'Service', items: 'Services', sale: 'Invoice', sales: 'Invoices', stock: 'Supplies', customer: 'Client', hint: 'Track invoices, revenue, and client demand.' }
    default: return { item: 'Product', items: 'Products', sale: 'Bill', sales: 'Bills', stock: 'Stock', customer: 'Customer', hint: 'Track sales, stock, and business performance.' }
  }
}
