'use client';

import { 
  LayoutDashboard, Building2, BookOpen, 
  Settings, LogOut, Search, Bell 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';
import { useAuthStore } from '@/lib/store/use-auth-store';

interface OwnerLayoutProps {
  children: React.ReactNode;
}

export default function OwnerLayout({ children }: OwnerLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const hasMounted = useHasMounted();
  const { user, logout } = useAuthStore();

  const navItems = [
    { href: '/owner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/owner/add-hall', label: 'My Halls', icon: Building2 },
    { href: '/owner/bookings', label: 'Manage Bookings', icon: BookOpen },
    { href: '/owner/settings', label: 'Settings', icon: Settings },
  ];

  if (!hasMounted) {
    return (
      <div className="flex h-screen bg-slate-50 overflow-hidden items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 bg-slate-900 text-slate-100 p-8 hidden lg:flex flex-col space-y-8">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2">
          <span className="text-primary">BookMy</span>
          <span className="text-secondary">Hall</span>
        </Link>
        
        <nav className="flex-1 space-y-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href}
                href={item.href} 
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-400 hover:text-white hover:bg-white/10"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-8 border-t border-slate-800">
          <button 
            onClick={() => {
              logout();
              router.push('/login');
            }}
            className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors w-full"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-bold">Log out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search bookings, halls..." 
              className="w-full bg-slate-100 border-none rounded-xl h-11 pl-10 focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
            </Button>
            <Separator orientation="vertical" className="h-8" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-900">{user?.name || 'Hall Owner'}</p>
                <p className="text-xs text-muted-foreground">{user?.email || 'owner@bookmyhall.com'}</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary/10 text-primary">{user?.name?.charAt(0) || 'HO'}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="p-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
