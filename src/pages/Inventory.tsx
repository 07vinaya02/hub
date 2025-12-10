import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCRMStore } from '@/store/crmStore';
import { Product } from '@/types';
import { Search, Package, AlertTriangle, Plus, Minus, TrendingUp, TrendingDown } from 'lucide-react';
import { toast } from 'sonner';

export default function Inventory() {
  const { products, updateStock } = useCRMStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [stockAdjustment, setStockAdjustment] = useState(0);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (stockFilter === 'low') return matchesSearch && p.stock < 5;
    if (stockFilter === 'out') return matchesSearch && p.stock === 0;
    if (stockFilter === 'ok') return matchesSearch && p.stock >= 5;
    return matchesSearch;
  });

  const lowStockCount = products.filter(p => p.stock < 5 && p.stock > 0).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  const handleStockUpdate = () => {
    if (!selectedProduct || stockAdjustment === 0) return;
    updateStock(selectedProduct.id, stockAdjustment);
    toast.success(`Stock ${stockAdjustment > 0 ? 'added' : 'reduced'} successfully!`);
    setSelectedProduct(null);
    setStockAdjustment(0);
  };

  const columns = [
    { 
      key: 'name' as const, 
      header: 'Product',
      render: (product: Product) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
            <Package className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <p className="font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.sku}</p>
          </div>
        </div>
      )
    },
    { key: 'category' as const, header: 'Category' },
    { 
      key: 'size' as const, 
      header: 'Size/Color',
      render: (product: Product) => (
        <div className="flex gap-1">
          <Badge variant="outline">{product.size}</Badge>
          <Badge variant="outline">{product.color}</Badge>
        </div>
      )
    },
    { 
      key: 'price' as const, 
      header: 'Price',
      render: (product: Product) => (
        <span className="font-semibold">₹{product.price.toLocaleString()}</span>
      )
    },
    { 
      key: 'stock' as const, 
      header: 'Stock Level',
      render: (product: Product) => (
        <div className="flex items-center gap-2">
          {product.stock === 0 ? (
            <Badge variant="destructive">Out of Stock</Badge>
          ) : product.stock < 5 ? (
            <Badge variant="destructive" className="bg-warning hover:bg-warning">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Low: {product.stock}
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-success/10 text-success">
              {product.stock} units
            </Badge>
          )}
        </div>
      )
    },
    { 
      key: 'value' as const, 
      header: 'Stock Value',
      render: (product: Product) => (
        <span className="font-medium">₹{(product.price * product.stock).toLocaleString()}</span>
      )
    },
    { 
      key: 'actions' as const, 
      header: 'Adjust',
      render: (product: Product) => (
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setSelectedProduct(product)}
        >
          Update Stock
        </Button>
      )
    },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Inventory" subtitle="Track and manage your stock levels" />
      
      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-primary opacity-50" />
            </div>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-2xl font-bold text-warning">{lowStockCount}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-warning opacity-50" />
            </div>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-destructive">{outOfStockCount}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive opacity-50" />
            </div>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Stock Value</p>
                <p className="text-2xl font-bold text-primary">₹{totalValue.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary opacity-50" />
            </div>
          </div>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={stockFilter} onValueChange={setStockFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by stock" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Products</SelectItem>
              <SelectItem value="low">Low Stock (&lt;5)</SelectItem>
              <SelectItem value="out">Out of Stock</SelectItem>
              <SelectItem value="ok">In Stock (≥5)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {/* Inventory Table */}
        <DataTable 
          data={filteredProducts} 
          columns={columns}
          emptyMessage="No products found"
        />
      </div>
      
      {/* Stock Adjustment Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Adjust Stock</DialogTitle>
            <DialogDescription>
              Update stock quantity for {selectedProduct?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">Current Stock</p>
              <p className="text-2xl font-bold">{selectedProduct?.stock} units</p>
            </div>
            <div className="space-y-2">
              <Label>Adjustment</Label>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => setStockAdjustment(prev => prev - 1)}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input 
                  type="number" 
                  value={stockAdjustment}
                  onChange={(e) => setStockAdjustment(Number(e.target.value))}
                  className="text-center text-lg font-bold"
                />
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => setStockAdjustment(prev => prev + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                New stock will be: {(selectedProduct?.stock || 0) + stockAdjustment} units
              </p>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setSelectedProduct(null)}>
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-primary"
                onClick={handleStockUpdate}
                disabled={stockAdjustment === 0}
              >
                Update Stock
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
