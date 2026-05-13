import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Wallet, 
  ArrowUpRight, 
  ShoppingBasket, 
  Download,
  ArrowRight,
  Zap,
  Droplets,
  Wrench,
  PieChart as PieIcon,
  ChevronRight,
  BarChart3,
  Waves
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const trajectoryData = [
  { name: 'Mon', revenue: 4000, expenses: 2400 },
  { name: 'Tue', revenue: 3000, expenses: 1398 },
  { name: 'Wed', revenue: 2000, expenses: 9800 },
  { name: 'Thu', revenue: 2780, expenses: 3908 },
  { name: 'Fri', revenue: 1890, expenses: 4800 },
  { name: 'Sat', revenue: 2390, expenses: 3800 },
  { name: 'Sun', revenue: 3490, expenses: 4300 },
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

export function ReportsView() {
  return (
    <motion.div 
      className="space-y-10 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section variants={itemVariants} className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-blue-900 font-headline uppercase italic">Financial Intelligence</h2>
          <p className="text-slate-500 mt-1 font-medium italic">Deep dive into Precision Ledger's fiscal performance and service efficiency.</p>
        </div>
        <div className="flex bg-slate-100 rounded-2xl p-1.5 shadow-inner">
          <PeriodButton label="Today" />
          <PeriodButton label="Last 7 Days" />
          <PeriodButton label="This Month" active />
          <PeriodButton label="Custom" icon={<Calendar className="w-3 h-3" />} />
        </div>
      </motion.section>

      <motion.section 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        <ReportMetric label="Net Profit" value="$24,850.00" change="+12.4%" trend="up" icon={<Wallet />} index={0} />
        <ReportMetric label="Gross Revenue" value="$41,200.50" change="+8.2%" trend="up" icon={<TrendingUp />} index={1} />
        <ReportMetric label="Total Expenses" value="$16,350.50" change="-2.4%" trend="down" icon={<ArrowUpRight className="rotate-180" />} index={2} />
        <ReportMetric label="Avg. Order Value" value="$68.45" change="+4.1%" trend="up" icon={<ShoppingBasket />} index={3} />
      </motion.section>

      <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/[0.02] border border-slate-50"
        >
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="text-xl font-black text-slate-900 font-headline">Performance Trajectory</h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Monthly revenue flow vs operating expenditures</p>
            </div>
            <div className="flex items-center gap-6">
              <LegendItem label="Revenue" color="blue" />
              <LegendItem label="Expenses" color="red" />
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trajectoryData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={15} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="expenses" stroke="#fecaca" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/[0.02] border border-slate-50 flex flex-col"
        >
          <h4 className="text-xl font-black text-slate-900 font-headline mb-8">Service Mix</h4>
          <div className="flex-1 flex flex-col justify-center gap-8">
            <MixItem label="Wash & Fold" percent={48} color="blue" index={0} />
            <MixItem label="Dry Cleaning" percent={32} color="emerald" index={1} />
            <MixItem label="Pressing & Ironing" percent={15} color="amber" index={2} />
            <MixItem label="Repairs" percent={5} color="slate" index={3} />
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 bg-blue-50/50 hover:bg-blue-50 rounded-2xl transition-all border border-blue-100/50"
          >
            Download Category Report
          </motion.button>
        </motion.div>
      </motion.section>

      <motion.section 
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/[0.02] border border-slate-50"
        >
          <div className="flex justify-between items-center mb-8 px-2">
            <h4 className="text-lg font-black text-slate-900 font-headline">Premier Clientele</h4>
            <motion.span 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 500, delay: 0.3 }}
              className="text-[9px] font-black text-blue-600 tracking-[0.3em] uppercase bg-blue-50 px-4 py-1.5 rounded-full"
            >
              Lifetime Value
            </motion.span>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-12 px-6 py-4 text-[9px] font-black text-slate-300 uppercase tracking-widest border-b border-slate-50">
              <div className="col-span-5">Client</div>
              <div className="col-span-3 text-center">Orders</div>
              <div className="col-span-4 text-right">Contribution</div>
            </div>
            <ClientRow name="Helena Adams" type="VIP Tier" orders={42} revenue="$3,240.00" initials="HA" index={0} />
            <ClientRow name="Julian Marcus" type="Regular" orders={28} revenue="$2,115.50" initials="JM" active index={1} />
            <ClientRow name="Sophia Chen" type="New Premier" orders={15} revenue="$1,890.00" initials="SC" index={2} />
          </div>
        </motion.div>

        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/[0.02] border border-slate-50"
          >
            <h4 className="text-lg font-black text-slate-900 font-headline mb-8">Operating Burn</h4>
            <div className="space-y-6">
              <BurnItem label="Utilities" value="$4,200" percent={35} color="amber" icon={<Zap />} index={0} />
              <BurnItem label="Chemicals & Supplies" value="$6,850" percent={55} color="blue" icon={<Droplets />} index={1} />
              <BurnItem label="Maintenance" value="$1,400" percent={15} color="red" icon={<Wrench />} index={2} />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="bg-blue-900 p-10 rounded-[3rem] shadow-2xl shadow-blue-900/20 text-white relative overflow-hidden group"
          >
            <div className="relative z-10">
              <h4 className="text-xl font-black font-headline mb-2 leading-tight italic">Inventory Valuation</h4>
              <p className="text-blue-100/50 text-[10px] font-bold uppercase tracking-widest mb-8 max-w-[200px]">Current stock assets held in atelier storage.</p>
              
              <div className="flex items-baseline gap-3">
                <motion.span 
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="text-4xl font-black font-headline"
                >
                  $12,480
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                  className="text-[9px] font-black px-3 py-1 bg-white/10 rounded-full uppercase tracking-widest border border-white/5"
                >
                  Real-time
                </motion.span>
              </div>

              <div className="mt-10 pt-8 border-t border-white/5 flex justify-between items-center">
                <div className="text-[9px] uppercase tracking-[0.2em] font-black opacity-60">Stock Level: Healthy</div>
                <motion.button 
                  whileHover={{ x: 4 }}
                  className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-transform group-hover:text-blue-400"
                >
                  Details <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
            <BarChart3 className="absolute -right-8 -top-8 w-48 h-48 text-white/5 group-hover:scale-110 transition-transform duration-1000" />
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
}

