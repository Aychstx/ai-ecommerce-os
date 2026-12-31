export const money = (n: number) => 'PKR ' + Math.round(n).toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const orderRef = () => 'ORD-' + Math.floor(1000 + Math.random() * 9000);
export const margin = (price: number, cost: number) => (price > 0 ? Math.round(((price - cost) / price) * 100) : 0);
export const stockState = (stock: number) => (stock <= 0 ? 'Out of stock' : stock <= 10 ? 'Low stock' : 'In stock');
export const wa = (phone: string, text: string) =>
  `https://wa.me/${phone.replace(/[^0-9]/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(text)}`;
export const segmentFor = (orders: number, spent: number) =>
  orders >= 5 || spent >= 50000 ? 'VIP' : orders >= 2 ? 'Regular' : 'New';
