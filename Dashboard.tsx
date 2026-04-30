import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { TrendingUp, Users, Wallet, Share2, Copy, CheckCircle2, Clock, PlayCircle, Star, Settings, Bell, LayoutDashboard } from 'lucide-react';

export default function Dashboard({ user }: { user: User | null }) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://skillup.com/ref/${user.uid.slice(0, 8)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const affiliateStats = [
    { label: 'Total Earnings', value: 'रू 12,450', icon: <Wallet className="w-5 h-5" />, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Referrals', value: '28', icon: <Users className="w-5 h-5" />, color: 'bg-slate-100 text-slate-800' },
    { label: 'Conversion', value: '8.4%', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9FAFB] pt-24 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 bg-white p-8 rounded-[32px] shadow-sm border border-slate-200">
           <div className="flex items-center space-x-6">
              <div className="relative">
                 <img src={user.photoURL || ''} alt="" className="w-16 h-16 rounded-2xl border-2 border-slate-100 shadow-sm object-cover" />
                 <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                 <h1 className="text-2xl font-black text-slate-900 tracking-tight">Namaste, {user.displayName}</h1>
                 <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Student & Affiliate Partner</p>
              </div>
           </div>
           <div className="flex items-center space-x-3">
              <button className="p-3 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-slate-100 transition-colors relative">
                 <Bell className="w-6 h-6 text-slate-500" />
                 <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </button>
              <button className="p-3 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-slate-100 transition-colors">
                 <Settings className="w-6 h-6 text-slate-500" />
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Sidebar Info */}
           <div className="lg:col-span-4 space-y-8">
              {/* Affiliate Card */}
              <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-xl shadow-slate-200 relative overflow-hidden h-full flex flex-col justify-between">
                 <div className="relative z-10">
                    <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-6">Partner Program</p>
                    <h3 className="text-2xl font-black mb-2 leading-tight">Refer & Earn<br />20% Commission</h3>
                    <p className="text-slate-400 text-sm mb-12 font-medium">Your network is your net worth. Share your link and grow together.</p>
                 </div>
                 
                 <div className="relative z-10 flex flex-col gap-4">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center justify-between font-mono text-[10px] truncate">
                       <span className="truncate opacity-60">skillup.com/ref/{user.uid.slice(0, 8)}</span>
                       <button 
                          onClick={copyToClipboard}
                          className="bg-emerald-500 text-slate-900 px-4 py-2 rounded-xl font-black hover:bg-emerald-400 transition-all ml-4"
                       >
                          {copied ? 'Copied' : 'Copy'}
                       </button>
                    </div>
                 </div>
                 <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/10 blur-[60px] rounded-full pointer-events-none" />
              </div>
           </div>

           {/* Stats & Activity */}
           <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 {affiliateStats.map((stat, i) => (
                    <div key={i} className="bento-card p-8 bg-white border-slate-100 shadow-sm">
                       <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-6 shadow-sm`}>
                          {stat.icon}
                       </div>
                       <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                       <p className="text-2xl font-black text-slate-800">{stat.value}</p>
                    </div>
                 ))}
              </div>

              {/* Progress Card */}
              <div className="bento-card p-10 bg-white border-slate-100 shadow-sm">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-slate-800">Recent Activity</h3>
                    <button className="text-xs font-bold text-emerald-600 hover:underline px-4 py-2 bg-emerald-50 rounded-full">Explore All</button>
                 </div>
                 <div className="space-y-6">
                    {[
                       { name: 'Nischal S.', type: 'New Enrollment', amount: '+ रू 1,500', time: '2h ago' },
                       { name: 'Pooja T.', type: 'New Enrollment', amount: '+ रू 2,400', time: 'Yesterday' },
                       { name: 'Monthly Payout', type: 'Bank Transfer', amount: '- रू 5,000', time: '3d ago' },
                    ].map((act, i) => (
                       <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 -mx-2 rounded-2xl transition-all">
                          <div className="flex items-center gap-4">
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${act.amount.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                <TrendingUp className="w-5 h-5" />
                             </div>
                             <div>
                                <p className="text-sm font-black text-slate-800 leading-none mb-1">{act.name}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{act.type} • {act.time}</p>
                             </div>
                          </div>
                          <p className={`text-sm font-black ${act.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-900'}`}>{act.amount}</p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
