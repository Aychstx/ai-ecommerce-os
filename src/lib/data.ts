import type { Customer, Order, Payment, Product } from './types';

// Sample demo data, clearly labelled in the UI. Replace with a real
// database in the custom full-stack version.
export const seedProducts: Product[] = [
  { id: 'p1', name: 'Wireless Earbuds Pro', sku: 'TECH-001', category: 'Electronics', price: 4999, cost: 2900, stock: 84, sold: 132, status: 'Live' },
  { id: 'p2', name: 'Premium Cotton Kurta', sku: 'FASH-014', category: 'Fashion', price: 3499, cost: 1800, stock: 8, sold: 96, status: 'Live' },
  { id: 'p3', name: 'Organic Hair Oil 200ml', sku: 'BEAU-022', category: 'Beauty', price: 1299, cost: 550, stock: 210, sold: 240, status: 'Live' },
  { id: 'p4', name: 'Smart Watch Series X', sku: 'TECH-009', category: 'Electronics', price: 8999, cost: 5600, stock: 0, sold: 58, status: 'Live' },
  { id: 'p5', name: 'Leather Wallet', sku: 'FASH-031', category: 'Fashion', price: 2199, cost: 950, stock: 47, sold: 73, status: 'Draft' },
  { id: 'p6', name: 'Kitchen Organiser Set', sku: 'HOME-007', category: 'Home', price: 2799, cost: 1400, stock: 6, sold: 41, status: 'Live' },
];
export const seedOrders: Order[] = [
  { id: 'o1', ref: 'ORD-1042', customer: 'Fatima Noor', phone: '0300 1234567', city: 'Rawalpindi', product: 'Wireless Earbuds Pro', qty: 1, total: 4999, payment: 'COD', paid: 0, status: 'New', date: 'Today' },
  { id: 'o2', ref: 'ORD-1041', customer: 'Ali Raza', phone: '0321 7654321', city: 'Islamabad', product: 'Organic Hair Oil 200ml', qty: 2, total: 2598, payment: 'EasyPaisa', paid: 2598, status: 'Confirmed', date: 'Today' },
  { id: 'o3', ref: 'ORD-1040', customer: 'Maryam Aslam', phone: '0333 9988776', city: 'Lahore', product: 'Premium Cotton Kurta', qty: 1, total: 3499, payment: 'COD', paid: 0, status: 'Shipped', date: 'Yesterday' },
  { id: 'o4', ref: 'ORD-1039', customer: 'Usman Tariq', phone: '0345 1122334', city: 'Karachi', product: 'Smart Watch Series X', qty: 1, total: 8999, payment: 'Bank Transfer', paid: 8999, status: 'Delivered', date: 'Yesterday' },
  { id: 'o5', ref: 'ORD-1038', customer: 'Hira Shahid', phone: '0301 5544332', city: 'Faisalabad', product: 'Kitchen Organiser Set', qty: 1, total: 2799, payment: 'COD', paid: 2799, status: 'Delivered', date: '2 days ago' },
];
export const seedCustomers: Customer[] = [
  { id: 'c1', name: 'Fatima Noor', phone: '0300 1234567', city: 'Rawalpindi', orders: 6, spent: 28450, segment: 'VIP' },
  { id: 'c2', name: 'Ali Raza', phone: '0321 7654321', city: 'Islamabad', orders: 3, spent: 11200, segment: 'Regular' },
  { id: 'c3', name: 'Maryam Aslam', phone: '0333 9988776', city: 'Lahore', orders: 2, spent: 6998, segment: 'Regular' },
  { id: 'c4', name: 'Usman Tariq', phone: '0345 1122334', city: 'Karachi', orders: 8, spent: 62300, segment: 'VIP' },
  { id: 'c5', name: 'Hira Shahid', phone: '0301 5544332', city: 'Faisalabad', orders: 1, spent: 2799, segment: 'New' },
];
export const seedPayments: Payment[] = [
  { id: 'pay1', ref: 'ORD-1041', customer: 'Ali Raza', amount: 2598, method: 'EasyPaisa', status: 'Received', date: 'Today' },
  { id: 'pay2', ref: 'ORD-1039', customer: 'Usman Tariq', amount: 8999, method: 'Bank Transfer', status: 'Received', date: 'Yesterday' },
  { id: 'pay3', ref: 'ORD-1042', customer: 'Fatima Noor', amount: 4999, method: 'COD', status: 'Pending', date: 'Today' },
  { id: 'pay4', ref: 'ORD-1038', customer: 'Hira Shahid', amount: 2799, method: 'COD', status: 'Received', date: '2 days ago' },
];
