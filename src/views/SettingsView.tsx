import React from 'react';
import { 
  Store, 
  BadgeCheck, 
  BellRing, 
  Palette, 
  Smartphone, 
  MessageCircle, 
  Printer, 
  Mail, 
  Search, 
  Bell, 
  UserCircle,
  Camera,
  Trash2,
  Plus,
  CheckCircle2,
  Edit2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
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

export function SettingsView() {
  return (
    <motion.div 
      className="space-y-12 max-w-6xl pb-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.header variants={itemVariants} className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-blue-900 font-headline italic">Business Settings</h2>
          <p className="text-slate-500 mt-2 font-medium">Refine your atelier's operational logic and visual identity.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold text-sm transition-colors shadow-xl shadow-blue-600/20 leading-none group"
        >
          Save All Changes
          <CheckCircle2 className="w-4 h-4 ml-2 inline-block opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </motion.header>

      <div className="grid grid-cols-12 gap-10">
        <motion.aside variants={itemVariants} className="col-span-12 lg:col-span-3 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-white/50 rounded-3xl p-2 flex flex-col gap-1.5 border border-slate-100 shadow-sm backdrop-blur-sm"
          >
            <TabButton label="General" icon={<Store />} active />
            <TabButton label="Staff" icon={<BadgeCheck />} />
            <TabButton label="Notifications" icon={<BellRing />} />
            <TabButton label="Branding" icon={<Palette />} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-600/30 relative overflow-hidden group"
          >
            <p className="text-[10px] uppercase font-black tracking-[0.25em] opacity-60 mb-6">Storage Usage</p>
            <div className="mb-6 relative z-10">
              <div className="flex justify-between items-baseline mb-3">
                <motion.h3 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="font-headline text-4xl font-black italic"
                >
                  84.2<span className="text-lg opacity-50 ml-1">GB</span>
                </motion.h3>
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 500 }}
                  className="text-[10px] font-black bg-white/20 px-2 py-1 rounded-full border border-white/10"
                >
                  84%
                </motion.span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '84%' }}
                  transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                  className="bg-white h-full shadow-[0_0_20px_white]" 
                />
              </div>
            </div>
            <p className="text-[11px] leading-relaxed opacity-60 font-medium italic relative z-10">You are reaching your storage limit for high-resolution order images. Consider upgrading.</p>
            <Palette className="absolute -right-8 -top-8 w-32 h-32 text-white/5 rotate-12 group-hover:scale-110 transition-transform duration-[2000ms]" />
          </motion.div>
        </motion.aside>

        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-9 space-y-10">
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-white rounded-[3rem] p-12 shadow-xl shadow-blue-900/[0.02] border border-slate-50 relative"
          >
            <div className="flex justify-between items-start mb-12">
              <div className="max-w-md">
                <h3 className="font-headline text-2xl font-black text-slate-900 border-l-[8px] border-blue-600 pl-6 italic uppercase leading-none">Business Profile</h3>
                <p className="text-slate-400 text-xs mt-3 font-bold uppercase tracking-widest ml-6">Public information that will appear on receipts and digital invoices.</p>
              </div>
              <div className="relative group">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="w-36 h-36 rounded-[2.5rem] bg-slate-50 flex items-center justify-center overflow-hidden border-2 border-dashed border-slate-200 group-hover:border-blue-600 transition-colors shadow-inner"
                >
                  <Camera className="w-8 h-8 text-slate-300" />
                </motion.div>
                <motion.button 
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -bottom-3 -right-3 bg-blue-600 text-white p-3 rounded-2xl shadow-xl shadow-blue-600/30 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <motion.div 
              className="grid grid-cols-2 gap-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <InputGroup label="Shop Name" value="Precision Ledger Laundry" />
              <InputGroup label="Phone Number" value="+62 812 3456 7890" />
              <div className="col-span-2 space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">Address</label>
                <textarea 
                  className="w-full bg-slate-50 border-none focus:ring-2 focus:ring-blue-600/10 rounded-2xl p-5 text-[13px] text-slate-900 font-medium italic min-h-[100px] outline-none shadow-inner" 
                  defaultValue="Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan, 12110"
                />
              </div>
            </motion.div>
          </motion.section>

          <motion.div 
            className="grid grid-cols-2 gap-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <motion.section 
              whileHover={{ y: -2 }}
              className="bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/[0.02] border border-slate-50 flex flex-col"
            >
              <h3 className="text-xl font-black text-slate-900 font-headline mb-8 italic uppercase leading-none px-2">Operational Logic</h3>
              <div className="space-y-8 flex-1">
                <SettingRow label="Currency" value="IDR (Rp)" primary />
                <SettingRow label="Tax Percentage" value="10" unit="%" input />
                <SettingRow label="Turnaround Time" value="48 Hours" select />
              </div>
            </motion.section>

            <motion.section 
              whileHover={{ y: -2 }}
              className="bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/[0.02] border border-slate-50"
            >
              <h3 className="text-xl font-black text-slate-900 font-headline mb-8 italic uppercase leading-none px-2">Visual Identity</h3>
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Brand Primary Color</span>
                  <div className="flex gap-4">
                    <ColorPill color="#1b558b" active index={0} />
                    <ColorPill color="#006a65" index={1} />
                    <ColorPill color="#6b4f00" index={2} />
                    <ColorPill color="#0f172a" index={3} />
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:border-blue-600 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Typography Pairing</span>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50 shadow-inner group cursor-pointer hover:bg-slate-100/50 transition-colors"
                  >
                    <p className="font-headline font-black text-sm text-slate-900 italic">Manrope & Inter</p>
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1 opacity-60">The Architectural Atelier Standard</p>
                  </motion.div>
                </div>
              </div>
            </motion.section>
          </motion.div>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-[3rem] p-12 shadow-xl shadow-blue-900/[0.02] border border-slate-50"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-2xl font-black text-slate-900 font-headline italic uppercase leading-none border-l-8 border-blue-600 pl-6">User Management</h3>
                <p className="text-slate-400 text-xs mt-3 font-bold uppercase tracking-widest ml-6">Define access tiers for your atelier's personnel.</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: '#2563eb', color: '#fff' }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-blue-600 text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-600/5"
              >
                <Plus className="w-4 h-4" />
                Add Staff
              </motion.button>
            </div>
            
            <div className="space-y-3">
              <StaffItem name="Alex Mercer" email="alex.mercer@precisionledger.com" role="Manager" initials="AM" active index={0} />
              <StaffItem name="Marcus Chen" email="m.chen@precisionledger.com" role="Master of Supplies" initials="MC" index={1} />
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-[3rem] p-12 shadow-xl shadow-blue-900/[0.02] border border-slate-50"
          >
            <h3 className="text-2xl font-black text-slate-900 font-headline mb-10 italic uppercase leading-none border-l-8 border-blue-600 pl-6">Communications & Output</h3>
            <div className="grid grid-cols-2 gap-x-16 gap-y-10">
              <ToggleRow label="SMS Alerts" desc="Send order status updates via SMS" active icon={<Smartphone />} index={0} />
              <ToggleRow label="WhatsApp Notifications" desc="Automated receipts via WhatsApp" active icon={<MessageCircle />} index={1} />
              <ToggleRow label="Auto-Print Receipts" desc="Print automatically on payment success" icon={<Printer />} index={2} />
              <ToggleRow label="Daily Report Email" desc="Summary sent every day at 11 PM" active icon={<Mail />} index={3} />
            </div>
          </motion.section>
        </motion.div>
      </div>
    </motion.div>
  );
}

