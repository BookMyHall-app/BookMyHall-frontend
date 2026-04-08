'use client';

import { 
  Users, Search, Filter, Calendar as CalendarIcon, 
  CheckCircle2, XCircle, Eye, MoreHorizontal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';
import OwnerLayout from '@/components/owner/owner-layout';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const ALL_BOOKINGS = [
  {
    id: 'B2001',
    user: 'Amit Sharma',
    hall: 'The Grand Palace',
    date: '2026-06-15',
    amount: '₹1,57,500',
    status: 'Confirmed',
    email: 'amit@example.com',
    phone: '+91 98765 43210'
  },
  {
    id: 'B2002',
    user: 'Sneha Patel',
    hall: 'The Grand Palace',
    date: '2026-12-24',
    amount: '₹1,57,500',
    status: 'Pending',
    email: 'sneha@example.com',
    phone: '+91 98765 43211'
  },
  {
    id: 'B2003',
    user: 'Rahul Varma',
    hall: 'Skyline Banquet',
    date: '2026-01-10',
    amount: '₹1,26,000',
    status: 'Cancelled',
    email: 'rahul@example.com',
    phone: '+91 98765 43212'
  },
  {
    id: 'B2004',
    user: 'Priya Singh',
    hall: 'Emerald Garden',
    date: '2026-08-20',
    amount: '₹89,250',
    status: 'Confirmed',
    email: 'priya@example.com',
    phone: '+91 98765 43213'
  },
  {
    id: 'B2005',
    user: 'Vikram Mehta',
    hall: 'The Grand Palace',
    date: '2026-11-05',
    amount: '₹1,57,500',
    status: 'Pending',
    email: 'vikram@example.com',
    phone: '+91 98765 43214'
  }
];

export default function BookingsPage() {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = ALL_BOOKINGS.filter(booking => {
    const matchesStatus = filterStatus === 'All' || booking.status === filterStatus;
    const matchesSearch = booking.user.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          booking.hall.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <OwnerLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-slate-900">Manage <span className="text-primary">Bookings</span></h1>
            <p className="text-muted-foreground">View and manage all your venue reservations.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl border-slate-200 font-bold">
              Export CSV
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
          <CardHeader className="p-8 border-b border-slate-50 bg-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by name, hall or ID..." 
                  className="pl-10 h-12 rounded-xl bg-slate-50 border-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0">
                {['All', 'Confirmed', 'Pending', 'Cancelled'].map((status) => (
                  <Button
                    key={status}
                    variant={filterStatus === status ? 'default' : 'ghost'}
                    onClick={() => setFilterStatus(status)}
                    className={cn(
                      "rounded-xl font-bold h-10 px-6",
                      filterStatus === status ? "bg-primary text-white" : "text-slate-500"
                    )}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-xs font-bold uppercase tracking-widest border-b border-slate-50">
                    <th className="px-8 py-5">Customer</th>
                    <th className="px-8 py-5">Venue</th>
                    <th className="px-8 py-5">Date</th>
                    <th className="px-8 py-5">Amount</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredBookings.map((booking, idx) => (
                    <motion.tr 
                      key={booking.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            {booking.user.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{booking.user}</p>
                            <p className="text-xs text-muted-foreground font-medium">{booking.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <p className="font-bold text-slate-700">{booking.hall}</p>
                        <p className="text-xs text-muted-foreground font-medium">ID: {booking.id}</p>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-slate-600">
                          <CalendarIcon className="h-4 w-4 text-primary" />
                          <span className="text-sm font-bold">{booking.date}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <p className="font-bold text-primary">{booking.amount}</p>
                      </td>
                      <td className="px-8 py-5">
                        <Badge className={`${
                          booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 
                          booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-red-100 text-red-700'
                        } border-none font-bold px-4 py-1.5 rounded-full`}>
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {booking.status === 'Pending' && (
                            <>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-slate-400 hover:text-green-600 hover:bg-green-50 transition-colors">
                                <CheckCircle2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-slate-400">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 rounded-xl p-2 shadow-2xl border-none">
                              <DropdownMenuItem className="font-bold rounded-lg py-2.5">Message User</DropdownMenuItem>
                              <DropdownMenuItem className="font-bold rounded-lg py-2.5">Edit Booking</DropdownMenuItem>
                              <DropdownMenuItem className="font-bold rounded-lg py-2.5 text-red-600">Cancel Booking</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredBookings.length === 0 && (
              <div className="p-20 text-center space-y-4">
                <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto">
                  <Search className="h-8 w-8 text-slate-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-slate-900">No bookings found</p>
                  <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </OwnerLayout>
  );
}
