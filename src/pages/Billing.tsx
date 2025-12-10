import { useState, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCRMStore } from '@/store/crmStore';
import { Customer, Product } from '@/types';
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingCart, 
  CreditCard, 
  Banknote,
  Smartphone,
  User,
  Printer,
  Share2,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function Billing() {
  const { 
    products, 
    customers, 
    cart, 
    selectedCustomer,
    addToCart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart,
    setSelectedCustomer,
    completeSale 
  } = useCRMStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');
  const [includeGst, setIncludeGst] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi'>('cash');
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastSale, setLastSale] = useState<any>(null);
  const billRef = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.phone.includes(customerSearch)
  );

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const gstAmount = includeGst ? subtotal * 0.18 : 0;
  const total = subtotal + gstAmount;

  const handleAddToCart = (product: Product) => {
    if (product.stock < 1) {
      toast.error('Product is out of stock!');
      return;
    }
    addToCart(product, 1);
    toast.success(`Added ${product.name} to cart`);
  };

  const handleCompleteSale = () => {
    const sale = completeSale(paymentMethod, includeGst);
    if (sale) {
      setLastSale(sale);
      setShowSuccess(true);
      toast.success('Sale completed successfully!');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    if (!lastSale) return;
    const message = `🧾 *Bill from Textile Showroom*\n\n` +
      `Customer: ${lastSale.customerName || 'Walk-in'}\n` +
      `Date: ${lastSale.date}\n\n` +
      `*Items:*\n` +
      lastSale.items.map((item: any) => `• ${item.productName} x${item.quantity} - ₹${item.total.toLocaleString()}`).join('\n') +
      `\n\n` +
      `Subtotal: ₹${lastSale.subtotal.toLocaleString()}\n` +
      `GST (18%): ₹${lastSale.gst.toLocaleString()}\n` +
      `*Total: ₹${lastSale.totalAmount.toLocaleString()}*\n\n` +
      `Thank you for shopping with us! 🙏`;
    
    const phoneNumber = selectedCustomer?.phone?.replace(/\s/g, '').replace('+', '') || '';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen">
      <Header title="Billing / POS" subtitle="Create and manage sales" />
      
      <div className="p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Products Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products by name or SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 max-h-[calc(100vh-240px)] overflow-y-auto pr-2">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="rounded-xl border bg-card p-4 cursor-pointer hover:border-primary/50 hover:shadow-md transition-all"
                  onClick={() => handleAddToCart(product)}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.sku}</p>
                      <div className="flex gap-1">
                        <Badge variant="outline" className="text-xs">{product.category}</Badge>
                        <Badge variant="outline" className="text-xs">{product.size}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">₹{product.price.toLocaleString()}</p>
                      <Badge variant={product.stock < 5 ? 'destructive' : 'secondary'} className="text-xs">
                        {product.stock} left
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Cart Section */}
          <div className="space-y-4" ref={billRef}>
            <div className="rounded-xl border bg-card p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Current Bill
                </h2>
                {cart.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive">
                    Clear All
                  </Button>
                )}
              </div>
              
              {/* Customer Selection */}
              <div className="space-y-2">
                <Label className="text-sm">Customer (Optional)</Label>
                {selectedCustomer ? (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      <span className="font-medium">{selectedCustomer.name}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedCustomer(null)}>
                      Change
                    </Button>
                  </div>
                ) : (
                  <Select onValueChange={(id) => setSelectedCustomer(customers.find(c => c.id === id) || null)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <div className="px-2 pb-2">
                        <Input 
                          placeholder="Search..." 
                          value={customerSearch}
                          onChange={(e) => setCustomerSearch(e.target.value)}
                          className="h-8"
                        />
                      </div>
                      {filteredCustomers.map(c => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name} - {c.phone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              
              {/* Cart Items */}
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No items in cart</p>
                    <p className="text-sm">Click on products to add</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-1">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">₹{item.price.toLocaleString()} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => item.quantity > 1 ? updateCartQuantity(item.productId, item.quantity - 1) : removeFromCart(item.productId)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => removeFromCart(item.productId)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {/* GST Toggle */}
              <div className="flex items-center justify-between pt-2 border-t">
                <Label htmlFor="gst" className="text-sm font-medium">Include GST (18%)</Label>
                <Checkbox 
                  id="gst" 
                  checked={includeGst} 
                  onCheckedChange={(checked) => setIncludeGst(checked as boolean)}
                />
              </div>
              
              {/* Totals */}
              <div className="space-y-2 pt-2 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                {includeGst && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span>₹{gstAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">₹{total.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Payment Method */}
              <div className="space-y-2">
                <Label className="text-sm">Payment Method</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'cash', label: 'Cash', icon: Banknote },
                    { value: 'card', label: 'Card', icon: CreditCard },
                    { value: 'upi', label: 'UPI', icon: Smartphone },
                  ].map(method => (
                    <Button
                      key={method.value}
                      variant={paymentMethod === method.value ? 'default' : 'outline'}
                      className={paymentMethod === method.value ? 'bg-gradient-primary' : ''}
                      onClick={() => setPaymentMethod(method.value as any)}
                    >
                      <method.icon className="h-4 w-4 mr-1" />
                      {method.label}
                    </Button>
                  ))}
                </div>
              </div>
              
              {/* Complete Sale Button */}
              <Button 
                className="w-full bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold h-12 text-lg"
                disabled={cart.length === 0}
                onClick={handleCompleteSale}
              >
                Complete Sale - ₹{total.toLocaleString()}
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-success">
              <CheckCircle className="h-6 w-6" />
              Sale Completed!
            </DialogTitle>
            <DialogDescription>
              Transaction has been recorded successfully.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-secondary/50 p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bill ID</span>
                <span className="font-mono">#{lastSale?.id?.slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer</span>
                <span>{lastSale?.customerName || 'Walk-in'}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total Paid</span>
                <span className="text-primary">₹{lastSale?.totalAmount?.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button className="flex-1 bg-success hover:bg-success/90" onClick={handleShareWhatsApp}>
                <Share2 className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </div>
            <Button variant="ghost" className="w-full" onClick={() => setShowSuccess(false)}>
              Start New Sale
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