function TabButton({ label, icon, active }: any) {
  return (
    <motion.button 
      whileHover={{ x: active ? 0 : 4 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "flex items-center gap-4 px-6 py-5 rounded-[1.25rem] transition-all group",
        active 
          ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 font-black italic" 
          : "text-slate-400 hover:text-slate-900 hover:bg-slate-50 font-bold"
      )}
    >
      {React.cloneElement(icon as React.ReactElement, { 
        className: cn("w-5 h-5", active ? "text-blue-400" : "text-slate-200 group-hover:text-slate-400") 
      })}
      <span className="text-xs uppercase tracking-widest">{label}</span>
      {active && <motion.div layoutId="tab-active" className="ml-auto w-1.5 h-1.5 bg-blue-400 rounded-full" />}
    </motion.button>
  );
}

function InputGroup({ label, value }: any) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">{label}</label>
      <input 
        type="text" 
        defaultValue={value} 
        className="w-full bg-slate-50 border-none focus:ring-2 focus:ring-blue-600/10 rounded-2xl p-5 text-sm text-slate-900 font-bold italic shadow-inner outline-none"
      />
    </div>
  );
}

function SettingRow({ label, value, unit, primary, input, select }: any) {
  return (
    <div className="flex justify-between items-center px-2">
      <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight italic">{label}</span>
      <div className="flex items-center gap-3">
        {input && (
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              defaultValue={value} 
              className="w-14 text-center bg-slate-50 border-none focus:ring-0 rounded-xl p-2 text-sm font-black italic shadow-inner" 
            />
            <span className="text-xs font-black text-slate-400">{unit}</span>
          </div>
        )}
        {select && (
          <select className="bg-slate-50 border-none focus:ring-0 rounded-xl px-4 py-2.5 text-[11px] text-slate-900 font-black uppercase tracking-widest italic shadow-sm cursor-pointer hover:bg-slate-100/50 transition-colors">
            <option>24 Hours</option>
            <option selected>{value}</option>
            <option>72 Hours</option>
          </select>
        )}
        {primary && (
          <span className="px-6 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-[11px] font-black uppercase tracking-widest border border-blue-100 shadow-sm italic">
            {value}
          </span>
        )}
      </div>
    </div>
  );
}

