'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const adminNavItems = [
  { value: 'users', label: 'User Management', href: '/admin/users' },
  { value: 'content', label: 'Content Management', href: '/admin/content' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const activeTab = pathname.split('/').pop() || 'users';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Admin Portal</h2>
        <p className="text-muted-foreground">
          Manage application users, roles, and content.
        </p>
      </div>
      <Tabs value={activeTab} className="w-full">
        <TabsList>
          {adminNavItems.map((item) => (
            <TabsTrigger key={item.value} value={item.value} asChild>
              <Link href={item.href}>{item.label}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="pt-4">{children}</div>
    </div>
  );
}
