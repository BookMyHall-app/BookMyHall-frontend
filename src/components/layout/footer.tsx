'use client';

import Link from 'next/link';
import { Globe, MessageCircle, Share2, Mail, Phone, MapPin } from 'lucide-react';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

const FOOTER_LINKS = {
  Product: [
    { name: 'Browse Halls', href: '/' },
    { name: 'Map View', href: '/map' },
    { name: 'Featured Halls', href: '/#featured' },
    { name: 'Owner Panel', href: '/owner/dashboard' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
  Support: [
    { name: 'FAQ', href: '/faq' },
    { name: 'Help Center', href: '/help' },
    { name: 'Cancellation Policy', href: '/cancellation' },
  ],
};

export default function Footer() {
  const hasMounted = useHasMounted();

  return (
    <footer className="w-full bg-slate-900 text-slate-100 py-12">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-primary">BookMy</span>
              <span className="text-secondary">Hall</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              BookMyHall is the leading platform for finding and booking premium wedding halls and event venues for your most special moments.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-primary transition-colors">
                <Globe className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                <MessageCircle className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                <Share2 className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="space-y-6">
              <h3 className="font-semibold text-lg">{title}</h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-primary text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex space-x-6 text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>support@bookmyhall.com</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm">
            © {hasMounted ? new Date().getFullYear() : '2026'} BookMyHall. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}