function PeriodButton({ label, active, icon }: any) {
  return (
    <motion.button 
      whileHover={{ scale: active ? 1 : 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "px-5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all gap-2 flex items-center rounded-xl",
        active ? "bg-white text-blue-600 shadow-xl shadow-blue-900/5" : "text-slate-400 hover:text-slate-600"
      )}
    >
      {label}
      {icon}
    </motion.button>
  );
}

function ReportMetric({ label, value, change, trend, icon, index = 0 }: any) {
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -6, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.06)' }}
      className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-900/[0.02] border border-slate-50 group"
    >
      <div className="flex justify-between items-start mb-6">
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.3 + index * 0.1 }}
          className="p-3 bg-slate-50 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors border border-slate-100 shadow-sm"
        >
          {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
        </motion.div>
        <motion.span 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + index * 0.1 }}
          className={cn(
            "flex items-center text-[9px] font-black px-3 py-1.5 rounded-full border shadow-sm",
            trend === 'up' ? "text-emerald-700 bg-emerald-50 border-emerald-100" : "text-red-700 bg-red-50 border-red-100"
          )}
        >
          {trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {change}
        </motion.span>
      </div>
      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] leading-none mb-2">{label}</p>
      <motion.h3 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
        className="text-2xl font-black text-slate-900 font-headline tracking-tight"
      >
        {value}
      </motion.h3>
    </motion.div>
  );
}

function LegendItem({ label, color }: any) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("w-2.5 h-2.5 rounded-full", color === 'blue' ? "bg-blue-600" : "bg-red-200")} />
      <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">{label}</span>
    </div>
  );
}

function MixItem({ label, percent, color, index = 0 }: any) {
  const colors: any = {
    blue: "bg-blue-600",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    slate: "bg-slate-400"
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-baseline mb-1 px-1">
        <span className="text-[11px] font-black text-slate-900 uppercase tracking-widest italic">{label}</span>
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + index * 0.1 }}
          className={cn("text-xs font-black italic", percent > 40 ? "text-blue-600" : "text-slate-400")}
        >
          {percent}%
        </motion.span>
      </div>
      <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100/50">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 + index * 0.12, ease: "easeOut" }}
          className={cn("h-full rounded-full shadow-lg shadow-blue-900/5", colors[color])} 
        />
      </div>
    </div>
  );
}

function BurnItem({ label, value, percent, color, icon, index = 0 }: any) {
  const colors: any = {
    blue: "bg-blue-600 shadow-blue-600/20",
    amber: "bg-amber-500 shadow-amber-500/20",
    red: "bg-red-500 shadow-red-500/20"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="flex items-center gap-5"
    >
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 border border-slate-100 shadow-sm shrink-0"
      >
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      </motion.div>
      <div className="flex-1 space-y-2">
        <div className="flex justify-between items-baseline">
          <p className="text-[11px] font-black italic text-slate-900 tracking-tight">{label}</p>
          <p className="text-xs font-black text-slate-400 italic">{value}</p>
        </div>
        <div className="h-1.5 w-full bg-slate-50 rounded-full border border-slate-100/50">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${percent}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.12, ease: "easeOut" }}
            className={cn("h-full rounded-full", colors[color])} 
          />
        </div>
      </div>
    </motion.div>
  );
}

function ClientRow({ name, type, orders, revenue, initials, active, index = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + index * 0.1 }}
      whileHover={{ x: 4 }}
      className={cn(
        "grid grid-cols-12 px-6 py-5 items-center transition-all rounded-[1.5rem] group border border-transparent cursor-pointer",
        active ? "bg-blue-50/50 border-blue-100/50" : "hover:bg-slate-50"
      )}
    >
      <div className="col-span-5 flex items-center gap-3">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className={cn(
            "w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-black border shadow-sm",
            active ? "bg-white text-blue-600 border-blue-100" : "bg-slate-100 text-slate-400 border-slate-200"
          )}
        >
          {initials}
        </motion.div>
        <div>
          <p className="text-sm font-black text-slate-900 leading-none">{name}</p>
          <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{type}</p>
        </div>
      </div>
      <div className="col-span-3 text-center text-xs font-black text-slate-900 font-headline italic">{orders}</div>
      <div className="col-span-4 text-right text-sm font-black text-blue-600 italic tracking-tight">{revenue}</div>
    </motion.div>
  );
}
