import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  UserPlus, 
  History, 
  Shirt, 
  Shirt as IronIcon, 
  Zap, 
  ClipboardList,
  Minus,
  Trash2,
  Wallet,
  Building,
  QrCode,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const LaundryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 6a6 6 0 0 1 6 6" />
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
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

export function OrderEntryView() {
  const [items, setItems] = useState([
    { id: 1, name: 'Wash & Fold', sub: 'Standard Load', price: 12.50, qty: 5.0, unit: 'kg' },
    { id: 2, name: 'Dry Clean - Suit', sub: '2-piece silk blend', price: 18.00, qty: 1, unit: 'unit' },
  ]);

  const subtotal = items.reduce((acc, item) => acc + item.price, 0);
  const tax = subtotal * 0.1;
  const surcharge = 15.25;
  const total = subtotal + tax + surcharge;

  return (
    <div className="flex gap-8">
      {/* Left Section */}
      <motion.div 
        className="flex-1 space-y-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.header variants={itemVariants} className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight font-headline">New Order Entry</h1>
            <p className="text-slate-500 mt-1 text-sm">Configure service parameters for the current session.</p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            className="text-right"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Transaction ID</span>
            <p className="font-headline font-bold text-lg text-slate-900">#PL-88291</p>
          </motion.div>
        </motion.header>

        <motion.section 
          variants={itemVariants}
          className="bg-slate-50/50 rounded-2xl p-6 flex items-center justify-between gap-6 border border-slate-200/50 backdrop-blur-sm"
        >
          <div className="flex-1 space-y-2">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-widest ml-1">Customer Lookup</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                className="w-full bg-white border-none rounded-xl py-4 pl-12 pr-4 text-sm shadow-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none" 
                placeholder="Search by name or phone number..." 
              />
            </div>
          </div>
          <div className="flex flex-col justify-end pt-6">
            <motion.button 
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-emerald-700 font-bold text-sm px-6 py-4 rounded-xl border border-emerald-100 hover:bg-emerald-50 transition-all flex items-center gap-2 shadow-sm"
            >
              <UserPlus className="w-5 h-5" />
              Quick Create Walk-in
            </motion.button>
          </div>
        </motion.section>

        <motion.section variants={itemVariants}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Select Services</h2>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 rounded-full text-[10px] font-bold bg-blue-600 text-white shadow-md shadow-blue-600/10 uppercase tracking-widest">All Services</button>
              <button className="px-4 py-1.5 rounded-full text-[10px] font-bold bg-white text-slate-400 hover:bg-slate-50 transition-colors uppercase tracking-widest border border-slate-100">Popular</button>
            </div>
          </div>
          
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            variants={containerVariants}
          >
            <ServiceCard 
              label="Wash & Fold" 
              desc="Standard 24h turnaround" 
              price="$2.50 / kg" 
              icon={<LaundryIcon />} 
              color="blue"
              index={0}
            />
            <ServiceCard 
              label="Dry Clean" 
              desc="Per piece handling" 
              price="From $5.00" 
              icon={<Shirt className="w-6 h-6" />} 
              color="emerald"
              index={1}
            />
            <ServiceCard 
              label="Ironing" 
              desc="Steam press finishing" 
              price="$1.50 / piece" 
              icon={<IronIcon className="w-6 h-6" />} 
              color="amber"
              index={2}
            />
            <ServiceCard 
              label="Express" 
              desc="6-hour priority service" 
              price="+50% Surcharge" 
              icon={<Zap className="w-6 h-6" />} 
              color="indigo"
              active
              index={3}
            />
          </motion.div>
        </motion.section>

        <motion.section 
          variants={itemVariants}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="text-slate-400 w-5 h-5" />
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Special Instructions</h2>
          </div>
          <textarea 
            className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 min-h-[100px] outline-none" 
            placeholder="Example: No fabric softener, delicate items, hanging only..."
          />
        </motion.section>
      </motion.div>

      {/* Right Panel */}
      <motion.div 
        className="w-96 flex flex-col gap-6"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="bg-white rounded-[2rem] shadow-xl shadow-blue-900/5 overflow-hidden flex flex-col h-full border border-slate-100">
          <div className="p-6 bg-slate-50/50 border-b border-slate-100">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-blue-900 font-headline">Current Order</h2>
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 25, delay: 0.6 }}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-extrabold rounded-full"
              >
                3 ITEMS
              </motion.span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {items.map((item, idx) => (
              <motion.div 
                key={item.id} 
                className="space-y-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.15 }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.sub}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-900">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </motion.button>
                      <span className="text-xs font-bold px-2">{item.qty.toFixed(1)} <span className="text-[10px] text-slate-400 font-normal ml-0.5">{item.unit}</span></span>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </motion.button>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
                {idx < items.length - 1 && <hr className="border-slate-50" />}
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100/50"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />
                  <p className="text-xs font-bold text-blue-700">Express Surcharge</p>
                </div>
                <p className="text-xs font-bold text-blue-700">+${surcharge.toFixed(2)}</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="p-6 bg-slate-50/50 space-y-6"
          >
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="font-bold text-slate-900">Total Amount</span>
                <motion.span 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 300 }}
                  className="font-extrabold text-2xl text-blue-600 font-headline"
                >
                  ${total.toFixed(2)}
                </motion.span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em] ml-1">Select Payment Method</p>
              <div className="grid grid-cols-3 gap-2">
                <PaymentButton label="Cash" icon={<Wallet className="w-5 h-5" />} active index={0} />
                <PaymentButton label="Transfer" icon={<Building className="w-5 h-5" />} index={1} />
                <PaymentButton label="QRIS" icon={<QrCode className="w-5 h-5" />} index={2} />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xl shadow-blue-600/20 transition-colors"
            >
              Create Order & Print Receipt
            </motion.button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-[11px] text-emerald-800 font-medium leading-relaxed">
            Orders over $50 qualify for free home delivery. Suggest the "Premium Care" add-on for silk items.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function ServiceCard({ label, desc, price, icon, color, active, index = 0 }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    indigo: "bg-indigo-600 text-white"
  };

  return (
    <motion.button 
      variants={itemVariants}
      whileHover={{ y: -4, boxShadow: active ? '0 20px 40px -10px rgba(37,99,235,0.3)' : '0 15px 30px -10px rgba(0,0,0,0.08)' }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group p-6 rounded-2xl border transition-all text-left flex flex-col gap-4 relative overflow-hidden",
        active 
          ? "bg-blue-600 border-transparent shadow-xl shadow-blue-600/20" 
          : "bg-white border-transparent hover:border-blue-100"
      )}
    >
      <motion.div 
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center transition-transform",
          active ? "bg-white/20 text-white" : colors[color]
        )}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon}
      </motion.div>
      <div>
        <p className={cn("font-bold text-sm", active ? "text-white" : "text-slate-900")}>{label}</p>
        <p className={cn("text-[10px] mt-1 line-clamp-1", active ? "text-blue-100" : "text-slate-400")}>{desc}</p>
      </div>
      <p className={cn("text-[11px] font-bold mt-auto", active ? "text-white" : "text-blue-600")}>{price}</p>
      {active && <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -right-4 -top-4 w-12 h-12 bg-white/10 rounded-full blur-xl" 
      />}
    </motion.button>
  );
}

function PaymentButton({ label, icon, active, index = 0 }: any) {
  return (
    <motion.button 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + index * 0.08 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 transition-all",
        active 
          ? "border-blue-600 bg-white text-blue-600 shadow-lg shadow-blue-600/5" 
          : "border-transparent bg-white hover:border-slate-100 text-slate-400"
      )}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </motion.button>
  );
}
