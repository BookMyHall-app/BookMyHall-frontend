'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Hall, User 
} from '@/lib/store/use-auth-store';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, ShieldCheck, Users, 
  CheckCircle2, XCircle, Eye, TrendingUp, Clock
} from 'lucide-react';
import Image from 'next/image';
import api from '@/lib/api';

export default function AdminDashboard() {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [owners, setOwners] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [hallsRes, usersRes] = await Promise.all([
        api.get('admin/halls'),
        api.get('admin/users?role=owner')
      ]);
      setHalls(hallsRes.data);
      setOwners(usersRes.data);
    } catch (error) {
      console.error('Fetch admin data error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApproveHall = async (hall: Hall) => {
    try {
      await api.patch(`admin/halls/${hall.id}/status`, { status: 'approved' });
      toast.success('Hall approved successfully!');
      fetchData();
    } catch (error) {
      console.error('Approve hall error:', error);
    }
  };

  const handleRejectHall = async (hall: Hall) => {
    try {
      await api.patch(`admin/halls/${hall.id}/status`, { status: 'rejected' });
      toast.error('Hall rejected.');
      fetchData();
    } catch (error) {
      console.error('Reject hall error:', error);
    }
  };

  const handleVerifyOwner = async (owner: User) => {
    try {
      await api.patch(`admin/users/${owner.id}/verify`, { status: 'verified' });
      toast.success('Owner verified successfully!');
      fetchData();
    } catch (error) {
      console.error('Verify owner error:', error);
    }
  };

  const pendingHalls = halls.filter(h => h.status === 'pending');
  const pendingVerifications = owners.filter(o => o.verificationStatus === 'pending');

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-slate-900">Admin <span className="text-primary">Dashboard</span></h1>
            <p className="text-muted-foreground">Monitor and manage the entire BookMyHall ecosystem.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Pending Approvals" value={pendingHalls.length} icon={Building2} color="text-yellow-600" bg="bg-yellow-50" />
          <StatCard title="Pending Verifications" value={pendingVerifications.length} icon={ShieldCheck} color="text-blue-600" bg="bg-blue-50" />
          <StatCard title="Total Halls" value={halls.length} icon={Building2} color="text-primary" bg="bg-primary/10" />
          <StatCard title="Total Users" value={owners.length} icon={Users} color="text-green-600" bg="bg-green-50" />
        </div>

        <Tabs defaultValue="halls" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border w-full justify-start overflow-x-auto h-auto">
            <TabsTrigger value="halls" className="rounded-xl font-bold py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              Hall Approvals ({pendingHalls.length})
            </TabsTrigger>
            <TabsTrigger value="owners" className="rounded-xl font-bold py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              Owner Verifications ({pendingVerifications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="halls" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <AnimatePresence mode="popLayout">
                {pendingHalls.length > 0 ? (
                  pendingHalls.map((hall, idx) => (
                    <motion.div key={hall.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ delay: idx * 0.1 }}>
                      <Card className="border-none shadow-xl rounded-3xl overflow-hidden group">
                        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                          <div className="relative w-full md:w-48 h-32 rounded-2xl overflow-hidden shadow-inner flex-shrink-0">
                            <Image src={hall.images[0] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400'} alt={hall.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold text-slate-900">{hall.name}</h3>
                              <Badge className="bg-yellow-100 text-yellow-700 border-none font-bold">Pending Approval</Badge>
                            </div>
                            <p className="text-muted-foreground flex items-center gap-1 text-sm"><Clock className="h-3 w-3" /> Submitted on {new Date(hall.createdAt).toLocaleDateString()}</p>
                            <p className="text-sm font-bold text-primary">₹{hall.price.toLocaleString()}/day • Capacity: {hall.capacity}</p>
                            <p className="text-xs text-slate-500 line-clamp-1">{hall.description}</p>
                          </div>
                          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                            <Button variant="outline" className="rounded-xl font-bold gap-2"><Eye className="h-4 w-4" /> View Details</Button>
                            <Button onClick={() => handleApproveHall(hall)} className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold gap-2"><CheckCircle2 className="h-4 w-4" /> Approve</Button>
                            <Button onClick={() => handleRejectHall(hall)} variant="destructive" className="rounded-xl font-bold gap-2"><XCircle className="h-4 w-4" /> Reject</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100 space-y-4">
                    <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto text-slate-400"><CheckCircle2 className="h-10 w-10" /></div>
                    <p className="text-xl font-bold text-slate-900">No pending halls!</p>
                    <p className="text-muted-foreground">All halls have been reviewed and processed.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </TabsContent>

          <TabsContent value="owners" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <AnimatePresence mode="popLayout">
                {pendingVerifications.length > 0 ? (
                  pendingVerifications.map((owner, idx) => (
                    <motion.div key={owner.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ delay: idx * 0.1 }}>
                      <Card className="border-none shadow-xl rounded-3xl overflow-hidden group">
                        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                            {owner.name.charAt(0)}
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold text-slate-900">{owner.name}</h3>
                              <Badge className="bg-blue-100 text-blue-700 border-none font-bold">Verification Pending</Badge>
                            </div>
                            <p className="text-muted-foreground text-sm font-medium">{owner.email} • {owner.phone || 'No phone'}</p>
                            <p className="text-sm font-bold text-slate-700">ID Proof: <span className="text-primary underline cursor-pointer">{owner.idProofType} Card</span></p>
                          </div>
                          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                            <Button variant="outline" className="rounded-xl font-bold gap-2"><Eye className="h-4 w-4" /> View ID Proof</Button>
                            <Button onClick={() => handleVerifyOwner(owner)} className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold gap-2"><ShieldCheck className="h-4 w-4" /> Verify Owner</Button>
                            <Button variant="destructive" className="rounded-xl font-bold gap-2"><XCircle className="h-4 w-4" /> Reject</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100 space-y-4">
                    <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto text-slate-400"><ShieldCheck className="h-10 w-10" /></div>
                    <p className="text-xl font-bold text-slate-900">No pending verifications!</p>
                    <p className="text-muted-foreground">All owners have been reviewed and verified.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }: any) {
  return (
    <Card className="border-none shadow-xl rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-300">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`p-4 rounded-2xl ${bg} ${color} transition-transform group-hover:scale-110`}><Icon className="h-6 w-6" /></div>
        <div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}