function ColorPill({ color, active, index = 0 }: any) {
  return (
    <motion.button 
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.5 + index * 0.08, type: "spring", stiffness: 400 }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      style={{ backgroundColor: color }}
      className={cn(
        "w-10 h-10 rounded-full transition-all shadow-lg",
        active ? "ring-4 ring-offset-4 ring-blue-600 shadow-blue-600/20" : "shadow-slate-200"
      )} 
    />
  );
}

function StaffItem({ name, email, role, initials, active, index = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.1 }}
      whileHover={{ x: 4 }}
      className={cn(
        "flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl hover:bg-slate-50 transition-colors group border border-transparent shadow-sm cursor-pointer",
        active ? "border-blue-100/50 bg-blue-50/30" : "hover:border-slate-100"
      )}
    >
      <div className="flex items-center gap-5">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs border shadow-sm",
            active ? "bg-white text-blue-600 border-blue-100" : "bg-slate-100 text-slate-400 border-slate-200"
          )}
        >
          {initials}
        </motion.div>
        <div>
          <h4 className="font-black text-slate-900 text-sm leading-tight italic">{name}</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-60">{email}</p>
        </div>
      </div>
      <div className="flex items-center gap-12">
        <span className={cn(
          "px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] shadow-sm",
          active ? "bg-blue-600 text-white" : "bg-white text-slate-400 border border-slate-100"
        )}>
          {role}
        </span>
        <motion.button 
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}

function ToggleRow({ label, desc, active, icon, index = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.08 }}
      className="flex items-center justify-between py-6 border-b border-slate-50 group"
    >
      <div className="flex items-start gap-4">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={cn(
            "p-3 rounded-2xl transition-all",
            active ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-300 group-hover:text-slate-400"
          )}
        >
          {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
        </motion.div>
        <div className="space-y-1">
          <h4 className="text-[13px] font-black text-slate-900 leading-none italic uppercase tracking-tight">{label}</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest opacity-60">{desc}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked={active} />
        <div className="w-12 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4.5 after:w-4.5 after:shadow-sm after:transition-all peer-checked:bg-blue-600"></div>
      </label>
    </motion.div>
  );
}
