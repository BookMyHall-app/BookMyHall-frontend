'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, User, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore, getUser, isOwner, isUser } from '@/lib/store/use-auth-store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const hasMounted = useHasMounted();

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');

  if (isAuthPage) return null;

  const isOwner = hasMounted && isAuthenticated && user?.role === 'owner';
  const isRegularUser = hasMounted && isAuthenticated && user?.role === 'user';

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">BookMy<span className="text-secondary">Hall</span></span>
          </Link>

          <div className="hidden md:flex relative w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by city or hall name..."
              className="pl-10 h-10 w-full rounded-full bg-muted/50 focus-visible:ring-primary"
              suppressHydrationWarning
            />
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          {(!isAuthenticated || isRegularUser) && (
            <>
              <Link href="/map" className="flex items-center space-x-1 text-sm font-medium hover:text-primary transition-colors">
                <MapPin className="h-4 w-4" />
                <span>Map View</span>
              </Link>
              <Link href="/planner" className="flex items-center space-x-1 text-sm font-medium hover:text-primary transition-colors">
                <Sparkles className="h-4 w-4 text-secondary fill-secondary" />
                <span>AI Planner</span>
              </Link>
            </>
          )}
          
          {isRegularUser && (
            <Link href="/booking" className="text-sm font-medium hover:text-primary transition-colors">
              My Bookings
            </Link>
          )}

          {isOwner && (
            <>
              <Link href="/owner/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                Owner Dashboard
              </Link>
              <Link href="/owner/add-hall" className="text-sm font-medium hover:text-primary transition-colors">
                Manage Halls
              </Link>
              <Link href="/owner/bookings" className="text-sm font-medium hover:text-primary transition-colors">
                Bookings
              </Link>
            </>
          )}



          
          {hasMounted && isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src="" alt={user?.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                
                {isOwner && (
                  <DropdownMenuItem asChild>
                    <Link href="/owner/dashboard">Owner Dashboard</Link>
                  </DropdownMenuItem>
                )}

                {isRegularUser && (
                  <DropdownMenuItem asChild>
                    <Link href="/booking">My Bookings</Link>
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : hasMounted ? (
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          ) : (
            <div className="w-24 h-10" /> // Placeholder while mounting
          )}
        </div>

        <div className="md:hidden flex items-center">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search..." 
              className="pl-10 h-10 w-full" 
            />
          </div>
          <div className="flex flex-col space-y-4">
            {(!isAuthenticated || isRegularUser) && (
              <>
                <Link href="/map" className="text-sm font-medium">Map View</Link>
                <Link href="/planner" className="text-sm font-medium">AI Planner</Link>
              </>
            )}
            
            {isRegularUser && (
              <Link href="/booking" className="text-sm font-medium">My Bookings</Link>
            )}

            {isOwner && (
              <>
                <Link href="/owner/dashboard" className="text-sm font-medium">Owner Dashboard</Link>
                <Link href="/owner/add-hall" className="text-sm font-medium">Manage Halls</Link>
                <Link href="/owner/bookings" className="text-sm font-medium">Bookings</Link>
              </>
            )}



            
            {hasMounted && !isAuthenticated && (
              <>
                <Link href="/login" className="text-sm font-medium">Login</Link>
                <Link href="/signup" className="text-sm font-medium text-primary">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}