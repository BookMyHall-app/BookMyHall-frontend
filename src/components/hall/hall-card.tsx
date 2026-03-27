'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, MapPin, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface HallCardProps {
  id: string;
  name: string;
  location: string;
  price: number;
  capacity: number;
  rating: number;
  reviews: number;
  image: string;
  isFeatured?: boolean;
}

export default function HallCard({
  id,
  name,
  location,
  price,
  capacity,
  rating,
  reviews,
  image,
  isFeatured = false,
}: HallCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden group cursor-pointer border-none shadow-md hover:shadow-xl transition-all duration-300">
        <Link href={`/hall/${id}`}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {isFeatured && (
              <Badge className="absolute top-3 left-3 bg-primary text-white border-none px-3 py-1">
                Featured
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 rounded-full bg-white/80 hover:bg-white text-slate-900 shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-primary text-primary' : ''}`} />
            </Button>
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
              <div className="bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-bold">{rating}</span>
                <span className="opacity-80">({reviews})</span>
              </div>
            </div>
          </div>
        </Link>

        <CardContent className="p-4 space-y-3">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {name}
            </h3>
          </div>
          
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="h-4 w-4 mr-1 text-primary" />
            <span className="line-clamp-1">{location}</span>
          </div>

          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center text-slate-700">
              <Users className="h-4 w-4 mr-1 text-secondary" />
              <span>{capacity} Guests</span>
            </div>
            <div className="text-primary font-bold">
              ₹{price.toLocaleString()}/day
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold" asChild>
            <Link href={`/hall/${id}`}>View Details</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}