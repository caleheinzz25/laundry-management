import React, { useState } from 'react';
import { 
  Shirt, 
  Waves, 
  Shirt as Iron, 
  Zap, 
  Plus, 
  Search, 
  Filter,
  ChevronRight,
  MoreVertical,
  Clock,
  DollarSign,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Service {
  id: string;
  name: string;
  category: 'Wash' | 'Dry Cleaning' | 'Ironing' | 'Specialized';
  price: number;
  unit: string;
  duration: string;
  status: 'Active' | 'Inactive';
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    id: 'SVC-001',
    name: 'Standard Wash & Fold',
    category: 'Wash',
    price: 3.50,
    unit: 'kg',
    duration: '24h',
    status: 'Active',
    description: 'Everyday laundry, professionally cleaned and neatly folded.',
    icon: <Waves className="w-6 h-6" />
  },
  {
    id: 'SVC-002',
    name: 'Executive Shirt Service',
    category: 'Ironing',
    price: 4.00,
    unit: 'pc',
    duration: '24h',
    status: 'Active',
    description: 'Laundered and pressed with starch options.',
    icon: <Iron className="w-6 h-6" />
  },
  {
    id: 'SVC-003',
    name: 'Silk & Delicate Dry Clean',
    category: 'Dry Cleaning',
    price: 15.00,
    unit: 'pc',
    duration: '48h',
    status: 'Active',
    description: 'Gentle cleaning for sensitive fabrics like silk and lace.',
    icon: <Shirt className="w-6 h-6" />
  },
  {
    id: 'SVC-004',
    name: 'Leather Jacket Treatment',
    category: 'Specialized',
    price: 45.00,
    unit: 'pc',
    duration: '5 days',
    status: 'Active',
    description: 'Deep cleaning and conditioning for genuine leather.',
    icon: <Zap className="w-6 h-6 text-amber-500" />
  },
  {
    id: 'SVC-005',
    name: 'Bedding & Linen Wash',
    category: 'Wash',
    price: 12.00,
    unit: 'set',
    duration: '24h',
    status: 'Active',
    description: 'Sanitized wash for duvet covers, sheets, and pillowcases.',
    icon: <Waves className="w-6 h-6" />
  },
  {
    id: 'SVC-006',
    name: 'Suits (2-Piece)',
    category: 'Dry Cleaning',
    price: 22.00,
    unit: 'set',
    duration: '48h',
    status: 'Active',
    description: 'Professional dry cleaning for business suits.',
    icon: <Shirt className="w-6 h-6" />
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

export function ServicesView() {
  const [filter, setFilter] = useState<string>('All');

  const filteredServices = filter === 'All' 
    ? services 
    : services.filter(s => s.category === filter);

  const categories = ['All', 'Wash', 'Dry Cleaning', 'Ironing', 'Specialized'];

  return (
    <motion.div 
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-blue-900 tracking-tight font-headline">Service Catalog</h2>
          <p className="text-slate-500 mt-1">Manage atelier offerings and standard pricing logic.</p>
        </div>
        <div className="flex gap-3">
          <motion.button 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl flex items-center gap-2 font-medium hover:bg-slate-50 transition-all"
          >
            <Tag className="w-4 h-4" />
            Bulk Price Update
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-blue-600/20 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add New Service
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all",
                filter === cat 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              )}
            >
              {cat}
            </motion.button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search catalog..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
          />
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -6, boxShadow: '0 15px 35px -10px rgba(0,0,0,0.08)' }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <motion.div 
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={cn(
                      "p-3 rounded-xl",
                      service.category === 'Wash' ? "bg-blue-50 text-blue-600" :
                      service.category === 'Dry Cleaning' ? "bg-purple-50 text-purple-600" :
                      service.category === 'Ironing' ? "bg-amber-50 text-amber-600" :
                      "bg-emerald-50 text-emerald-600"
                    )}
                  >
                    {service.icon}
                  </motion.div>
                  <motion.button 
                    whileHover={{ scale: 1.2, rotate: 90 }}
                    className="text-slate-300 hover:text-slate-600 transition-colors"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </motion.button>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                  {service.name}
                </h3>
                <p className="text-xs text-slate-400 mb-4 font-medium uppercase tracking-widest">{service.id}</p>
                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-semibold">{service.duration} turn</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-light text-slate-900">${service.price.toFixed(2)}</span>
                    <span className="text-xs text-slate-400 font-bold uppercase">/ {service.unit}</span>
                  </div>
                </div>
                <div className="h-px bg-slate-50"></div>
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter transition-all",
                    service.status === 'Active' ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                  )}>
                    {service.status}
                  </span>
                  <motion.button 
                    whileHover={{ x: 4 }}
                    className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline"
                  >
                    Quick Edit <ChevronRight className="w-3 h-3" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
