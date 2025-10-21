'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart,
  Briefcase,
  FileText,
  Home,
  LayoutGrid,
  Menu,
  PencilRuler,
  Settings,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '../logo';
import { UserRole } from '@/types';
import { ScrollArea } from '../ui/scroll-area';

const candidateNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/dashboard/resume', label: 'Resume Analysis', icon: FileText },
  { href: '/dashboard/editor', label: 'Resume Editor', icon: PencilRuler },
  { href: '/dashboard/jobs', label: 'Recommended Jobs', icon: Briefcase },
  { href: '/dashboard/applications', label: 'My Applications', icon: BarChart },
  { href: '/dashboard/mock-test', label: 'Mock Interview', icon: PencilRuler },
];

const hrNavItems = [
  { href: '/dashboard/hr', label: 'Dashboard', icon: LayoutGrid },
  { href: '/dashboard/hr/applications', label: 'Applications', icon: Briefcase },
  { href: '/dashboard/hr/candidates', label: 'Candidates', icon: Users },
];

const adminNavItems = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutGrid },
  { href: '/dashboard/admin/users', label: 'Manage Users', icon: Users },
  { href: '/dashboard/admin/jobs', label: 'Manage Jobs', icon: Briefcase },
];

const navItemsByRole = {
  candidate: candidateNavItems,
  hr: hrNavItems,
  admin: adminNavItems,
};

export function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const navItems = navItemsByRole[role] || [];

  const NavContent = () => (
    <nav className="flex flex-col gap-2">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} passHref>
          <Button
            variant={pathname === item.href ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            asChild
          >
            <div>
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </div>
          </Button>
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open navigation</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col p-0">
             <div className="p-4 border-b">
                <Logo />
            </div>
            <ScrollArea className="flex-1 p-4">
              <NavContent />
            </ScrollArea>
             <div className="mt-auto p-4 border-t">
                <Link href="/dashboard/settings" passHref>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </a>
                  </Button>
                </Link>
             </div>
          </SheetContent>
        </Sheet>
      </div>
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex h-full flex-col border-r bg-card p-4">
          <div className="mb-6">
            <Logo />
          </div>
          <ScrollArea className="flex-1">
            <NavContent />
          </ScrollArea>
          <div className="mt-auto">
            <Link href="/dashboard/settings" passHref>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <a>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </a>
                </Button>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
