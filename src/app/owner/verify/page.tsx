'use client';

import { useState } from 'react';
import { useAuthStore } from '@/lib/store/use-auth-store';
import OwnerLayout from '@/components/owner/owner-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ShieldCheck, Upload, AlertCircle, CheckCircle2, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';

export default function VerificationPage() {
  const { user, setAuth } = useAuthStore();
  const [step, setStep] = useState(1);
  const [idType, setIdType] = useState<'Aadhar' | 'PAN'>('Aadhar');
  const [idNumber, setIdNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVerifyOTP = async () => {
    setIsSubmitting(true);
    try {
      await api.post('owner/verify-phone', { otp: '123456' }); // Example
      setStep(2);
      toast.success('Phone verified successfully!');
    } catch (error) {
      console.error('Phone verification error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitVerification = async () => {
    if (!idNumber) {
      toast.error('Please enter your ID number');
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await api.post('owner/verify-id', {
        idType,
        idNumber,
        idProofUrl: 'mock-url-to-id-proof',
      });
      
      if (user) {
        setAuth(response.data.user, localStorage.getItem('auth-token') || '');
      }
      
      setStep(3);
      toast.success('Verification documents submitted!');
    } catch (error) {
      console.error('ID verification error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResubmit = async () => {
    try {
      const response = await api.post('owner/reset-verification');
      if (user) {
        setAuth(response.data.user, localStorage.getItem('auth-token') || '');
      }
      setStep(1);
    } catch (error) {
      console.error('Reset verification error:', error);
    }
  };

  if (user?.verificationStatus === 'verified') {
    return (
      <OwnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
          <div className="bg-green-100 p-6 rounded-full">
            <ShieldCheck className="h-16 w-16 text-green-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">You are Verified!</h1>
            <p className="text-muted-foreground max-w-md">Your account is fully verified. You can now list and manage your wedding halls.</p>
          </div>
          <Button className="bg-primary" asChild>
            <a href="/owner/dashboard">Go to Dashboard</a>
          </Button>
        </div>
      </OwnerLayout>
    );
  }

  if (user?.verificationStatus === 'pending') {
    return (
      <OwnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
          <div className="bg-yellow-100 p-6 rounded-full animate-pulse">
            <AlertCircle className="h-16 w-16 text-yellow-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Your account is under verification</h1>
            <p className="text-muted-foreground max-w-md">Our admins are reviewing your documents. This usually takes 24-48 hours. We'll notify you once it's done.</p>
          </div>
          <Button variant="outline" asChild className="rounded-xl font-bold">
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </OwnerLayout>
    );
  }

  if (user?.verificationStatus === 'rejected') {
    return (
      <OwnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
          <div className="bg-red-100 p-6 rounded-full">
            <AlertCircle className="h-16 w-16 text-red-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Verification Rejected</h1>
            <p className="text-muted-foreground max-w-md">Unfortunately, your documents were not approved. Please re-upload clear copies of your ID proof.</p>
          </div>
          <Button className="bg-primary rounded-xl font-bold h-12 px-8" onClick={handleResubmit}>
            Re-submit Documents
          </Button>
        </div>
      </OwnerLayout>
    );
  }

  return (
    <OwnerLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">Owner <span className="text-primary">Verification</span></h1>
          <p className="text-muted-foreground">Complete your profile to start listing your venues.</p>
        </div>

        <div className="flex items-center justify-between px-8 relative mb-12">
          <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-slate-200 -translate-y-1/2 -z-10" />
          {[1, 2, 3].map((s) => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-white text-slate-400 border-2'}`}>
              {step > s ? <CheckCircle2 className="h-6 w-6" /> : s}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
                <CardHeader className="p-8 border-b bg-white">
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-6 w-6 text-primary" /> Phone Verification
                  </CardTitle>
                  <CardDescription>We'll send a 6-digit OTP to your registered phone number.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input defaultValue={user?.phone || '+91 98765 43210'} disabled className="bg-slate-50 border-none h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Enter OTP</Label>
                    <Input placeholder="000000" className="h-12 rounded-xl" maxLength={6} />
                  </div>
                </CardContent>
                <CardFooter className="p-8 bg-slate-50 flex justify-end">
                  <Button onClick={handleVerifyOTP} disabled={isSubmitting} className="bg-primary h-12 px-8 rounded-xl font-bold">
                    {isSubmitting ? 'Verifying...' : 'Verify & Continue'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
                <CardHeader className="p-8 border-b bg-white">
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-6 w-6 text-primary" /> Identity Proof
                  </CardTitle>
                  <CardDescription>Upload a clear photo of your government-issued ID.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <Label>ID Type</Label>
                      <Select value={idType} onValueChange={(v: any) => setIdType(v)}>
                        <SelectTrigger className="h-12 rounded-xl border-slate-200">
                          <SelectValue placeholder="Select ID Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Aadhar">Aadhar Card</SelectItem>
                          <SelectItem value="PAN">PAN Card</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>{idType} Number</Label>
                      <Input value={idNumber} onChange={(e) => setIdNumber(e.target.value)} placeholder={`Enter ${idType} Number`} className="h-12 rounded-xl border-slate-200" />
                    </div>
                  </div>
                  <div className="border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-4 hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted-foreground">PNG, JPG or PDF (max. 5MB)</p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-8 bg-slate-50 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)} className="font-bold">Back</Button>
                  <Button onClick={handleSubmitVerification} disabled={isSubmitting} className="bg-primary h-12 px-8 rounded-xl font-bold">
                    {isSubmitting ? 'Submitting...' : 'Submit Documents'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-none shadow-xl rounded-3xl overflow-hidden text-center">
                <CardContent className="p-12 space-y-6">
                  <div className="bg-green-100 p-6 rounded-full w-fit mx-auto">
                    <CheckCircle2 className="h-16 w-16 text-green-600" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-3xl font-bold">Documents Submitted!</CardTitle>
                    <CardDescription className="text-lg">Thank you for submitting your verification details. Our team will review them shortly.</CardDescription>
                  </div>
                  <Button className="bg-primary h-12 px-12 rounded-xl font-bold" asChild>
                    <a href="/owner/dashboard">Return to Dashboard</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </OwnerLayout>
  );
}
