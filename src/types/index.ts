export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthdate?: string;
  anniversary?: string;
  loyaltyPoints: number;
  totalPurchases: number;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  color: string;
  price: number;
  stock: number;
  imageUrl?: string;
  sku: string;
  addedAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Sale {
  id: string;
  customerId?: string;
  customerName?: string;
  items: SaleItem[];
  subtotal: number;
  gst: number;
  totalAmount: number;
  paymentMethod: 'cash' | 'card' | 'upi';
  date: string;
  staffId: string;
}

export interface Staff {
  id: string;
  name: string;
  phone: string;
  role: 'admin' | 'manager' | 'staff';
  email: string;
  joinedDate: string;
}

export interface DashboardStats {
  todaySales: number;
  monthSales: number;
  totalCustomers: number;
  lowStockItems: number;
  topProducts: { name: string; sales: number }[];
  recentSales: Sale[];
  salesTrend: { date: string; amount: number }[];
}
