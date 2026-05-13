import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  ChevronRight, 
  Mail, 
  Phone, 
  TrendingUp, 
  Calendar, 
  StickyNote, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Star,
  Edit3
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const customers = [
  { id: 1, name: 'Eleanor Abbott', email: 'eleanor.a@outlook.com', phone: '+1 415-555-0182', status: 'Regular', orders: 42, last: 'Oct 12, 2023', initials: 'EA', ltv: '$2,410.50', rate: 'Every 8 Days', notes: 'Allergic to scented soap. Use hypoallergenic detergent only. Prefers extra starch on button-down collars.' },
  { id: 2, name: 'Marcus Wright', phone: '+1 555-0129', status: 'Walk-in', orders: 3, last: 'Sep 28, 2023', initials: 'MW' },
  { id: 3, name: 'Julian Rossi', email: 'j.rossi@finance.co', status: 'VIP', orders: 128, last: 'Today, 09:14', initials: 'JR' },
  { id: 4, name: 'Sarah Chen', email: 'sarah.chen@tech.io', status: 'Regular', orders: 12, last: 'Oct 05, 2023', initials: 'SC' },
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

export function CustomersView() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = customers.find(c => c.id === selectedId) || customers[0];

  return (
    <motion.div 
      className="space-y-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-blue-900 font-headline">Customer Database</h2>
          <p className="text-slate-500 mt-2 font-medium">Manage your laundry atelier's client relationships and preferences.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-blue-600/20 transition-colors flex items-center gap-2"
        >
          <UserPlus className="w-5 h-5" />
          Add New Customer
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-12 gap-10">
        <motion.div 
          variants={itemVariants}
          className="col-span-12 lg:col-span-8 space-y-6"
        >
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Filter by</span>
            <div className="flex gap-2">
              <FilterTab label="All Clients" active />
              <FilterTab label="Regulars" />
              <FilterTab label="Walk-ins" />
              <FilterTab label="VIP" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100"
          >
            <div className="grid grid-cols-6 px-8 py-5 bg-slate-50/50 text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100">
              <div className="col-span-2">Client Identity</div>
              <div>Status</div>
              <div className="text-center">Total Orders</div>
              <div className="text-right">Last Order</div>
              <div className="text-right">Action</div>
            </div>

            <div className="divide-y divide-slate-50">
              {customers.map((c, idx) => (
                <motion.div 
                  key={c.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.08 }}
                  onClick={() => setSelectedId(c.id)}
                  whileHover={{ backgroundColor: 'rgba(248,250,252,1)' }}
                  className={cn(
                    "grid grid-cols-6 px-8 py-6 items-center transition-colors cursor-pointer group",
                    selectedId === c.id ? "bg-blue-50/50" : ""
                  )}
                >
                  <div className="col-span-2 flex items-center gap-4">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-[11px]",
                        c.status === 'VIP' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                      )}
                    >
                      {c.initials}
                    </motion.div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm leading-tight">{c.name}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{c.email || c.phone}</div>
                    </div>
                  </div>
                  <div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest",
                      c.status === 'VIP' ? "bg-amber-100 text-amber-700" : 
                      c.status === 'Regular' ? "bg-emerald-100 text-emerald-700" : 
                      "bg-slate-100 text-slate-500"
                    )}>
                      {c.status}
                    </span>
                  </div>
                  <motion.div 
                    className="text-center font-headline text-lg font-bold text-blue-600"
                    key={`orders-${c.id}`}
                  >
                    {c.orders}
                  </motion.div>
                  <div className="text-right text-[11px] text-slate-400 font-semibold">{c.last}</div>
                  <div className="text-right">
                    <motion.div
                      animate={selectedId === c.id ? { x: 4 } : { x: 0 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <ChevronRight className={cn(
                        "w-5 h-5 ml-auto transition-all",
                        selectedId === c.id ? "text-blue-600" : "text-slate-300 group-hover:text-blue-400"
                      )} />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <aside className="col-span-12 lg:col-span-4 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selected.id}
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white rounded-[2.5rem] shadow-xl shadow-blue-900/5 p-8 border border-blue-100/20"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="space-y-1.5">
                  <motion.span 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-[10px] font-extrabold text-blue-600 uppercase tracking-[0.25em]"
                  >
                    Active Selection
                  </motion.span>
                  <motion.h3 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="text-2xl font-black font-headline text-slate-900"
                  >
                    {selected.name}
                  </motion.h3>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                    {selected.email && <span className="flex items-center gap-1 text-xs"><Mail className="w-3 h-3" /> {selected.email}</span>}
                    {selected.phone && <span className="flex items-center gap-1 text-xs"><Phone className="w-3 h-3" /> {selected.phone}</span>}
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <Edit3 className="w-4 h-4" />
                </motion.button>
              </div>

              {selected.ltv ? (
                <motion.div 
                  className="grid grid-cols-2 gap-4 mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="bg-slate-50/80 p-4 rounded-3xl border border-slate-100 flex flex-col justify-between h-24">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lifetime Value</p>
                    <motion.p 
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="text-xl font-black font-headline text-blue-600"
                    >
                      {selected.ltv}
                    </motion.p>
                  </div>
                  <div className="bg-slate-50/80 p-4 rounded-3xl border border-slate-100 flex flex-col justify-between h-24">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Return Rate</p>
                    <motion.p 
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.35, type: "spring" }}
                      className="text-xl font-black font-headline text-emerald-600"
                    >
                      {selected.rate}
                    </motion.p>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-slate-50 rounded-3xl p-8 mb-8 text-center space-y-4">
                  <p className="text-xs font-medium text-slate-400">Complete their profile to see analytics</p>
                  <button className="text-blue-600 text-xs font-bold hover:underline">Setup Details</button>
                </div>
              )}

              {selected.notes && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  className="mb-8 p-6 bg-amber-50/50 rounded-3xl border-l-[6px] border-amber-400 relative overflow-hidden"
                >
                  <div className="flex items-center gap-2 mb-3 text-amber-700">
                    <StickyNote className="w-4 h-4" />
                    <h4 className="text-[10px] font-bold uppercase tracking-wider">Permanent Notes</h4>
                  </div>
                  <p className="text-xs text-amber-900/80 font-medium italic leading-relaxed relative z-10">
                    "{selected.notes}"
                  </p>
                  <Star className="absolute -right-2 -top-2 w-12 h-12 text-amber-200/40 rotate-12" />
                </motion.div>
              )}

              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <div className="flex items-center justify-between px-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Recent Activity</h4>
                  <button className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-tighter">View All</button>
                </div>
                <div className="space-y-2">
                  <ActivityItem title="Premium Dry Clean" info="Oct 12 • $45.00" index={0} />
                  <ActivityItem title="Wash & Fold (12kg)" info="Oct 04 • $32.50" index={1} />
                  <ActivityItem title="Express Pressing" info="Sep 25 • $18.00" index={2} />
                </div>
              </motion.div>

              <div className="mt-10 pt-6 border-t border-slate-100">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold text-[11px] uppercase tracking-[0.2em] rounded-2xl transition-all shadow-lg shadow-slate-900/20"
                >
                  Create New Ticket
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </motion.div>
  );
}

function FilterTab({ label, active }: any) {
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-5 py-2 rounded-full text-[10px] font-bold transition-all shadow-sm",
        active 
          ? "bg-blue-600 text-white shadow-blue-600/10" 
          : "bg-white text-slate-400 hover:bg-slate-100 border border-slate-100"
      )}
    >
      {label}
    </motion.button>
  );
}

function ActivityItem({ title, info, index = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.08 }}
      whileHover={{ x: 4 }}
      className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl hover:bg-blue-50/50 transition-colors cursor-pointer group"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-emerald-500 shadow-sm border border-slate-100">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">{title}</p>
          <p className="text-[10px] text-slate-400 font-semibold">{info}</p>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-blue-400 transition-colors" />
    </motion.div>
  );
}
