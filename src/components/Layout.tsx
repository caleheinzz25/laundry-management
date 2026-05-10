import React, { useState } from 'react';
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
  LogOut,
  Plus,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Zap,
  MoreVertical,
  History,
  QrCode,
  CheckCircle2,
  Waves,
  Shirt as IronIcon,
  ShieldCheck,
  Smartphone,
  MessageCircle,
  Printer,
  Mail,
  Palette,
  BadgeCheck,
  CreditCard,
  Building,
  UserCheck,
  Trash2,
  Edit2,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Calendar,
  X,
  Minus,
  Wallet,
  ScanQrCode,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Re-mapping some Material icons to Lucide equivalents
// ... (rest of the code)

export type ViewType = 'dashboard' | 'orders' | 'customers' | 'inventory' | 'services' | 'reports' | 'settings';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

export function Sidebar({ activeView, setActiveView }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: Receipt },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'services', label: 'Services', icon: Shirt },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-slate-200/50 bg-slate-50/80 backdrop-blur-xl z-40 flex flex-col">
      <div className="px-6 py-8">
        <h1 className="text-xl font-bold tracking-tight text-blue-900 font-headline">Precision Ledger</h1>
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Laundry Atelier</p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm",
                isActive 
                  ? "text-blue-700 bg-blue-50/50 font-bold" 
                  : "text-slate-500 hover:text-blue-600 hover:bg-slate-100"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-2")} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-100/50 p-4 rounded-xl flex items-center gap-3 border border-slate-200/30">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            AM
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">Alex Mercer</p>
            <p className="text-[10px] text-slate-500 truncate">Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

interface HeaderProps {
  viewTitle: string;
}

export function Header({ viewTitle }: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 flex justify-between items-center px-8 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
      <div className="flex items-center gap-4 bg-slate-100/50 px-4 py-2 rounded-xl w-96 group focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
        <Search className="w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search orders, customers, or items..." 
          className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" 
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer text-slate-600 hover:text-blue-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </div>
        <div className="h-8 w-px bg-slate-200"></div>
        <div className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-blue-600 transition-colors">
          <span className="text-xs font-medium mr-1">Profile</span>
          <UserCircle className="w-6 h-6" />
        </div>
      </div>
    </header>
  );
}
