'use client';

import { 
  TrendingUp, Users, Plus, MoreHorizontal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { motion } from 'framer-motion';
import OwnerLayout from '@/components/owner/owner-layout';
import { useAuthStore } from '@/lib/store/use-auth-store';
import { useState, useEffect } from 'react';
import api from '@/lib/api';

const STATS = [
  {
    title: 'Total Earnings',
    value: '₹12.5L',
    change: '+15%',
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-100',
  },
  {
    title: 'Active Bookings',
    value: '24',
    change: '+5',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
  },
  {
    title: 'Profile Visits',
    value: '1.2K',
    change: '+12%',
    icon: Users,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    title: 'Total Halls',
    value: '3',
    change: '0',
    icon: TrendingUp,
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
];

const RECENT_BOOKINGS = [
  {
    id: 'B2001',
    user: 'Amit Sharma',
    hall: 'The Grand Palace',
    date: '15 June 2026',
    amount: '₹1,57,500',
    status: 'Confirmed',
  },
  {
    id: 'B2002',
    user: 'Sneha Patel',
    hall: 'The Grand Palace',
    date: '24 Dec 2026',
    amount: '₹1,57,500',
    status: 'Pending',
  },
  {
    id: 'B2003',
    user: 'Rahul Varma',
    hall: 'Skyline Banquet',
    date: '10 Jan 2026',
    amount: '₹1,26,000',
    status: 'Cancelled',
  },
];

export default function OwnerDashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState(STATS);
  const [bookings, setBookings] = useState(RECENT_BOOKINGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          api.get('owner/stats'),
          api.get('owner/recent-bookings')
        ]);
        
        // Map backend stats to our UI format if needed
        if (statsRes.data) {
          const newStats = STATS.map(s => {
            const val = statsRes.data[s.title.toLowerCase().replace(' ', '_')];
            return val ? { ...s, value: val } : s;
          });
          setStats(newStats);
        }
        
        if (bookingsRes.data) {
          setBookings(bookingsRes.data);
        }
      } catch (error) {
        console.error('Fetch dashboard data error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <OwnerLayout>
      <div className="space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-slate-900">Welcome Back, <span className="text-primary">{user?.name || 'Owner'}</span></h1>
            <p className="text-muted-foreground">Here's what's happening with your venues today.</p>
          </div>
          {user?.isVerified && (
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2" asChild>
              <Link href="/owner/add-hall">
                <Plus className="h-5 w-5" /> Add New Hall
              </Link>
            </Button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-3xl overflow-hidden group">
                <CardContent className="p-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className={`p-4 rounded-2xl ${stat.bg}`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-bold">
                      <TrendingUp className="h-3 w-3 mr-1" /> {stat.change}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Bookings & Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-xl rounded-3xl overflow-hidden">
            <CardHeader className="p-8 pb-0">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-bold">Recent Bookings</CardTitle>
                  <CardDescription>A list of recent hall reservations</CardDescription>
                </div>
                <Button variant="ghost" className="text-primary font-bold" asChild>
                  <Link href="/owner/bookings">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {bookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{booking.user}</p>
                        <p className="text-xs text-muted-foreground font-medium">{booking.hall} • {booking.date}</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <div>
                        <p className="font-bold text-primary">{booking.amount}</p>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">ID: {booking.id}</p>
                      </div>
                      <Badge className={`${
                        booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 
                        booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'
                      } border-none font-bold px-4 py-1.5 rounded-full`}>
                        {booking.status}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 rounded-xl p-2 shadow-2xl border-none">
                          <DropdownMenuItem className="font-bold rounded-lg py-2.5">Confirm Booking</DropdownMenuItem>
                          <DropdownMenuItem className="font-bold rounded-lg py-2.5">Message User</DropdownMenuItem>
                          <DropdownMenuItem className="font-bold rounded-lg py-2.5 text-red-600">Cancel Booking</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-slate-900 text-white">
            <CardHeader className="p-8">
              <CardTitle className="text-2xl font-bold">Earnings Insight</CardTitle>
              <CardDescription className="text-slate-400">Monthly overview of your revenue</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="h-48 w-full bg-slate-800 rounded-2xl relative overflow-hidden">
                <div className="absolute inset-0 flex items-end justify-between px-6 pb-4">
                  {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 1 }}
                      className="w-4 bg-primary rounded-t-lg"
                    />
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full" />
                    <span className="text-sm font-bold text-slate-300">Revenue</span>
                  </div>
                  <span className="font-bold">₹8.4L</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-secondary rounded-full" />
                    <span className="text-sm font-bold text-slate-300">Commission</span>
                  </div>
                  <span className="font-bold">₹1.2L</span>
                </div>
              </div>

              <Button className="w-full h-14 bg-white text-slate-900 hover:bg-slate-100 font-bold text-lg rounded-2xl shadow-xl">
                Download Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </OwnerLayout>
  );
}
