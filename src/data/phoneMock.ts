export const phoneDashboard = {
  totalSales: '₹1,24,580',
  salesDelta: '+18.4%',
  orders: '248',
  ordersDelta: '+32 today',
  pending: '₹8,450',
  pendingNote: '6 invoices',
  revenue: [32, 48, 40, 62, 55, 78, 92],
  revenueLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  transactions: [
    { id: 'T-1048', name: 'Blue Tokai Coffee', amount: '₹2,480', status: 'Paid', time: '2m ago' },
    { id: 'T-1047', name: 'Anita Sharma', amount: '₹860', status: 'Paid', time: '18m ago' },
    { id: 'T-1046', name: 'GreenLeaf Grocers', amount: '₹4,250', status: 'Pending', time: '1h ago' },
    { id: 'T-1045', name: 'Rahul Mehta', amount: '₹1,120', status: 'Paid', time: '2h ago' },
  ],
  invoices: [
    { id: 'INV-2041', client: 'Cafe Mocha', amount: '₹3,200', due: 'Due today', status: 'Pending' },
    { id: 'INV-2040', client: 'Kumar Retail', amount: '₹7,800', due: 'Paid', status: 'Paid' },
    { id: 'INV-2039', client: 'Studio Aura', amount: '₹1,450', due: 'Due in 3d', status: 'Sent' },
  ],
  products: [
    { name: 'Premium Coffee Beans', stock: 42, price: '₹540' },
    { name: 'Ceramic Mug Set', stock: 18, price: '₹899' },
    { name: 'Organic Tea Pack', stock: 65, price: '₹320' },
  ],
  customers: [
    { name: 'Anita Sharma', note: '12 orders · ₹18,400', tag: 'Regular' },
    { name: 'Rahul Mehta', note: '5 orders · ₹6,200', tag: 'New' },
    { name: 'GreenLeaf Grocers', note: '28 orders · ₹54,900', tag: 'VIP' },
  ],
  notifications: [
    { title: 'Payment received', body: '₹2,480 from Blue Tokai Coffee' },
    { title: 'Low stock', body: 'Ceramic Mug Set is running low' },
    { title: 'Invoice due', body: 'INV-2041 for Cafe Mocha is due today' },
  ],
}
