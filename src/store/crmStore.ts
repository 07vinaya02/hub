import { create } from 'zustand';
import { Customer, Product, Sale, Staff, SaleItem } from '@/types';

// Mock data
const mockCustomers: Customer[] = [
  { id: '1', name: 'Priya Sharma', phone: '+91 98765 43210', email: 'priya@email.com', birthdate: '1990-05-15', loyaltyPoints: 1250, totalPurchases: 45000, createdAt: '2024-01-15' },
  { id: '2', name: 'Rahul Verma', phone: '+91 87654 32109', email: 'rahul@email.com', anniversary: '2020-03-20', loyaltyPoints: 800, totalPurchases: 28000, createdAt: '2024-02-20' },
  { id: '3', name: 'Anita Patel', phone: '+91 76543 21098', email: 'anita@email.com', birthdate: '1985-11-08', loyaltyPoints: 2100, totalPurchases: 72000, createdAt: '2023-11-10' },
  { id: '4', name: 'Vikram Singh', phone: '+91 65432 10987', email: 'vikram@email.com', loyaltyPoints: 450, totalPurchases: 15000, createdAt: '2024-03-05' },
  { id: '5', name: 'Meera Joshi', phone: '+91 54321 09876', email: 'meera@email.com', birthdate: '1992-08-22', anniversary: '2019-06-15', loyaltyPoints: 3200, totalPurchases: 98000, createdAt: '2023-06-20' },
];

const mockProducts: Product[] = [
  { id: '1', name: 'Silk Saree - Royal Blue', category: 'Sarees', size: 'Free', color: 'Blue', price: 8500, stock: 12, sku: 'SAR-001', addedAt: '2024-01-10' },
  { id: '2', name: 'Cotton Kurti - Floral Print', category: 'Kurtis', size: 'M', color: 'Pink', price: 1200, stock: 25, sku: 'KUR-001', addedAt: '2024-01-12' },
  { id: '3', name: 'Banarasi Lehenga Set', category: 'Lehengas', size: 'L', color: 'Red', price: 25000, stock: 5, sku: 'LEH-001', addedAt: '2024-02-01' },
  { id: '4', name: 'Embroidered Salwar Suit', category: 'Salwar Suits', size: 'S', color: 'Green', price: 3500, stock: 18, sku: 'SAL-001', addedAt: '2024-02-15' },
  { id: '5', name: 'Designer Anarkali', category: 'Anarkalis', size: 'M', color: 'Maroon', price: 6800, stock: 8, sku: 'ANA-001', addedAt: '2024-03-01' },
  { id: '6', name: 'Chiffon Dupatta', category: 'Dupattas', size: 'Free', color: 'Golden', price: 850, stock: 3, sku: 'DUP-001', addedAt: '2024-03-10' },
  { id: '7', name: 'Palazzo Pants', category: 'Bottoms', size: 'L', color: 'Black', price: 950, stock: 30, sku: 'BOT-001', addedAt: '2024-03-15' },
  { id: '8', name: 'Georgette Saree - Peach', category: 'Sarees', size: 'Free', color: 'Peach', price: 4500, stock: 2, sku: 'SAR-002', addedAt: '2024-03-20' },
];

const mockSales: Sale[] = [
  { id: '1', customerId: '1', customerName: 'Priya Sharma', items: [{ productId: '1', productName: 'Silk Saree - Royal Blue', quantity: 1, price: 8500, total: 8500 }], subtotal: 8500, gst: 1530, totalAmount: 10030, paymentMethod: 'card', date: '2024-12-10', staffId: '1' },
  { id: '2', customerId: '3', customerName: 'Anita Patel', items: [{ productId: '3', productName: 'Banarasi Lehenga Set', quantity: 1, price: 25000, total: 25000 }], subtotal: 25000, gst: 4500, totalAmount: 29500, paymentMethod: 'upi', date: '2024-12-10', staffId: '1' },
  { id: '3', customerId: '2', customerName: 'Rahul Verma', items: [{ productId: '2', productName: 'Cotton Kurti - Floral Print', quantity: 2, price: 1200, total: 2400 }], subtotal: 2400, gst: 432, totalAmount: 2832, paymentMethod: 'cash', date: '2024-12-09', staffId: '2' },
];

const mockStaff: Staff[] = [
  { id: '1', name: 'Amit Kumar', phone: '+91 99887 76655', role: 'admin', email: 'amit@showroom.com', joinedDate: '2022-01-01' },
  { id: '2', name: 'Sneha Reddy', phone: '+91 88776 65544', role: 'manager', email: 'sneha@showroom.com', joinedDate: '2022-06-15' },
  { id: '3', name: 'Ravi Gupta', phone: '+91 77665 54433', role: 'staff', email: 'ravi@showroom.com', joinedDate: '2023-03-20' },
];

interface CartItem extends SaleItem {}

