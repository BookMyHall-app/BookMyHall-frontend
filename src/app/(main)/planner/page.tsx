'use client';

import { useState, useEffect } from 'react';
import { 
  Sparkles, Package, Calculator, 
  MessageSquare, Users, TrendingUp,
  Plus, Send, User, Bot, CheckCircle2,
  PieChart, DollarSign, ListTodo, Building2, ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { motion, AnimatePresence } from 'framer-motion';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

export default function PlannerPage() {
  const [messages, setMessages] = useState([
    { role: 'bot', content: "Hello! I'm your BookMyHall AI assistant. Tell me about your dream wedding and I'll help you find the perfect venue!" },
  ]);
  const [inputValue, setInputValue] = useState('');
  const hasMounted = useHasMounted();

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { role: 'user', content: inputValue }]);
    setInputValue('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', content: "Based on your preference for a beach wedding with 500 guests, I recommend checking out 'Ocean View Pavilion' and 'Emerald Garden Resort'. Would you like me to compare their pricing for you?" }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container px-4 max-w-6xl">
        <div className="space-y-4 mb-12">
          <h1 className="text-4xl font-bold text-slate-900">Wedding <span className="text-primary">Planner</span></h1>
          <p className="text-muted-foreground text-lg">Your all-in-one toolkit for the perfect wedding.</p>
        </div>

        {hasMounted ? (
          <Tabs defaultValue="ai" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border w-full justify-start overflow-x-auto h-auto">
            <TabsTrigger value="ai" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              <Sparkles className="h-4 w-4" /> AI Recommendation
            </TabsTrigger>
            <TabsTrigger value="packages" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              <Package className="h-4 w-4" /> Packages
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              <Calculator className="h-4 w-4" /> Budget Tracker
            </TabsTrigger>
            <TabsTrigger value="guests" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              <Users className="h-4 w-4" /> Guest List
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              <MessageSquare className="h-4 w-4" /> Chat
            </TabsTrigger>
          </TabsList>

          {/* AI Recommendation UI */}
          <TabsContent value="ai" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 border-none shadow-xl rounded-3xl overflow-hidden h-[600px] flex flex-col bg-white">
                <CardHeader className="bg-primary p-6 text-white">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">AI Assistant</CardTitle>
                      <p className="text-xs opacity-80">Powered by BookMyHall Intelligence</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                  <AnimatePresence>
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                          <Avatar className="h-8 w-8 mt-1">
                            <AvatarFallback className={msg.role === 'user' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}>
                              {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                            msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'
                          }`}>
                            {msg.content}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex gap-2 w-full bg-slate-100 p-2 rounded-2xl border">
                    <Input 
                      placeholder="Type your requirements..." 
                      className="flex-1 border-none bg-transparent focus-visible:ring-0 h-11"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button 
                      size="icon" 
                      className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg"
                      onClick={handleSendMessage}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>

              <div className="space-y-6">
                <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-slate-900 text-white">
                  <CardHeader className="p-6">
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-secondary" /> Smart Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 space-y-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                      <p className="text-xs font-bold text-secondary uppercase mb-1">Top Match</p>
                      <p className="font-bold group-hover:text-primary transition-colors">The Grand Palace</p>
                      <p className="text-xs text-slate-400 mt-1">Matches 95% of your needs</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                      <p className="text-xs font-bold text-secondary uppercase mb-1">Value Match</p>
                      <p className="font-bold">Emerald Garden</p>
                      <p className="text-xs text-slate-400 mt-1">Matches 82% of your needs</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Budget Tracker UI */}
          <TabsContent value="budget">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="md:col-span-1 border-none shadow-xl rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-bold">Total Budget</CardTitle>
                  <CardDescription>Manage your wedding expenses</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Spent</p>
                    <p className="text-5xl font-bold text-primary">₹5.2L</p>
                    <p className="text-sm font-medium text-slate-400">out of ₹15L</p>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[35%]" />
                  </div>
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg">
                    Edit Budget
                  </Button>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 border-none shadow-xl rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-8 pb-0 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold">Expense Breakdown</CardTitle>
                    <CardDescription>Detailed view of your spending</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl font-bold">
                    <Plus className="h-4 w-4 mr-1" /> Add Expense
                  </Button>
                </CardHeader>
                <CardContent className="p-8 space-y-4">
                  {[
                    { category: 'Venue Rental', spent: '₹1.5L', total: '₹2L', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-100' },
                    { category: 'Catering', spent: '₹2.5L', total: '₹5L', icon: Package, color: 'text-orange-600', bg: 'bg-orange-100' },
                    { category: 'Decor', spent: '₹1.2L', total: '₹3L', icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-100' },
                  ].map((item) => (
                    <div key={item.category} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group hover:bg-slate-100 transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${item.bg}`}>
                          <item.icon className={`h-5 w-5 ${item.color}`} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{item.category}</p>
                          <p className="text-xs text-muted-foreground">{item.spent} of {item.total}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold text-slate-900">{Math.round((parseInt(item.spent.replace(/\D/g,'')) / parseInt(item.total.replace(/\D/g,''))) * 100)}%</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Guest List Placeholder */}
          <TabsContent value="guests">
            <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
              <CardContent className="p-20 flex flex-col items-center justify-center space-y-6 text-center">
                <div className="bg-primary/10 p-8 rounded-full">
                  <Users className="h-16 w-16 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Guest Management</h3>
                  <p className="text-muted-foreground max-w-md">Import your contacts, track RSVPs, and manage seating arrangements all in one place.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg">
                  Start Adding Guests
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Chat Placeholder */}
          <TabsContent value="chat">
            <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
              <CardContent className="p-20 flex flex-col items-center justify-center space-y-6 text-center">
                <div className="bg-primary/10 p-8 rounded-full">
                  <MessageSquare className="h-16 w-16 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Direct Messaging</h3>
                  <p className="text-muted-foreground max-w-md">Chat directly with hall owners to discuss pricing, availability, and customizations.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg">
                  Open Messenger
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Packages Placeholder */}
          <TabsContent value="packages">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Silver Package', price: '₹2.5L', features: ['Venue Rental', 'Basic Decor', 'Standard Menu'], popular: false },
                { name: 'Gold Package', price: '₹4.5L', features: ['Venue Rental', 'Premium Decor', 'Luxury Menu', 'Photography'], popular: true },
                { name: 'Diamond Package', price: '₹8L', features: ['Full Venue Access', 'Elite Decor', 'Multi-cuisine Menu', 'Full Media Team', 'Bridal Suite'], popular: false },
              ].map((pkg) => (
                <Card key={pkg.name} className={`border-none shadow-xl rounded-3xl overflow-hidden transition-all duration-300 hover:scale-105 ${pkg.popular ? 'ring-2 ring-primary scale-105' : ''}`}>
                  <CardHeader className={`p-8 ${pkg.popular ? 'bg-primary text-white' : 'bg-slate-900 text-white'}`}>
                    {pkg.popular && <Badge className="bg-white text-primary mb-2 border-none font-bold">Most Popular</Badge>}
                    <CardTitle className="text-2xl font-bold">{pkg.name}</CardTitle>
                    <p className="text-3xl font-bold mt-2">{pkg.price}</p>
                  </CardHeader>
                  <CardContent className="p-8 space-y-4">
                    <ul className="space-y-3">
                      {pkg.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-green-500" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Button className={`w-full h-12 font-bold rounded-xl mt-6 ${pkg.popular ? 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-900/20'}`}>
                      Select Package
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        ) : (
          <div className="h-[600px] bg-white rounded-3xl animate-pulse" />
        )}
      </div>
    </div>
  );
}