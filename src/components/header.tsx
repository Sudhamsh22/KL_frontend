'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Home, LifeBuoy, LogOut, Settings } from 'lucide-react';
import Link from 'next/link';

const pathToTitle: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/resources': 'Resource Directory',
  '/legal-rights': 'Legal Rights Information',
  '/messages': 'Secure Messages',
  '/progress': 'Progress Monitoring',
  '/admin/users': 'User Management',
  '/admin/content': 'Content Management',
};

const getTitle = (path: string) => {
    if (path.startsWith('/admin')) {
        return 'Admin Portal';
    }
    return pathToTitle[path] || 'EmpowerPath';
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // In a real app, you'd handle logout logic here
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="font-headline text-xl font-semibold tracking-tight">
          {getTitle(pathname)}
        </h1>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User Avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span className="font-medium">Admin User</span>
              <span className="text-xs text-muted-foreground">admin@empowerpath.com</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/dashboard"><Home />Dashboard</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="#"><Settings />Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="#"><LifeBuoy />Support</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
