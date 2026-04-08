'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Play, Eye, Heart } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

const MOCK_REELS = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=300&h=500',
    title: 'Dream Wedding at Grand Palace',
    views: '12K',
    likes: '1.2K',
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=300&h=500',
    title: 'Modern Wedding Decor Ideas',
    views: '8K',
    likes: '850',
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=300&h=500',
    title: 'Outdoor Wedding Magic',
    views: '15K',
    likes: '2.1K',
  },
  {
    id: '4',
    thumbnail: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=300&h=500',
    title: 'Luxury Hall Walkthrough',
    views: '20K',
    likes: '3.4K',
  },
  {
    id: '5',
    thumbnail: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=300&h=500',
    title: 'Budget Friendly Wedding Decor',
    views: '5K',
    likes: '420',
  },
];

export default function ReelsSection() {
  const hasMounted = useHasMounted();

  if (!hasMounted) {
    return (
      <section className="py-12 bg-slate-50 overflow-hidden">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-primary">Wedding <span className="text-secondary">Reels</span></h2>
              <p className="text-muted-foreground">Short video walkthroughs of our best halls</p>
            </div>
            <button className="text-sm font-semibold text-primary hover:underline">View All Reels</button>
          </div>
          <div className="flex overflow-x-auto gap-4 pb-6 scrollbar-hide snap-x">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 w-60 snap-start">
                <div className="bg-slate-200 animate-pulse rounded-xl aspect-[9/16]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-slate-50 overflow-hidden">
      <div className="container px-4">
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-primary">Wedding <span className="text-secondary">Reels</span></h2>
            <p className="text-muted-foreground">Short video walkthroughs of our best halls</p>
          </div>
          <button className="text-sm font-semibold text-primary hover:underline">View All Reels</button>
        </div>

        <div className="flex overflow-x-auto gap-4 pb-6 scrollbar-hide snap-x">
          {MOCK_REELS.map((reel) => (
            <motion.div
              key={reel.id}
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0 w-60 snap-start"
            >
              <Card className="overflow-hidden border-none shadow-lg aspect-[9/16] relative cursor-pointer group">
                <Image
                  src={reel.thumbnail}
                  alt={reel.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="240px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30">
                    <Play className="h-8 w-8 text-white fill-white" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{reel.title}</h3>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      <span>{reel.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      <span>{reel.likes}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}