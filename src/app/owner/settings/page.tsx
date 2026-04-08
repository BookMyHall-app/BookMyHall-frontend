'use client';

import { 
  User, Mail, Phone, Lock, 
  Bell, Save, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';
import OwnerLayout from '@/components/owner/owner-layout';
import { useState } from 'react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Settings saved successfully!');
    }, 1500);
  };

  return (
    <OwnerLayout>
      <div className="space-y-8 max-w-4xl">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold text-slate-900">Owner <span className="text-primary">Settings</span></h1>
          <p className="text-muted-foreground">Manage your profile, account security, and notifications.</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50 bg-white">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold">Profile Information</CardTitle>
                    <CardDescription>Update your personal details and contact info.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-sm font-bold text-slate-700">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                      <Input id="name" defaultValue="Hall Owner" className="pl-10 h-12 rounded-xl bg-slate-50 border-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-bold text-slate-700">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                      <Input id="email" defaultValue="owner@bookmyhall.com" className="pl-10 h-12 rounded-xl bg-slate-50 border-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-sm font-bold text-slate-700">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                      <Input id="phone" defaultValue="+91 98765 43210" className="pl-10 h-12 rounded-xl bg-slate-50 border-none" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Password Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50 bg-white">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <Lock className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold">Security</CardTitle>
                    <CardDescription>Change your password and manage account security.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="current-password" className="text-sm font-bold text-slate-700">Current Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
                      <Input id="current-password" type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl bg-slate-50 border-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="new-password" className="text-sm font-bold text-slate-700">New Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
                      <Input id="new-password" type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl bg-slate-50 border-none" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
                  <div className="h-8 w-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-yellow-800 font-medium">Use at least 8 characters with numbers and symbols for better security.</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50 bg-white">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                    <Bell className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold">Notifications</CardTitle>
                    <CardDescription>Choose how you want to be notified about new bookings.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors group">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive daily summaries and booking updates.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors group">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Get instant booking alerts on your phone.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors group">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">Marketing Emails</p>
                    <p className="text-sm text-muted-foreground">Receive news and special offers from BookMyHall.</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
              <CardFooter className="p-8 bg-slate-50 flex justify-end">
                <Button 
                  onClick={handleSave} 
                  disabled={isSaving}
                  className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                >
                  {isSaving ? (
                    <div className="animate-spin h-5 w-5 border-b-2 border-white rounded-full" />
                  ) : (
                    <>
                      <Save className="h-5 w-5" /> Save Changes
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </OwnerLayout>
  );
}