interface CRMState {
  // Data
  customers: Customer[];
  products: Product[];
  sales: Sale[];
  staff: Staff[];
  
  // Cart
  cart: CartItem[];
  selectedCustomer: Customer | null;
  
  // Actions - Customers
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'loyaltyPoints' | 'totalPurchases'>) => void;
  updateCustomer: (id: string, customer: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  
  // Actions - Products
  addProduct: (product: Omit<Product, 'id' | 'addedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, quantity: number) => void;
  
  // Actions - Cart & Sales
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setSelectedCustomer: (customer: Customer | null) => void;
  completeSale: (paymentMethod: 'cash' | 'card' | 'upi', includeGst: boolean) => Sale | null;
  
  // Actions - Staff
  addStaff: (staff: Omit<Staff, 'id' | 'joinedDate'>) => void;
  updateStaff: (id: string, staff: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;
}

export const useCRMStore = create<CRMState>((set, get) => ({
  customers: mockCustomers,
  products: mockProducts,
  sales: mockSales,
  staff: mockStaff,
  cart: [],
  selectedCustomer: null,
  
  // Customer actions
  addCustomer: (customer) => set((state) => ({
    customers: [...state.customers, {
      ...customer,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      loyaltyPoints: 0,
      totalPurchases: 0,
    }]
  })),
  
  updateCustomer: (id, customer) => set((state) => ({
    customers: state.customers.map(c => c.id === id ? { ...c, ...customer } : c)
  })),
  
  deleteCustomer: (id) => set((state) => ({
    customers: state.customers.filter(c => c.id !== id)
  })),
  
  // Product actions
  addProduct: (product) => set((state) => ({
    products: [...state.products, {
      ...product,
      id: Date.now().toString(),
      addedAt: new Date().toISOString().split('T')[0],
    }]
  })),
  
  updateProduct: (id, product) => set((state) => ({
    products: state.products.map(p => p.id === id ? { ...p, ...product } : p)
  })),
  
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter(p => p.id !== id)
  })),
  
  updateStock: (id, quantity) => set((state) => ({
    products: state.products.map(p => p.id === id ? { ...p, stock: p.stock + quantity } : p)
  })),
  
  // Cart actions
  addToCart: (product, quantity) => set((state) => {
    const existingItem = state.cart.find(item => item.productId === product.id);
    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity, total: (item.quantity + quantity) * item.price }
            : item
        )
      };
    }
    return {
      cart: [...state.cart, {
        productId: product.id,
        productName: product.name,
        quantity,
        price: product.price,
        total: product.price * quantity,
      }]
    };
  }),
  
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.productId !== productId)
  })),
  
  updateCartQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map(item =>
      item.productId === productId
        ? { ...item, quantity, total: quantity * item.price }
        : item
    )
  })),
  
  clearCart: () => set({ cart: [], selectedCustomer: null }),
  
  setSelectedCustomer: (customer) => set({ selectedCustomer: customer }),
  
  completeSale: (paymentMethod, includeGst) => {
    const state = get();
    if (state.cart.length === 0) return null;
    
    const subtotal = state.cart.reduce((sum, item) => sum + item.total, 0);
    const gst = includeGst ? subtotal * 0.18 : 0;
    const totalAmount = subtotal + gst;
    
    const sale: Sale = {
      id: Date.now().toString(),
      customerId: state.selectedCustomer?.id,
      customerName: state.selectedCustomer?.name,
      items: state.cart,
      subtotal,
      gst,
      totalAmount,
      paymentMethod,
      date: new Date().toISOString().split('T')[0],
      staffId: '1',
    };
    
    // Update stock
    const updatedProducts = state.products.map(product => {
      const cartItem = state.cart.find(item => item.productId === product.id);
      if (cartItem) {
        return { ...product, stock: product.stock - cartItem.quantity };
      }
      return product;
    });
    
    // Update customer purchases if customer selected
    const updatedCustomers = state.selectedCustomer
      ? state.customers.map(c =>
          c.id === state.selectedCustomer?.id
            ? { ...c, totalPurchases: c.totalPurchases + totalAmount, loyaltyPoints: c.loyaltyPoints + Math.floor(totalAmount / 100) }
            : c
        )
      : state.customers;
    
    set({
      sales: [sale, ...state.sales],
      products: updatedProducts,
      customers: updatedCustomers,
      cart: [],
      selectedCustomer: null,
    });
    
    return sale;
  },
  
  // Staff actions
  addStaff: (staff) => set((state) => ({
    staff: [...state.staff, {
      ...staff,
      id: Date.now().toString(),
      joinedDate: new Date().toISOString().split('T')[0],
    }]
  })),
  
  updateStaff: (id, staff) => set((state) => ({
    staff: state.staff.map(s => s.id === id ? { ...s, ...staff } : s)
  })),
  
  deleteStaff: (id) => set((state) => ({
    staff: state.staff.filter(s => s.id !== id)
  })),
}));
