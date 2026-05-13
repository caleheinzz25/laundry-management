import React from 'react';
import { 
  Plus, 
  History, 
  AlertTriangle, 
  Waves, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const inventoryItems = [
  { id: 1, name: 'Eco-Fresh Detergent', category: 'Detergents', qty: '1.2', unit: 'Liters', min: '5.0L', status: 'Low Stock', img: 'https://images.unsplash.com/photo-1610557892470-55d9e80e0bce?auto=format&fit=crop&q=80&w=150' },
  { id: 2, name: 'Velvet Silk Softener', category: 'Softeners', qty: '18.5', unit: 'Liters', min: '4.0L', status: 'In Stock', img: 'https://images.unsplash.com/photo-1549465220-1d8c97924507?auto=format&fit=crop&q=80&w=150' },
  { id: 3, name: 'Luxury Hanger Tags', category: 'Packaging', qty: '0', unit: 'Pieces', min: '500pcs', status: 'Out of Stock', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=150' },
  { id: 4, name: 'Enzyme Spot Remover', category: 'Detergents', qty: '2.5', unit: 'kg', min: '2.0kg', status: 'Reorder Pending', img: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d1e?auto=format&fit=crop&q=80&w=150' },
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

export function InventoryView() {
  return (
    <motion.div 
      className="space-y-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-headline">Inventory Overview</h2>
          <p className="text-slate-500 mt-2 text-sm max-w-md">Orchestrating the flow of premium detergents and atelier supplies for meticulous care.</p>
        </div>
        <div className="flex gap-3">
          <motion.button 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all text-xs font-bold text-slate-600 uppercase tracking-widest"
          >
            <History className="w-4 h-4" />
            Record Usage
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white shadow-xl shadow-blue-600/20 transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <Plus className="w-4 h-4" />
            Add Stock
          </motion.button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-12 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
          className="col-span-12 lg:col-span-7 bg-red-50 p-10 rounded-[2.5rem] flex justify-between items-center relative overflow-hidden group border border-red-100"
        >
          <div className="relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-red-700 font-black text-[10px] uppercase tracking-[0.25em] bg-white/80 px-4 py-1.5 rounded-full shadow-sm"
            >
              Urgent Alert
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="text-4xl font-black text-red-900 mt-6 font-headline"
            >
              03 Items
            </motion.h3>
            <p className="text-red-800/70 mt-2 font-medium">Critically low and requiring immediate replenishment.</p>
            <motion.button 
              whileHover={{ x: 4 }}
              className="mt-8 flex items-center gap-2 text-red-700 font-bold text-sm transition-transform"
            >
              Review Alerts <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
          >
            <AlertTriangle className="absolute -right-8 -bottom-8 w-48 h-48 text-red-900/5 group-hover:scale-110 transition-transform duration-700" />
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-12 lg:col-span-5 bg-emerald-50 p-10 rounded-[2.5rem] flex flex-col justify-between border border-emerald-100"
        >
          <div className="flex justify-between items-start">
            <motion.div 
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
              className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-emerald-600 shadow-sm"
            >
              <Waves className="w-6 h-6" />
            </motion.div>
            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Bulk Capacity</span>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mt-6">
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="text-4xl font-black text-emerald-900 font-headline"
              >
                124
              </motion.span>
              <span className="text-emerald-700 font-bold text-lg">Liters</span>
            </div>
            <p className="text-emerald-800/60 text-[11px] mt-1 font-bold lowercase italic">Total Active Liquid Supplies</p>
          </div>
          <div className="mt-8 h-2.5 w-full bg-emerald-900/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
              className="h-full bg-emerald-500 rounded-full" 
            />
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-2 p-8 border-b border-slate-50"
        >
          <FilterPill label="All Supplies" active />
          <FilterPill label="Detergents" />
          <FilterPill label="Softeners" />
          <FilterPill label="Packaging" />
          <FilterPill label="Equipment" />
          <div className="ml-auto flex items-center gap-4">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Sort by:</span>
            <select className="bg-transparent border-none text-xs font-black focus:ring-0 cursor-pointer text-slate-900 uppercase tracking-tighter">
              <option>Status: Lowest First</option>
              <option>Alpha: A-Z</option>
              <option>Stock Level: High-Low</option>
            </select>
          </div>
        </motion.div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2 px-8 pb-4">
            <thead>
              <tr className="text-slate-400 uppercase text-[10px] font-bold tracking-[0.2em]">
                <th className="py-6 px-4">Item Name</th>
                <th className="py-6 px-4">Category</th>
                <th className="py-6 px-4">Quantity</th>
                <th className="py-6 px-4">Min Stock</th>
                <th className="py-6 px-4">Status</th>
                <th className="py-6 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item, idx) => (
                <motion.tr 
                  key={item.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.005 }}
                  className="bg-slate-50/50 hover:bg-blue-50/30 transition-colors group cursor-pointer border border-slate-100"
                >
                  <td className="py-5 px-4 rounded-l-3xl">
                    <div className="flex items-center gap-4">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center overflow-hidden border border-slate-100"
                      >
                        <img alt={item.name} className="w-full h-full object-cover opacity-80" src={item.img} />
                      </motion.div>
                      <span className="font-bold text-sm text-slate-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <span className="bg-slate-200/50 px-3 py-1.5 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-5 px-4">
                    <div className="flex flex-col leading-none">
                      <span className={cn(
                        "text-xl font-bold font-headline",
                        item.status === 'Out of Stock' ? "text-red-500" : "text-slate-900"
                      )}>{item.qty}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{item.unit}</span>
                    </div>
                  </td>
                  <td className="py-5 px-4 font-bold text-xs text-slate-400">{item.min}</td>
                  <td className="py-5 px-4">
                    <span className={cn(
                      "px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit shadow-sm",
                      item.status === 'Low Stock' ? "bg-red-50 text-red-600" :
                      item.status === 'In Stock' ? "bg-emerald-50 text-emerald-600" :
                      item.status === 'Out of Stock' ? "bg-slate-900 text-white" :
                      "bg-amber-50 text-amber-600"
                    )}>
                      {item.status !== 'Out of Stock' && <motion.span 
                        animate={item.status === 'Low Stock' ? { scale: [1, 1.5, 1] } : {}}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={cn("w-1.5 h-1.5 rounded-full", 
                          item.status === 'Low Stock' ? "bg-red-600" : 
                          item.status === 'In Stock' ? "bg-emerald-600" : "bg-amber-600"
                        )} 
                      />}
                      {item.status}
                    </span>
                  </td>
                  <td className="py-5 px-4 rounded-r-3xl text-right">
                    <motion.button 
                      whileHover={{ scale: 1.2 }}
                      className="text-slate-300 hover:text-blue-600 transition-colors"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="p-8 flex justify-between items-center text-[10px] font-extrabold text-slate-400 uppercase tracking-widest border-t border-slate-50"
        >
          <span>Showing 1-12 of 48 supplies</span>
          <div className="flex gap-2">
            <PaginationButton icon={<ChevronLeft className="w-4 h-4" />} />
            <PaginationButton label="1" active />
            <PaginationButton label="2" />
            <PaginationButton icon={<ChevronRight className="w-4 h-4" />} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function FilterPill({ label, active }: any) {
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-5 py-2.5 rounded-full text-[10px] font-bold transition-all uppercase tracking-[0.1em]",
        active 
          ? "bg-blue-600 text-white shadow-xl shadow-blue-600/10" 
          : "bg-slate-50 text-slate-400 hover:bg-slate-100"
      )}
    >
      {label}
    </motion.button>
  );
}

function PaginationButton({ label, icon, active }: any) {
  return (
    <motion.button 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "w-9 h-9 rounded-xl flex items-center justify-center transition-all text-[11px] font-black leading-none",
        active 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10" 
          : "bg-white border border-slate-100 text-slate-400 hover:bg-slate-50 shadow-sm"
      )}
    >
      {label || icon}
    </motion.button>
  );
}
