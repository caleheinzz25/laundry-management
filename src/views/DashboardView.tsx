import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  MoreVertical, 
  AlertTriangle,
  Package,
  Receipt,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'Mon', current: 60, previous: 40 },
  { name: 'Tue', current: 75, previous: 55 },
  { name: 'Wed', current: 85, previous: 45 },
  { name: 'Thu', current: 50, previous: 70 },
  { name: 'Fri', current: 90, previous: 50 },
  { name: 'Sat', current: 45, previous: 30 },
  { name: 'Sun', current: 35, previous: 20 },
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

const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

export function DashboardView() {
  return (
    <motion.div 
      className="space-y-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-blue-900 tracking-tight font-headline">Atelier Overview</h2>
          <p className="text-slate-500 mt-1">Status as of Monday, Oct 23rd, 09:42 AM</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-blue-600/20 transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Order Entry
        </motion.button>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        <MetricCard label="TODAY'S ORDERS" value="24" change="+12% vs yest." trend="up" icon={<Receipt className="text-blue-600" />} index={0} />
        <MetricCard label="TOTAL REVENUE" value="$1,240" change="+5.4%" trend="up" icon={<TrendingUp className="text-emerald-600" />} index={1} />
        <MetricCard label="IN PROCESSING" value="12" subtext="4 express orders" icon={<Zap className="text-amber-600" />} index={2} />
        <MetricCard label="READY FOR PICKUP" value="08" subtext="Notifications sent" icon={<Package className="text-blue-600" />} index={3} />
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-12 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="col-span-12 lg:col-span-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900">Revenue Velocity</h3>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-[10px] font-bold text-slate-600 border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span> Current Week
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-[10px] font-bold text-slate-400 border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-slate-300"></span> Previous Week
              </span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="previous" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="current" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-red-50 p-6 rounded-2xl border-l-4 border-red-500 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4 text-red-700">
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 1.2, repeat: Infinity, repeatDelay: 4 }}
              >
                <AlertTriangle className="w-5 h-5" />
              </motion.div>
              <h4 className="font-bold text-sm">Critical Stock Alert</h4>
            </div>
            <p className="text-red-900 text-sm font-medium mb-1">Detergent - Ultra Soft</p>
            <div className="flex justify-between items-center">
              <p className="text-red-600 text-xs">Only 1.2kg remaining in main bin</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter hover:bg-red-700 transition"
              >
                Refill Now
              </motion.button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-slate-50 p-6 rounded-2xl shadow-sm border border-slate-100 flex-1"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-slate-900">Urgent Requests</h4>
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 25, delay: 0.8 }}
                className="bg-amber-100 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-bold"
              >
                2 Active
              </motion.span>
            </div>
            <div className="space-y-4">
              <UrgentItem title="Order #8842 - Smith, J." status="Overdue by 15 mins" type="overdue" />
              <UrgentItem title="Order #8845 - Miller, R." status="Due in 45 mins" type="due" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-900">Recent Ledger Entries</h3>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All Activity</button>
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-12 px-6 py-2 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
            <div className="col-span-1">ID</div>
            <div className="col-span-3">Customer</div>
            <div className="col-span-3">Services</div>
            <div className="col-span-2 text-right">Value</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-1"></div>
          </div>
          
          <LedgerRow id="#8850" name="Julian Voss" type="Premium Member" services={['Dry Clean (2)', 'Ironing']} value="$45.00" status="Processing" img="https://i.pravatar.cc/150?u=julian" index={0} />
          <LedgerRow id="#8849" name="Sarah Almani" type="Walk-in" services={['Wash & Fold (8kg)']} value="$22.50" status="Ready" initials="SA" index={1} />
          <LedgerRow id="#8848" name="Marcus Thorne" type="Subscription" services={['Bedding Set (XL)']} value="$38.00" status="Completed" img="https://i.pravatar.cc/150?u=marcus" index={2} />
          <LedgerRow id="#8847" name="Elena Kovic" type="New Customer" services={['Suit (3-piece)']} value="$55.00" status="Processing" initials="EK" index={3} />
        </div>
      </motion.section>
    </motion.div>
  );
}

function MetricCard({ label, value, change, trend, subtext, icon, index = 0 }: any) {
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
      transition={{ duration: 0.25 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 group"
    >
      <div className="flex justify-between items-start">
        <span className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">{label}</span>
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.3 + index * 0.1 }}
          className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors"
        >
          {icon}
        </motion.div>
      </div>
      <div className="mt-4">
        <div className="flex items-baseline gap-2">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1, ease: "easeOut" }}
            className="text-4xl font-light text-slate-900"
          >
            {value}
          </motion.span>
          {change && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className={cn("text-[10px] font-bold", trend === 'up' ? "text-emerald-600" : "text-amber-600")}
            >
              {change}
            </motion.span>
          )}
        </div>
        {subtext && <p className="text-[10px] text-slate-400 mt-1 font-medium">{subtext}</p>}
      </div>
    </motion.div>
  );
}

function UrgentItem({ title, status, type }: any) {
  return (
    <motion.div 
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
      className="bg-white p-3 rounded-xl border border-slate-100 flex items-center gap-3 cursor-pointer"
    >
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center",
        type === 'overdue' ? "bg-red-50 text-red-500" : "bg-blue-50 text-blue-500"
      )}>
        <motion.div
          animate={type === 'overdue' ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
        >
          <Zap className="w-5 h-5 fill-current" />
        </motion.div>
      </div>
      <div>
        <p className="text-xs font-bold text-slate-900">{title}</p>
        <p className={cn("text-[10px] font-semibold", type === 'overdue' ? "text-red-500" : "text-amber-600")}>
          {status}
        </p>
      </div>
    </motion.div>
  );
}

function LedgerRow({ id, name, type, services, value, status, img, initials, index = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.7 + index * 0.08 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 15px -3px rgba(0,0,0,0.06)' }}
      className="grid grid-cols-12 items-center bg-white px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-blue-50"
    >
      <div className="col-span-1 font-mono text-[10px] text-slate-400">{id}</div>
      <div className="col-span-3 flex items-center gap-3">
        {img ? (
          <img src={img} className="w-8 h-8 rounded-full object-cover border border-slate-100" alt={name} />
        ) : (
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-[10px]">
            {initials}
          </div>
        )}
        <div>
          <p className="text-sm font-bold text-slate-900 leading-tight">{name}</p>
          <p className="text-[10px] text-slate-400">{type}</p>
        </div>
      </div>
      <div className="col-span-3">
        <div className="flex flex-wrap gap-1">
          {services.map((s: string) => (
            <span key={s} className="bg-slate-50 px-2 py-0.5 rounded text-[10px] font-medium text-slate-500 border border-slate-100">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="col-span-2 text-right font-bold text-slate-900">{value}</div>
      <div className="col-span-2 flex justify-center">
        <span className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter",
          status === 'Processing' ? "bg-blue-50 text-blue-700" : 
          status === 'Ready' ? "bg-emerald-50 text-emerald-700" : 
          "bg-slate-100 text-slate-500"
        )}>
          {status}
        </span>
      </div>
      <div className="col-span-1 text-right">
        <button className="text-slate-300 group-hover:text-blue-600 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
