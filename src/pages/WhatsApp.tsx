import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { useCRMStore } from '@/store/crmStore';
import { 
  Send, 
  Gift, 
  Sparkles, 
  PartyPopper, 
  Megaphone,
  Users,
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function WhatsApp() {
  const { customers } = useCRMStore();
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [offerDetails, setOfferDetails] = useState({ title: '', discount: '', validTill: '' });

  const customersWithBirthday = customers.filter(c => {
    if (!c.birthdate) return false;
    const today = new Date();
    const birthday = new Date(c.birthdate);
    return birthday.getMonth() === today.getMonth() && birthday.getDate() === today.getDate();
  });

  const customersWithAnniversary = customers.filter(c => {
    if (!c.anniversary) return false;
    const today = new Date();
    const anniversary = new Date(c.anniversary);
    return anniversary.getMonth() === today.getMonth() && anniversary.getDate() === today.getDate();
  });

  const toggleCustomer = (id: string) => {
    setSelectedCustomers(prev => 
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedCustomers(customers.map(c => c.id));
  };

  const clearSelection = () => {
    setSelectedCustomers([]);
  };

  const sendMessage = (message: string, recipients: typeof customers) => {
    if (recipients.length === 0) {
      toast.error('No recipients selected!');
      return;
    }
    
    recipients.forEach(customer => {
      const phone = customer.phone.replace(/\s/g, '').replace('+', '');
      const personalizedMessage = message
        .replace('{name}', customer.name)
        .replace('{points}', customer.loyaltyPoints.toString());
      
      // Open WhatsApp for each customer
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(personalizedMessage)}`, '_blank');
    });
    
    toast.success(`Message sent to ${recipients.length} customer(s)!`);
  };

  const sendOffer = () => {
    const selectedCustomersList = customers.filter(c => selectedCustomers.includes(c.id));
    const message = `🎉 *Special Offer from Textile Showroom!*\n\n` +
      `${offerDetails.title}\n\n` +
      `💰 *${offerDetails.discount}% OFF*\n\n` +
      `Valid till: ${offerDetails.validTill}\n\n` +
      `Visit us today and grab this amazing deal! 🛍️\n\n` +
      `_Show this message at the store to avail the offer._`;
    
    sendMessage(message, selectedCustomersList);
  };

  const sendBirthdayWishes = () => {
    customersWithBirthday.forEach(customer => {
      const message = `🎂 *Happy Birthday, ${customer.name}!* 🎉\n\n` +
        `Wishing you a wonderful birthday filled with joy and happiness!\n\n` +
        `🎁 As our special customer, enjoy *20% OFF* on your birthday shopping today!\n\n` +
        `Visit Textile Showroom and make your birthday even more special! ✨\n\n` +
        `_Show this message to avail your birthday discount._`;
      
      const phone = customer.phone.replace(/\s/g, '').replace('+', '');
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    });
    
    toast.success(`Birthday wishes sent to ${customersWithBirthday.length} customer(s)!`);
  };

  const sendAnniversaryWishes = () => {
    customersWithAnniversary.forEach(customer => {
      const message = `💍 *Happy Anniversary, ${customer.name}!* 💕\n\n` +
        `Congratulations on this special day!\n\n` +
        `🎁 Celebrate with *15% OFF* on couple's shopping today!\n\n` +
        `Visit Textile Showroom for the perfect anniversary outfit! ✨\n\n` +
        `_Show this message to avail your anniversary discount._`;
      
      const phone = customer.phone.replace(/\s/g, '').replace('+', '');
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    });
    
    toast.success(`Anniversary wishes sent to ${customersWithAnniversary.length} customer(s)!`);
  };

  const sendCustomBroadcast = () => {
    const selectedCustomersList = customers.filter(c => selectedCustomers.includes(c.id));
    sendMessage(customMessage, selectedCustomersList);
  };

  return (
    <div className="min-h-screen">
      <Header title="WhatsApp Marketing" subtitle="Send offers, greetings, and broadcasts" />
      
      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Customers</p>
                  <p className="text-2xl font-bold">{customers.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Birthdays Today</p>
                  <p className="text-2xl font-bold text-accent">{customersWithBirthday.length}</p>
                </div>
                <Gift className="h-8 w-8 text-accent opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Anniversaries Today</p>
                  <p className="text-2xl font-bold text-pink-500">{customersWithAnniversary.length}</p>
                </div>
                <PartyPopper className="h-8 w-8 text-pink-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selected</p>
                  <p className="text-2xl font-bold text-success">{selectedCustomers.length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="offers" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="offers" className="gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Offers</span>
            </TabsTrigger>
            <TabsTrigger value="greetings" className="gap-2">
              <Gift className="h-4 w-4" />
              <span className="hidden sm:inline">Greetings</span>
            </TabsTrigger>
            <TabsTrigger value="broadcast" className="gap-2">
              <Megaphone className="h-4 w-4" />
              <span className="hidden sm:inline">Broadcast</span>
            </TabsTrigger>
            <TabsTrigger value="customers" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Select</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="offers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  Send Promotional Offer
                </CardTitle>
                <CardDescription>Create and send special offers to your customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Offer Title</Label>
                  <Input 
                    placeholder="e.g., Diwali Sale, Summer Collection Launch"
                    value={offerDetails.title}
                    onChange={(e) => setOfferDetails({ ...offerDetails, title: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Discount %</Label>
                    <Input 
                      type="number"
                      placeholder="e.g., 25"
                      value={offerDetails.discount}
                      onChange={(e) => setOfferDetails({ ...offerDetails, discount: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Valid Till</Label>
                    <Input 
                      type="date"
                      value={offerDetails.validTill}
                      onChange={(e) => setOfferDetails({ ...offerDetails, validTill: e.target.value })}
                    />
                  </div>
                </div>
                <Button 
                  className="w-full bg-gradient-accent"
                  onClick={sendOffer}
                  disabled={selectedCustomers.length === 0}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send to {selectedCustomers.length} Customer(s)
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="greetings" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-accent" />
                    Birthday Wishes
                  </CardTitle>
                  <CardDescription>
                    {customersWithBirthday.length > 0 
                      ? `${customersWithBirthday.length} customer(s) have birthday today!`
                      : 'No birthdays today'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {customersWithBirthday.length > 0 && (
                    <div className="space-y-2">
                      {customersWithBirthday.map(c => (
                        <div key={c.id} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50">
                          <Gift className="h-4 w-4 text-accent" />
                          <span className="font-medium">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <Button 
                    className="w-full bg-gradient-accent"
                    onClick={sendBirthdayWishes}
                    disabled={customersWithBirthday.length === 0}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Birthday Wishes
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PartyPopper className="h-5 w-5 text-pink-500" />
                    Anniversary Wishes
                  </CardTitle>
                  <CardDescription>
                    {customersWithAnniversary.length > 0 
                      ? `${customersWithAnniversary.length} customer(s) have anniversary today!`
                      : 'No anniversaries today'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {customersWithAnniversary.length > 0 && (
                    <div className="space-y-2">
                      {customersWithAnniversary.map(c => (
                        <div key={c.id} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50">
                          <PartyPopper className="h-4 w-4 text-pink-500" />
                          <span className="font-medium">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <Button 
                    className="w-full bg-pink-500 hover:bg-pink-600"
                    onClick={sendAnniversaryWishes}
                    disabled={customersWithAnniversary.length === 0}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Anniversary Wishes
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="broadcast" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-primary" />
                  Custom Broadcast
                </CardTitle>
                <CardDescription>
                  Send a custom message to selected customers. Use {'{name}'} for personalization.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea 
                    placeholder="Hello {name}! We have exciting news for you..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    rows={5}
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-primary"
                  onClick={sendCustomBroadcast}
                  disabled={selectedCustomers.length === 0 || !customMessage.trim()}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Broadcast to {selectedCustomers.length} Customer(s)
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Select Recipients</CardTitle>
                <CardDescription>Choose customers to receive your messages</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" onClick={selectAll}>Select All</Button>
                  <Button variant="outline" onClick={clearSelection}>Clear Selection</Button>
                </div>
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {customers.map(customer => (
                    <div 
                      key={customer.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedCustomers.includes(customer.id) 
                          ? 'bg-primary/10 border-primary' 
                          : 'hover:bg-secondary/50'
                      }`}
                      onClick={() => toggleCustomer(customer.id)}
                    >
                      <Checkbox 
                        checked={selectedCustomers.includes(customer.id)}
                        onCheckedChange={() => toggleCustomer(customer.id)}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-sm text-muted-foreground">{customer.phone}</p>
                      </div>
                      <div className="flex gap-1">
                        {customer.birthdate && (
                          <Badge variant="outline" className="text-xs">
                            <Gift className="h-3 w-3 mr-1" />
                            {new Date(customer.birthdate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </Badge>
                        )}
                        <Badge variant="secondary" className="text-xs">
                          {customer.loyaltyPoints} pts
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
