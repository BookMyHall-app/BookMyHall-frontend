'use client';

import { useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Star, Users, Navigation, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

const MOCK_HALLS = [
  {
    id: '1',
    name: 'The Grand Palace',
    position: { lat: 19.0596, lng: 72.8295 },
    price: 150000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=200',
    capacity: 1000,
  },
  {
    id: '2',
    name: 'Ocean View Pavilion',
    position: { lat: 19.0496, lng: 72.8195 },
    price: 200000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&q=80&w=200',
    capacity: 1200,
  },
  {
    id: '3',
    name: 'Skyline Banquet',
    position: { lat: 19.0696, lng: 72.8395 },
    price: 120000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=200',
    capacity: 800,
  },
];

const mapContainerStyle = {
  width: '100%',
  height: 'calc(100vh - 64px)',
};

const center = {
  lat: 19.0596,
  lng: 72.8295,
};

export default function MapPage() {
  const [selectedHall, setSelectedHall] = useState<any>(null);
  const hasMounted = useHasMounted();
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  });

  return (
    <div className="relative flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar: List of Halls */}
      <div className="hidden md:flex flex-col w-[400px] bg-white border-r z-20 shadow-xl">
        <div className="p-6 space-y-4 border-b">
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            Nearby <span className="text-primary">Halls</span>
          </h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search areas..." 
              className="pl-10 h-11 bg-slate-50 border-none rounded-xl" 
              suppressHydrationWarning
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-full text-xs font-bold border-slate-200">
              <Filter className="h-3 w-3 mr-1" /> Filters
            </Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs font-bold border-slate-200">
              Price: Low to High
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
          {MOCK_HALLS.map((hall) => (
            <Card 
              key={hall.id} 
              className={`cursor-pointer transition-all duration-300 border-none shadow-sm hover:shadow-md ${selectedHall?.id === hall.id ? 'ring-2 ring-primary bg-primary/5' : ''}`}
              onClick={() => setSelectedHall(hall)}
            >
              <CardContent className="p-4 flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <Image src={hall.image} alt={hall.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-bold text-slate-900 leading-tight">{hall.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 border-none" />
                    <span className="font-bold text-slate-700">{hall.rating}</span>
                    <span>• {hall.capacity} Guests</span>
                  </div>
                  <p className="text-primary font-bold text-sm">
                    {hasMounted ? `₹${hall.price.toLocaleString()}/day` : `₹${hall.price}/day`}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 relative bg-slate-200">
        {!isLoaded ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100 flex-col space-y-4">
            <div className="relative w-full h-full">
               <Image 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Map Placeholder" 
                fill 
                className="object-cover opacity-50 grayscale"
              />
              <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] flex items-center justify-center">
                <div className="bg-white p-8 rounded-3xl shadow-2xl text-center space-y-4 max-w-sm">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <Navigation className="h-8 w-8 text-primary animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-bold">Map Preview</h2>
                  <p className="text-muted-foreground">This is a mock map view. In production, provide a Google Maps API Key to see real-time locations.</p>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-bold w-full rounded-xl h-12">
                    Enable Location
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={14}
            options={{
              styles: [{ featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] }],
              disableDefaultUI: true,
            }}
          >
            {MOCK_HALLS.map((hall) => (
              <Marker
                key={hall.id}
                position={hall.position}
                onClick={() => setSelectedHall(hall)}
                icon={{
                  url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
                }}
              />
            ))}

            {selectedHall && (
              <InfoWindow
                position={selectedHall.position}
                onCloseClick={() => setSelectedHall(null)}
              >
                <div className="p-2 max-w-[200px] space-y-2">
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <Image src={selectedHall.image} alt={selectedHall.name} fill className="object-cover" />
                  </div>
                  <h4 className="font-bold text-sm">{selectedHall.name}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-bold text-sm">
                      {hasMounted ? `₹${selectedHall.price.toLocaleString()}` : `₹${selectedHall.price}`}
                    </span>
                    <Link href={`/hall/${selectedHall.id}`} className="text-xs text-blue-600 hover:underline">Details</Link>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        )}

        {/* Floating Controls */}
        <div className="absolute top-6 right-6 flex flex-col gap-3">
          <Button variant="secondary" size="icon" className="rounded-full shadow-lg bg-white">
            <Navigation className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}