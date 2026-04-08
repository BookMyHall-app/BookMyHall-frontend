'use client';

import { useAuthStore } from '@/lib/store/use-auth-store';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';

export default function OwnerLayoutWrapper({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore();
  const hasMounted = useHasMounted();

  if (!hasMounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  // If not owner, just return children but middleware will handle redirect
  // This avoids double redirection and flickering
  return <>{children}</>;
}
