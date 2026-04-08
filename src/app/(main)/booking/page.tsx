'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Calendar, MapPin, Users, CreditCard, 
  CheckCircle2, ChevronRight, Clock,
  ArrowLeft, ExternalLink, Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

const MOCK_BOOKINGS = [
  {
    id: 'B1001',
    hallName: 'The Grand Palace',
    location: 'Bandra West, Mumbai',
    date: '2026-06-15',
    guests: 800,
    amount: 157500,
    status: 'Confirmed',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'B1002',
    hallName: 'Emerald Garden Resort',
    location: 'Lonavala, Pune',
    date: '2026-12-24',
    guests: 500,
    amount: 89250,
    status: 'Pending',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400',
  },
];

export default function BookingPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
  const hasMounted = useHasMounted();

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-slate-900">My <span className="text-primary">Bookings</span></h1>
            <p className="text-muted-foreground">Manage your wedding hall reservations and payments</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl shadow-sm border">
            <button 
              onClick={() => setActiveTab('active')}
              className={`px-8 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'active' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-primary'}`}
            >
              Active
            </button>
            <button 
              onClick={() => setActiveTab('past')}
              className={`px-8 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'past' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-primary'}`}
            >
              Past
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === 'active' ? (
              <motion.div
                key="active"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {MOCK_BOOKINGS.map((booking) => (
                  <Card key={booking.id} className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 group rounded-3xl">
                    <div className="flex flex-col md:flex-row h-full">
                      <div className="relative w-full md:w-1/3 aspect-[4/3] md:aspect-auto overflow-hidden">
                        <Image 
                          src={booking.image} 
                          alt={booking.hallName} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-700" 
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className={`${booking.status === 'Confirmed' ? 'bg-green-500' : 'bg-yellow-500'} text-white border-none px-4 py-1.5 rounded-full font-bold shadow-lg`}>
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-8 flex-1 flex flex-col justify-between">
                        <div className="space-y-6">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <p className="text-xs font-bold text-primary uppercase tracking-widest">Booking ID: {booking.id}</p>
                              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors">{booking.hallName}</h3>
                              <div className="flex items-center text-muted-foreground">
                                <MapPin className="h-4 w-4 mr-1 text-secondary" />
                                <span className="text-sm">{booking.location}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Total Paid</p>
                              <p className="text-2xl font-bold text-primary">
                                {hasMounted ? `₹${booking.amount.toLocaleString()}` : `₹${booking.amount}`}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-6 border-y border-dashed">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-slate-100 rounded-xl">
                                <Calendar className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-bold">Event Date</p>
                                <p className="text-sm font-bold">{new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-slate-100 rounded-xl">
                                <Users className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-bold">Guests</p>
                                <p className="text-sm font-bold">{booking.guests} People</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-slate-100 rounded-xl">
                                <CreditCard className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-bold">Payment</p>
                                <p className="text-sm font-bold">Success</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-8">
                          <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-xl h-12 shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2">
                            View Details <ExternalLink className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" className="border-slate-200 hover:bg-slate-50 font-bold px-8 rounded-xl h-12 flex items-center gap-2">
                            Download Invoice <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50 font-bold px-8 rounded-xl h-12">
                            Cancel Booking
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="past"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center py-20 space-y-6"
              >
                <div className="bg-slate-100 p-8 rounded-full">
                  <Clock className="h-16 w-16 text-slate-400" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">No Past Bookings</h3>
                  <p className="text-muted-foreground max-w-md">You haven't completed any wedding hall bookings yet. Once you do, they'll appear here for your records.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-xl h-12" asChild>
                  <Link href="/">Browse Halls</Link>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}