import { Header } from '@/components/layout/Header';
import { StatCard } from '@/components/ui/stat-card';
import { DataTable } from '@/components/ui/data-table';
import { useCRMStore } from '@/store/crmStore';
import { 
  IndianRupee, 
  Users, 
  ShoppingBag, 
  AlertTriangle,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { Badge } from '@/components/ui/badge';

const salesTrendData = [
  { date: 'Mon', sales: 12500 },
  { date: 'Tue', sales: 18200 },
  { date: 'Wed', sales: 15800 },
  { date: 'Thu', sales: 22400 },
  { date: 'Fri', sales: 28900 },
  { date: 'Sat', sales: 35600 },
  { date: 'Sun', sales: 19200 },
];

const categoryData = [
  { name: 'Sarees', value: 45 },
  { name: 'Kurtis', value: 28 },
  { name: 'Lehengas', value: 15 },
  { name: 'Salwar', value: 12 },
];

export default function Dashboard() {
  const { customers, products, sales } = useCRMStore();
  
  const todaySales = sales
    .filter(s => s.date === new Date().toISOString().split('T')[0])
    .reduce((sum, s) => sum + s.totalAmount, 0);
  
  const monthSales = sales.reduce((sum, s) => sum + s.totalAmount, 0);
  const lowStockItems = products.filter(p => p.stock < 5).length;

  const recentSalesColumns = [
    { 
      key: 'customerName' as const, 
      header: 'Customer',
      render: (sale: typeof sales[0]) => (
        <span className="font-medium">{sale.customerName || 'Walk-in'}</span>
      )
    },
    { 
      key: 'items' as const, 
      header: 'Items',
      render: (sale: typeof sales[0]) => sale.items.length
    },
    { 
      key: 'totalAmount' as const, 
      header: 'Amount',
      render: (sale: typeof sales[0]) => (
        <span className="font-semibold text-primary">₹{sale.totalAmount.toLocaleString()}</span>
      )
    },
    { 
      key: 'paymentMethod' as const, 
      header: 'Payment',
      render: (sale: typeof sales[0]) => (
        <Badge variant="secondary" className="capitalize">
          {sale.paymentMethod}
        </Badge>
      )
    },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Dashboard" subtitle="Welcome back, Amit! Here's what's happening today." />
      
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Today's Sales"
            value={`₹${todaySales.toLocaleString()}`}
            icon={IndianRupee}
            trend={{ value: 12, isPositive: true }}
            variant="primary"
          />
          <StatCard
            title="Monthly Revenue"
            value={`₹${monthSales.toLocaleString()}`}
            icon={TrendingUp}
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Total Customers"
            value={customers.length}
            icon={Users}
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Low Stock Alerts"
            value={lowStockItems}
            icon={AlertTriangle}
            variant="warning"
          />
        </div>
        
        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sales Trend Chart */}
          <div className="lg:col-span-2 rounded-xl border bg-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold">Sales Trend</h3>
                <p className="text-sm text-muted-foreground">This week's performance</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Last 7 days
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={salesTrendData}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 89%, 36%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(234, 89%, 36%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="date" stroke="hsl(220, 9%, 46%)" fontSize={12} />
                <YAxis stroke="hsl(220, 9%, 46%)" fontSize={12} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(0, 0%, 100%)', 
                    border: '1px solid hsl(220, 13%, 91%)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Sales']}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="hsl(234, 89%, 36%)" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#salesGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Category Distribution */}
          <div className="rounded-xl border bg-card p-6">
            <div className="mb-6">
              <h3 className="font-display text-lg font-semibold">Top Categories</h3>
              <p className="text-sm text-muted-foreground">Sales by product type</p>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={false} />
                <XAxis type="number" stroke="hsl(220, 9%, 46%)" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="hsl(220, 9%, 46%)" fontSize={12} width={70} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(0, 0%, 100%)', 
                    border: '1px solid hsl(220, 13%, 91%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value} items`, 'Sold']}
                />
                <Bar 
                  dataKey="value" 
                  fill="hsl(38, 92%, 50%)" 
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Recent Sales & Top Products */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Sales */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Recent Sales</h3>
              <a href="/billing" className="text-sm font-medium text-primary hover:underline">
                View all →
              </a>
            </div>
            <DataTable 
              data={sales.slice(0, 5)} 
              columns={recentSalesColumns}
              emptyMessage="No recent sales"
            />
          </div>
          
          {/* Low Stock Alerts */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Low Stock Alerts</h3>
              <a href="/inventory" className="text-sm font-medium text-primary hover:underline">
                View inventory →
              </a>
            </div>
            <div className="rounded-xl border bg-card divide-y">
              {products.filter(p => p.stock < 5).length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  All items are well-stocked!
                </div>
              ) : (
                products.filter(p => p.stock < 5).map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                        <ShoppingBag className="h-5 w-5 text-warning" />
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                      </div>
                    </div>
                    <Badge variant="destructive" className="font-semibold">
                      {product.stock} left
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
