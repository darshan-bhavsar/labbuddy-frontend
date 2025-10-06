'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Users, 
  Building2, 
  FileText, 
  TestTube, 
  Settings,
  LogOut,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { logout } from '@/lib/auth';

interface SidebarProps {
  userRole: string;
}

const Sidebar: React.FC<SidebarProps> = ({ userRole }) => {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home, roles: ['LAB_ADMIN', 'LAB_STAFF', 'HOSPITAL_USER'] },
    { name: 'Patients', href: '/patients', icon: Users, roles: ['LAB_ADMIN', 'LAB_STAFF'] },
    { name: 'Hospitals', href: '/hospitals', icon: Building2, roles: ['LAB_ADMIN'] },
    { name: 'Reports', href: '/reports', icon: FileText, roles: ['LAB_ADMIN', 'LAB_STAFF', 'HOSPITAL_USER'] },
    { name: 'Tests', href: '/tests', icon: TestTube, roles: ['LAB_ADMIN'] },
    { name: 'Settings', href: '/settings', icon: Settings, roles: ['LAB_ADMIN', 'LAB_STAFF'] },
  ];

  const filteredNavigation = navigation.filter(item => 
    item.roles.includes(userRole)
  );

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900">
      <div className="flex h-16 items-center px-6">
        <h1 className="text-xl font-bold text-white">LabBuddy</h1>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="border-t border-gray-700 p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-700"
          onClick={logout}
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign out
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
