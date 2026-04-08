'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Plus, Upload, Building2, MapPin, 
  Users, DollarSign, Camera, CheckCircle2,
  Trash2, ArrowRight, ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';
import OwnerLayout from '@/components/owner/owner-layout';
import { useAuthStore } from '@/lib/store/use-auth-store';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const addHallSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  location: z.string().min(5, 'Location must be at least 5 characters'),
  capacity: z.number().min(10, 'Capacity must be at least 10'),
  price: z.number().min(1000, 'Price must be at least 1000'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  amenities: z.array(z.string()).min(1, 'Select at least one amenity'),
});

type AddHallFormValues = z.infer<typeof addHallSchema>;

const AMENITIES = [
  'Air Conditioning', 'In-house Catering', 'Valet Parking', 
  'Audio-Visual System', 'CCTV Security', 'Free Wi-Fi',
  'Bridal Suite', 'Stage Decor', 'Lawn Area'
];

export default function AddHallPage() {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const hasMounted = useHasMounted();
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (hasMounted && user?.verificationStatus !== 'verified') {
      toast.error('Please verify your account before adding a hall');
      router.push('/owner/verify');
    }
  }, [hasMounted, user, router]);
  
  const form = useForm<AddHallFormValues>({
    resolver: zodResolver(addHallSchema),
    defaultValues: {
      name: '',
      location: '',
      capacity: 0,
      price: 0,
      description: '',
      amenities: [],
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages([...images, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  async function onSubmit(values: AddHallFormValues) {
    if (images.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }
    
    setIsLoading(true);
    try {
      await api.post('halls', {
        ...values,
        images: images,
      });
      
      toast.success('Hall submitted for approval!');
      router.push('/owner/dashboard');
    } catch (error: any) {
      // Error handled by interceptor
      console.error('Add hall error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <OwnerLayout>
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="rounded-full bg-white shadow-sm">
            <Link href="/owner/dashboard"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-900">Add <span className="text-primary">New Hall</span></h1>
            <p className="text-muted-foreground">List your wedding hall and start receiving bookings.</p>
          </div>
        </div>

        {/* Stepper UI */}
        <div className="flex items-center justify-between px-12 relative mb-12 max-w-4xl mx-auto">
          <div className="absolute top-1/2 left-12 right-12 h-0.5 bg-slate-200 -translate-y-1/2 -z-10" />
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
                step >= s ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-white text-slate-400 border-2'
              }`}
            >
              {step > s ? <CheckCircle2 className="h-6 w-6" /> : s}
            </div>
          ))}
        </div>

        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white max-w-4xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-slate-900">Hall Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                                <Input placeholder="Grand Ballroom" {...field} className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-slate-900">Location</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                                <Input placeholder="Bandra West, Mumbai" {...field} className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-slate-900">Guest Capacity</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                                <Input 
                                  type="number" 
                                  placeholder="500" 
                                  {...field} 
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                  className="pl-10 h-12 bg-slate-50 border-none rounded-xl" 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-slate-900">Price per Day (₹)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                                <Input 
                                  type="number" 
                                  placeholder="100000" 
                                  {...field} 
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                  className="pl-10 h-12 bg-slate-50 border-none rounded-xl" 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold text-slate-900">Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your hall..." 
                              className="min-h-[150px] bg-slate-50 border-none rounded-2xl p-4 resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end">
                      <Button 
                        type="button" 
                        onClick={() => setStep(2)}
                        className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-12 rounded-xl shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                      >
                        Next Step <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Camera className="h-6 w-6 text-primary" />
                        Upload Photos
                      </h3>
                      <p className="text-muted-foreground text-sm">Upload at least 3 high-quality photos of your hall.</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {images.map((img, i) => (
                          <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                            <Image src={img} alt="Hall Preview" fill className="object-cover" />
                            <button 
                              onClick={() => removeImage(i)}
                              className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                        <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors group">
                          <Upload className="h-8 w-8 text-slate-400 group-hover:text-primary transition-colors" />
                          <span className="text-xs font-bold text-slate-500 mt-2">Upload Photo</span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4 pt-8">
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <CheckCircle2 className="h-6 w-6 text-primary" />
                        Select Amenities
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {AMENITIES.map((amenity) => (
                          <button
                            key={amenity}
                            type="button"
                            onClick={() => {
                              const current = form.getValues('amenities');
                              if (current.includes(amenity)) {
                                form.setValue('amenities', current.filter(a => a !== amenity));
                              } else {
                                form.setValue('amenities', [...current, amenity]);
                              }
                            }}
                            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all border-2 ${
                              form.watch('amenities').includes(amenity)
                                ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                                : 'bg-white border-slate-100 text-slate-500 hover:border-primary/50'
                            }`}
                          >
                            {amenity}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-8">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        onClick={() => setStep(1)}
                        className="font-bold h-12 px-8"
                      >
                        <ArrowLeft className="mr-2 h-5 w-5" /> Back
                      </Button>
                      <Button 
                        type="button" 
                        onClick={() => setStep(3)}
                        className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-12 rounded-xl shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                      >
                        Final Preview <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="bg-slate-50 p-8 rounded-3xl space-y-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-3xl font-bold text-slate-900">{form.getValues('name') || 'Your Hall Name'}</h2>
                          <p className="text-slate-500 flex items-center mt-1"><MapPin className="h-4 w-4 mr-1" /> {form.getValues('location') || 'Mumbai, Maharashtra'}</p>
                        </div>
                        <p className="text-3xl font-bold text-primary">
                          {hasMounted ? `₹${form.getValues('price').toLocaleString()}` : `₹${form.getValues('price')}`}
                          <span className="text-sm font-normal text-slate-400"> /day</span>
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                          <Users className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-xs text-muted-foreground font-bold">Capacity</p>
                            <p className="text-sm font-bold">{form.getValues('capacity')} Guests</p>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-xs text-muted-foreground font-bold">Amenities</p>
                            <p className="text-sm font-bold">{form.getValues('amenities').length} Selected</p>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                          <Camera className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-xs text-muted-foreground font-bold">Photos</p>
                            <p className="text-sm font-bold">{images.length} Uploaded</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="font-bold text-slate-900">Description Preview</p>
                        <p className="text-slate-600 leading-relaxed italic">{form.getValues('description') || 'No description provided yet.'}</p>
                      </div>
                    </div>

                    <div className="flex justify-between pt-8">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        onClick={() => setStep(2)}
                        className="font-bold h-12 px-8"
                      >
                        <ArrowLeft className="mr-2 h-5 w-5" /> Edit Details
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-green-600 hover:bg-green-700 text-white font-bold h-12 px-12 rounded-xl shadow-lg hover:shadow-green-600/20 transition-all flex items-center gap-2"
                      >
                        Publish My Hall <CheckCircle2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Form>
        </Card>
      </div>
    </OwnerLayout>
  );
}
