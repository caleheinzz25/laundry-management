import React from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { 
  LayoutDashboard, 
  Receipt, 
  Users, 
  Package, 
  Shirt, 
  BarChart3, 
  Settings,
  Bell,
  UserCircle,
  Search,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

type ViewType = 'dashboard' | 'orders' | 'customers' | 'inventory' | 'services' | 'reports' | 'settings';

const menuItems = [
  { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { id: 'orders' as ViewType, label: 'Orders', icon: Receipt, to: '/orders' },
  { id: 'customers' as ViewType, label: 'Customers', icon: Users, to: '/customers' },
  { id: 'inventory' as ViewType, label: 'Inventory', icon: Package, to: '/inventory' },
  { id: 'services' as ViewType, label: 'Services', icon: Shirt, to: '/services' },
  { id: 'reports' as ViewType, label: 'Reports', icon: BarChart3, to: '/reports' },
  { id: 'settings' as ViewType, label: 'Settings', icon: Settings, to: '/settings' },
] as const;

export function Sidebar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const getIsActive = (to: string) => {
    if (to === '/') return currentPath === '/';
    return currentPath.startsWith(to);
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-slate-200/50 bg-slate-50/80 backdrop-blur-xl z-40 flex flex-col">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-6 py-8"
      >
        <h1 className="text-xl font-bold tracking-tight text-blue-900 font-headline">Precision Ledger</h1>
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Laundry Atelier</p>
      </motion.div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item, index) => {
          const isActive = getIsActive(item.to);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                to={item.to}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm relative",
                  isActive 
                    ? "text-blue-700 bg-blue-50/50 font-bold" 
                    : "text-slate-500 hover:text-blue-600 hover:bg-slate-100"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-blue-50/50 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <item.icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-2")} />
                  <span>{item.label}</span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="p-4 mt-auto"
      >
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-slate-100/50 p-4 rounded-xl flex items-center gap-3 border border-slate-200/30 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            AM
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">Alex Mercer</p>
            <p className="text-[10px] text-slate-500 truncate">Manager</p>
          </div>
        </motion.div>
      </motion.div>
    </aside>
  );
}

export function Header() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  
  const getTitle = () => {
    const item = menuItems.find(m => {
      if (m.to === '/') return currentPath === '/';
      return currentPath.startsWith(m.to);
    });
    return item?.label || 'Dashboard';
  };

  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 right-0 left-64 h-16 flex justify-between items-center px-8 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm"
    >
      <div className="flex items-center gap-4 bg-slate-100/50 px-4 py-2 rounded-xl w-96 group focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
        <Search className="w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search orders, customers, or items..." 
          className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" 
        />
      </div>

      <div className="flex items-center gap-6">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative cursor-pointer text-slate-600 hover:text-blue-600 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 500 }}
            className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"
          />
        </motion.div>
        <div className="h-8 w-px bg-slate-200"></div>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-blue-600 transition-colors"
        >
          <span className="text-xs font-medium mr-1">Profile</span>
          <UserCircle className="w-6 h-6" />
        </motion.div>
      </div>
    </motion.header>
  );
}
