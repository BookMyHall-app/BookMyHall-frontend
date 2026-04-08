'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAuthStore } from '@/lib/store/use-auth-store';
import { Loader2, User as UserIcon, Mail, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import api from '@/lib/api';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['user', 'owner']),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'user',
    },
  });

  async function onSubmit(values: SignupFormValues) {
    setIsLoading(true);
    try {
      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role === 'owner' ? 'OWNER' : 'USER',
      };
      console.log("Signup Payload:", payload);
      const response = await api.post('auth/signup', payload);
      const { user, token } = response.data;
      
      setAuth(user, token);

      toast.success('Account created successfully!');
      
      // Redirect based on role
      if (user.role === 'owner') {
        if (user.isVerified) {
          router.push('/owner/dashboard');
        } else {
          router.push('/owner/verify');
        }
      } else {
        router.push('/');
      }
    } catch (error: any) {
      // Error is handled by axios interceptor toast
      console.error('Signup error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container relative min-h-screen flex items-center justify-center py-12 px-4">
      <div className="absolute inset-0 bg-slate-50 -z-10" />
      <Card className="w-full max-w-md border-none shadow-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="flex flex-col items-center space-y-2">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-primary">BookMy<span className="text-secondary">Hall</span></span>
            </Link>
          </div>
          <div className="space-y-1">
            <CardTitle className="text-3xl font-bold tracking-tight text-primary">
              Create an Account
            </CardTitle>
            <CardDescription>
              Join BookMyHall to find your dream wedding venue
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }: { field: any }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Full Name</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="John Doe" {...field} className="pl-10 h-11 border-slate-200 focus:border-primary focus:ring-primary" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }: { field: any }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Email Address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="name@example.com" {...field} className="pl-10 h-11 border-slate-200 focus:border-primary focus:ring-primary" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }: { field: any }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="password" placeholder="••••••••" {...field} className="pl-10 h-11 border-slate-200 focus:border-primary focus:ring-primary" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <Button 
                  type="button" 
                  variant={form.watch('role') === 'user' ? 'default' : 'outline'}
                  className={cn(
                    "h-11 font-bold rounded-xl transition-all",
                    form.watch('role') === 'user' 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-500 border-slate-200 hover:border-primary/50"
                  )}
                  onClick={() => form.setValue('role', 'user')}
                >
                  User
                </Button>
                <Button 
                  type="button" 
                  variant={form.watch('role') === 'owner' ? 'default' : 'outline'}
                  className={cn(
                    "h-11 font-bold rounded-xl transition-all",
                    form.watch('role') === 'owner' 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-500 border-slate-200 hover:border-primary/50"
                  )}
                  onClick={() => form.setValue('role', 'owner')}
                >
                  Hall Owner
                </Button>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg shadow-primary/20 mt-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Sign Up'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link 
              href="/login" 
              className="text-primary hover:underline font-bold"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}