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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCRMStore } from '@/store/crmStore';
import { Staff } from '@/types';
import { Plus, Search, Edit2, Trash2, Shield, User, UserCog } from 'lucide-react';
import { toast } from 'sonner';

const roleIcons = {
  admin: Shield,
  manager: UserCog,
  staff: User,
};

const roleBadgeVariants = {
  admin: 'bg-primary text-primary-foreground',
  manager: 'bg-accent text-accent-foreground',
  staff: 'bg-secondary text-secondary-foreground',
};

export default function StaffPage() {
  const { staff, addStaff, updateStaff, deleteStaff } = useCRMStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: 'staff' as 'admin' | 'manager' | 'staff',
  });

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone.includes(searchTerm) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStaff) {
      updateStaff(editingStaff.id, formData);
      toast.success('Staff member updated!');
    } else {
      addStaff(formData);
      toast.success('Staff member added!');
    }
    setIsDialogOpen(false);
    setEditingStaff(null);
    setFormData({ name: '', phone: '', email: '', role: 'staff' });
  };

  const handleEdit = (staffMember: Staff) => {
    setEditingStaff(staffMember);
    setFormData({
      name: staffMember.name,
      phone: staffMember.phone,
      email: staffMember.email,
      role: staffMember.role,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteStaff(id);
    toast.success('Staff member removed!');
  };

  const columns = [
    { 
      key: 'name' as const, 
      header: 'Staff Member',
      render: (s: Staff) => {
        const RoleIcon = roleIcons[s.role];
        return (
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <RoleIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="text-sm text-muted-foreground">{s.email}</p>
            </div>
          </div>
        );
      }
    },
    { key: 'phone' as const, header: 'Phone' },
    { 
      key: 'role' as const, 
      header: 'Role',
      render: (s: Staff) => (
        <Badge className={`${roleBadgeVariants[s.role]} capitalize`}>
          {s.role}
        </Badge>
      )
    },
    { 
      key: 'joinedDate' as const, 
      header: 'Joined',
      render: (s: Staff) => new Date(s.joinedDate).toLocaleDateString()
    },
    { 
      key: 'actions' as const, 
      header: 'Actions',
      render: (s: Staff) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => handleEdit(s)}>
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)} className="text-destructive hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Staff Management" subtitle="Manage your team members" />
      
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          {(['admin', 'manager', 'staff'] as const).map(role => {
            const count = staff.filter(s => s.role === role).length;
            const RoleIcon = roleIcons[role];
            return (
              <div key={role} className="rounded-xl border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground capitalize">{role}s</p>
                    <p className="text-2xl font-bold">{count}</p>
                  </div>
                  <RoleIcon className="h-8 w-8 text-primary opacity-50" />
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full sm:w-80"
            />
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              setEditingStaff(null);
              setFormData({ name: '', phone: '', email: '', role: 'staff' });
            }
          }}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                Add Staff
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>{editingStaff ? 'Edit Staff Member' : 'Add New Staff'}</DialogTitle>
                <DialogDescription>
                  {editingStaff ? 'Update staff information' : 'Enter staff details to add them to your team.'}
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
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v as any })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button type="button" variant="outline" className="flex-1" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 bg-gradient-primary">
                    {editingStaff ? 'Update' : 'Add Staff'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        {/* Staff Table */}
        <DataTable 
          data={filteredStaff} 
          columns={columns}
          emptyMessage="No staff members found"
        />
      </div>
    </div>
  );
}
