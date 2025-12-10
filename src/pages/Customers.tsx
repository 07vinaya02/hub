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
  DialogTrigger,
} from '@/components/ui/dialog';
import { useCRMStore } from '@/store/crmStore';
import { Customer } from '@/types';
import { Plus, Search, Gift, Phone, Mail, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Customers() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCRMStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    birthdate: '',
    anniversary: '',
  });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, formData);
      toast.success('Customer updated successfully!');
    } else {
      addCustomer(formData);
      toast.success('Customer added successfully!');
    }
    setIsDialogOpen(false);
    setEditingCustomer(null);
    setFormData({ name: '', phone: '', email: '', birthdate: '', anniversary: '' });
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      birthdate: customer.birthdate || '',
      anniversary: customer.anniversary || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteCustomer(id);
    toast.success('Customer deleted successfully!');
  };

  const columns = [
    { 
      key: 'name' as const, 
      header: 'Customer',
      render: (customer: Customer) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">
              {customer.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium">{customer.name}</p>
            <p className="text-sm text-muted-foreground">{customer.email}</p>
          </div>
        </div>
      )
    },
    { 
      key: 'phone' as const, 
      header: 'Phone',
      render: (customer: Customer) => (
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-muted-foreground" />
          {customer.phone}
        </div>
      )
    },
    { 
      key: 'loyaltyPoints' as const, 
      header: 'Loyalty Points',
      render: (customer: Customer) => (
        <Badge variant="secondary" className="font-semibold">
          <Gift className="h-3 w-3 mr-1" />
          {customer.loyaltyPoints}
        </Badge>
      )
    },
    { 
      key: 'totalPurchases' as const, 
      header: 'Total Purchases',
      render: (customer: Customer) => (
        <span className="font-semibold text-primary">₹{customer.totalPurchases.toLocaleString()}</span>
      )
    },
    { 
      key: 'actions' as const, 
      header: 'Actions',
      render: (customer: Customer) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => handleEdit(customer)}>
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(customer.id)} className="text-destructive hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Customers" subtitle="Manage your customer database" />
      
      <div className="p-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full sm:w-80"
            />
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              setEditingCustomer(null);
              setFormData({ name: '', phone: '', email: '', birthdate: '', anniversary: '' });
            }
          }}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
                <DialogDescription>
                  {editingCustomer ? 'Update customer information' : 'Enter customer details to add them to your database.'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={formData.name} 
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    value={formData.phone} 
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    value={formData.email} 
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="birthdate">Birthday</Label>
                    <Input 
                      id="birthdate" 
                      type="date"
                      value={formData.birthdate} 
                      onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="anniversary">Anniversary</Label>
                    <Input 
                      id="anniversary" 
                      type="date"
                      value={formData.anniversary} 
                      onChange={(e) => setFormData({ ...formData, anniversary: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button type="button" variant="outline" className="flex-1" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 bg-gradient-primary">
                    {editingCustomer ? 'Update' : 'Add Customer'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        {/* Customers Table */}
        <DataTable 
          data={filteredCustomers} 
          columns={columns}
          emptyMessage="No customers found"
        />
      </div>
    </div>
  );
}
