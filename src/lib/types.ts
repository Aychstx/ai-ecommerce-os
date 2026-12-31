export type Product = { id: string; name: string; sku: string; category: string; price: number; cost: number; stock: number; sold: number; status: 'Live' | 'Draft' };
export type OrderStatus = 'New' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
export type Order = { id: string; ref: string; customer: string; phone: string; city: string; product: string; qty: number; total: number; payment: 'COD' | 'EasyPaisa' | 'Bank Transfer' | 'Card'; paid: number; status: OrderStatus; date: string };
export type Customer = { id: string; name: string; phone: string; city: string; orders: number; spent: number; segment: 'VIP' | 'Regular' | 'New' };
export type Payment = { id: string; ref: string; customer: string; amount: number; method: string; status: 'Received' | 'Pending' | 'Refunded'; date: string };
export type Tab = 'Overview' | 'Products' | 'Orders' | 'Inventory' | 'Customers' | 'Payments' | 'Analytics' | 'WhatsApp';
