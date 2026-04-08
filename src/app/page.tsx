'use client';

import HallCard from '@/components/hall/hall-card';
import ReelsSection from '@/components/hall/reels-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, ArrowRight, Star, Users, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';
import { Hall } from '@/lib/store/use-auth-store';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const STATIC_FEATURED_HALLS = [
  {
    id: '1',
    name: 'The Grand Palace',
    location: 'Bandra, Mumbai',
    price: 150000,
    capacity: 1000,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Emerald Garden Resort',
    location: 'Lonavala, Pune',
    price: 85000,
    capacity: 500,
    rating: 4.5,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Skyline Banquet Hall',
    location: 'Worli, Mumbai',
    price: 120000,
    capacity: 800,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
  },
];

const POPULAR_HALLS = [
  {
    id: '4',
    name: 'Golden Tulip Banquet',
    location: 'Sector 29, Gurgaon',
    price: 95000,
    capacity: 600,
    rating: 4.6,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    name: 'Royal Heritage Hall',
    location: 'Civil Lines, Jaipur',
    price: 75000,
    capacity: 400,
    rating: 4.4,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    name: 'Ocean View Pavilion',
    location: 'Colaba, Mumbai',
    price: 200000,
    capacity: 1200,
    rating: 4.9,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Home() {
  const hasMounted = useHasMounted();
  const router = useRouter();
  const [dynamicHalls, setDynamicHalls] = useState<Hall[]>([]);
  const [searchLocation, setSearchLocation] = useState("");

  useEffect(() => {
    if (hasMounted) {
      const fetchHalls = async () => {
        try {
          const response = await api.get('halls');
          setDynamicHalls(response.data.filter((h: any) => h.status === 'approved'));
        } catch (error) {
          console.error('Fetch halls error:', error);
        }
      };
      fetchHalls();
    }
  }, [hasMounted]);

  const handleSearch = () => {
    console.log('Search Halls clicked', { searchLocation });
    router.push(`/map?location=${encodeURIComponent(searchLocation)}`);
  };

  const handleCityClick = (city: string) => {
    console.log(`City clicked: ${city}`);
    router.push(`/map?location=${encodeURIComponent(city)}`);
  };

  const featuredHalls = [...STATIC_FEATURED_HALLS, ...dynamicHalls.filter(h => (h.rating ?? 0) >= 4.5)].slice(0, 3);
  const popularHalls = [...POPULAR_HALLS, ...dynamicHalls].slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1920"
          alt="Wedding Hall"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        
        <div className="container relative z-10 px-4 flex flex-col items-start space-y-8 text-white">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-fade-in-up">
              Find the Perfect Hall for Your <span className="text-secondary">Special Day</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-2xl">
              Book the most premium wedding halls and event venues across India with ease.
            </p>
          </div>

          <div className="w-full max-w-5xl bg-white/10 backdrop-blur-xl p-4 md:p-8 rounded-2xl border border-white/20 shadow-2xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-secondary">Location</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input 
                    placeholder="Which city?" 
                    className="bg-white/90 text-slate-900 pl-10 h-12 rounded-xl" 
                    suppressHydrationWarning
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-secondary">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input 
                    placeholder="Select Date" 
                    type="date" 
                    className="bg-white/90 text-slate-900 pl-10 h-12 rounded-xl" 
                    suppressHydrationWarning
                    defaultValue={hasMounted ? "" : undefined}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-secondary">Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input 
                    placeholder="How many?" 
                    type="number" 
                    className="bg-white/90 text-slate-900 pl-10 h-12 rounded-xl" 
                    suppressHydrationWarning
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button 
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-primary/20 transition-all"
                  suppressHydrationWarning
                  onClick={handleSearch}
                >
                  Search Halls
                </Button>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              <span className="opacity-70">Popular Cities:</span>
              {['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Jaipur'].map((city) => (
                <button 
                  key={city} 
                  className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
                  suppressHydrationWarning
                  onClick={() => handleCityClick(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Halls */}
      <section className="py-20 container px-4" id="featured">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-primary">Featured <span className="text-secondary">Halls</span></h2>
            <p className="text-muted-foreground text-lg">Handpicked premium venues for an unforgettable experience</p>
          </div>
          <Button variant="ghost" className="text-primary font-bold text-lg group" asChild>
            <Link href="/map">
              View All <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hasMounted ? featuredHalls.map((hall) => (
            <HallCard key={hall.id} {...hall} />
          )) : (
            // Placeholder/Skeleton during SSR
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-100 animate-pulse h-[400px] rounded-2xl" />
            ))
          )}
        </div>
      </section>

      {/* Reels Section */}
      <ReelsSection />

      {/* Popular Halls */}
      <section className="py-20 container px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-primary">Popular <span className="text-secondary">Venues</span></h2>
            <p className="text-muted-foreground text-lg">Trending wedding halls loved by our customers</p>
          </div>
          <Button variant="ghost" className="text-primary font-bold text-lg group" asChild>
            <Link href="/map">
              View All <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hasMounted ? popularHalls.map((hall) => (
            <HallCard key={hall.id} {...hall} />
          )) : (
            // Placeholder/Skeleton during SSR
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-100 animate-pulse h-[400px] rounded-2xl" />
            ))
          )}
        </div>
      </section>

      {/* AI Recommendation CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container px-4">
          <div className="bg-gradient-to-r from-primary to-primary-dark p-12 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="relative z-10 max-w-2xl space-y-6">
              <h2 className="text-4xl font-bold leading-tight">Can't decide? Let our AI recommend the perfect venue for you!</h2>
              <p className="text-xl opacity-90">Our AI assistant analyzes your budget, guest count, and preferences to find your dream hall in seconds.</p>
              <Button 
                className="h-14 px-8 bg-white text-primary hover:bg-slate-100 font-bold text-lg rounded-2xl shadow-xl"
                asChild
              >
                <Link href="/planner">Try AI Recommendation</Link>
              </Button>
            </div>
            <div className="relative w-full max-w-md aspect-square">
              <Image 
                src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600" 
                alt="AI Help" 
                fill
                className="object-cover rounded-2xl rotate-3 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}