'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  Star, Users, MapPin, CheckCircle2, 
  Calendar, Info, ShieldCheck, Share2, 
  Heart, MessageCircle, ChevronRight,
  Wifi, Utensils, Car, Wind, Tv
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import * as React from 'react';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';
import api from '@/lib/api';

const AMENITIES = [
  { icon: Wifi, name: 'Free Wi-Fi' },
  { icon: Utensils, name: 'In-house Catering' },
  { icon: Car, name: 'Valet Parking' },
  { icon: Wind, name: 'Air Conditioning' },
  { icon: Tv, name: 'Audio-Visual System' },
  { icon: ShieldCheck, name: 'CCTV Security' },
];

const REVIEWS = [
  {
    id: '1',
    user: 'Amit Sharma',
    rating: 5,
    date: '2 months ago',
    comment: 'Amazing experience! The staff was very helpful and the decoration was top-notch. Highly recommended for big weddings.',
  },
  {
    id: '2',
    user: 'Sneha Patel',
    rating: 4,
    date: '1 month ago',
    comment: 'Beautiful hall with great amenities. The catering was exceptional. Only issue was the parking management during peak hours.',
  },
];

export default function HallDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [hall, setHall] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const hasMounted = useHasMounted();

  // Fetch hall data
  React.useEffect(() => {
    const fetchHall = async () => {
      try {
        const response = await api.get(`halls/${resolvedParams.id}`);
        setHall(response.data);
      } catch (error) {
        console.error('Fetch hall error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHall();
    setDate(new Date());
  }, [resolvedParams.id]);

  const handleBooking = async () => {
    if (!date) {
      toast.error('Please select a date first');
      return;
    }
    
    try {
      await api.post('bookings', {
        hallId: resolvedParams.id,
        bookingDate: date.toISOString(),
      });
      toast.success('Booking requested successfully!');
    } catch (error: any) {
      // Error handled by interceptor
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!hall) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Hall not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Gallery Section */}
      <section className="container px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px]">
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden group">
            <Image 
              src={hall.images[0]} 
              alt={hall.name} 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="md:col-span-1 grid grid-rows-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden group">
              <Image 
                src={hall.images[1]} 
                alt={hall.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden group">
              <Image 
                src={hall.images[2]} 
                alt={hall.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
          </div>
          <div className="md:col-span-1 relative rounded-2xl overflow-hidden group">
            <Image 
              src={hall.images[3]} 
              alt={hall.name} 
              fill 
              className="object-cover group-hover:scale-110 transition-transform duration-500" 
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <span className="text-white font-bold text-lg">View All Photos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold text-slate-900">{hall.name}</h1>
                <div className="flex items-center mt-2 text-muted-foreground">
                  <MapPin className="h-5 w-5 mr-1 text-primary" />
                  <span>{hall.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-full"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-primary text-primary border-none' : ''}`} />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 py-4 border-y">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Star className="h-5 w-5 text-primary fill-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">{hall.rating}</p>
                  <p className="text-xs text-muted-foreground">{hall.reviews} Reviews</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-secondary/10 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-bold">{hall.capacity} Guests</p>
                  <p className="text-xs text-muted-foreground">Max Capacity</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold">Verified</p>
                  <p className="text-xs text-muted-foreground">Venue</p>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="about" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 gap-8">
              <TabsTrigger value="about" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 font-bold">About</TabsTrigger>
              <TabsTrigger value="amenities" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 font-bold">Amenities</TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 font-bold">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="about" className="py-6 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Venue Description</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {hall.description}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <Card className="border-none shadow-sm bg-slate-100">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Info className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-bold">Check-in</p>
                      <p className="text-sm text-muted-foreground">10:00 AM onwards</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm bg-slate-100">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Info className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-bold">Check-out</p>
                      <p className="text-sm text-muted-foreground">Until 11:00 PM</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="amenities" className="py-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {AMENITIES.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-medium text-slate-700">{item.name}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="py-6 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{hall.reviews} Reviews</h3>
                <Button variant="outline" className="font-bold border-primary text-primary hover:bg-primary/5">
                  Write a Review
                </Button>
              </div>
              
              <div className="space-y-6">
                {REVIEWS.map((review) => (
                  <div key={review.id} className="space-y-4 pb-6 border-b last:border-0">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">{review.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{review.user}</p>
                          <p className="text-xs text-muted-foreground">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded text-yellow-700 font-bold text-xs">
                        <Star className="h-3 w-3 fill-yellow-700" />
                        <span>{review.rating}.0</span>
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{review.comment}</p>
                    <div className="flex gap-4">
                      <button className="text-xs font-bold text-slate-500 hover:text-primary flex items-center gap-1">
                        <Heart className="h-3 w-3" /> Helpful
                      </button>
                      <button className="text-xs font-bold text-slate-500 hover:text-primary flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" /> Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column: Booking Card */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 border-none shadow-2xl overflow-hidden rounded-3xl">
            <CardHeader className="bg-slate-900 text-white p-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Price</p>
                  <p className="text-3xl font-bold">
                    {hasMounted ? `₹${hall.price.toLocaleString()}` : `₹${hall.price}`}
                    <span className="text-sm font-normal opacity-70"> /day</span>
                  </p>
                </div>
                <Badge className="bg-green-500 text-white border-none">Available</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Select Wedding Date
                  </label>
                  <div className="border rounded-2xl p-2 bg-slate-50">
                    {hasMounted ? (
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md"
                      />
                    ) : (
                      <div className="h-[300px] flex items-center justify-center">
                        <p className="text-sm text-muted-foreground">Loading calendar...</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-dashed">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Hall Price</span>
                    <span className="font-bold">{hasMounted ? `₹${hall.price.toLocaleString()}` : `₹${hall.price}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee (5%)</span>
                    <span className="font-bold">{hasMounted ? `₹${(hall.price * 0.05).toLocaleString()}` : `₹${hall.price * 0.05}`}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-primary">{hasMounted ? `₹${(hall.price * 1.05).toLocaleString()}` : `₹${hall.price * 1.05}`}</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleBooking}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-primary/20 transition-all"
              >
                Check Availability
              </Button>
              
              <p className="text-center text-xs text-muted-foreground">
                You won't be charged yet.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <ShieldCheck className="h-5 w-5 text-green-600" />
                  <span>Verified Venue Protection</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>Free Cancellation for 24 hours</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}