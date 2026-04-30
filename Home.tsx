import { motion } from 'motion/react';
import { ArrowRight, BookOpen, TrendingUp, Users, PlayCircle, Star, Wallet, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { User } from 'firebase/auth';

const BentoGrid = ({ user }: { user: User | null }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[160px]">
        {/* Main Hero Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:col-span-8 md:row-span-4 bg-slate-900 rounded-[32px] p-8 md:p-12 flex flex-col justify-between text-white overflow-hidden relative shadow-2xl shadow-slate-200"
        >
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
              2024 Enrollment Open
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Master Digital Skills.<br />
              <span className="text-emerald-400">Earn While You Learn.</span>
            </h1>
            <p className="text-slate-400 max-w-md text-lg leading-relaxed mb-8">
              Access premium mentorship and turn your knowledge into sustainable income through our high-ticket affiliate system.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 relative z-10">
            <Link to="/courses" className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-500/20">
              Browse Packages
            </Link>
            <button className="px-8 py-3.5 bg-white/10 border border-white/20 rounded-2xl font-bold backdrop-blur-md hover:bg-white/20 transition-all">
              See Live Classes
            </button>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
        </motion.div>

        {/* Affiliate Earnings Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 md:row-span-3 bg-white rounded-[32px] border border-slate-200 p-8 flex flex-col justify-between shadow-sm"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Affiliate Wallet</p>
              <h2 className="text-3xl font-black text-slate-800">रू 42,450</h2>
            </div>
            <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          
          <div className="space-y-4 my-8">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                   <img src="https://i.pravatar.cc/100?u=1" alt="" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs font-bold text-slate-700">Ref: A. Sharma</span>
              </div>
              <span className="text-xs text-emerald-600 font-black">+रू 2,499</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                   <img src="https://i.pravatar.cc/100?u=2" alt="" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs font-bold text-slate-700">Ref: K. Rai</span>
              </div>
              <span className="text-xs text-emerald-600 font-black">+रू 2,499</span>
            </div>
          </div>

          <button className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-2xl font-bold text-sm transition-all">
            Withdraw Funds
          </button>
        </motion.div>

        {/* Mentor Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 md:row-span-3 bg-emerald-500 rounded-[32px] p-8 flex flex-col justify-between text-slate-900 shadow-xl shadow-emerald-500/10"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/40 overflow-hidden p-0.5">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" alt="" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div>
              <h3 className="font-black text-lg leading-none mb-1">Mentor Live</h3>
              <p className="text-xs font-bold opacity-80 uppercase tracking-wide">Arjun KC</p>
            </div>
          </div>
          <div className="bg-white/15 rounded-2xl p-5 border border-white/20 backdrop-blur-sm my-6">
            <p className="text-[10px] font-bold mb-1 opacity-70 uppercase tracking-widest">Upcoming Class</p>
            <p className="text-xl font-black">Next.js API Routes</p>
            <p className="text-[10px] font-bold mt-2 uppercase tracking-tight bg-slate-900 text-white px-2 py-0.5 rounded inline-block">
              Starts in 2h 45m
            </p>
          </div>
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:shadow-lg transition-all">
            Book Session
          </button>
        </motion.div>

        {/* Featured Course */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
           className="md:col-span-4 md:row-span-2 bg-white rounded-[32px] border border-slate-200 p-6 flex flex-col gap-4 shadow-sm"
        >
          <div className="h-24 bg-slate-100 rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center">
               <Globe className="w-12 h-12 text-white/20" />
            </div>
            <div className="absolute bottom-3 left-3 text-white font-black text-sm">UI/UX Designer Pro</div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">48 Modules</span>
            <span className="text-lg font-black text-slate-800">रू 4,999</span>
          </div>
          <button className="w-full py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all">
            Enroll Now
          </button>
        </motion.div>

        {/* Community Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-4 md:row-span-2 bg-slate-100 rounded-[32px] border border-slate-200 p-8 flex flex-col justify-center items-center text-center gap-4"
        >
          <div className="flex -space-x-3 mb-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-300 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="" />
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-white bg-emerald-500 flex items-center justify-center text-[10px] text-white font-bold leading-none">+5k</div>
          </div>
          <h4 className="font-black text-slate-800 text-lg leading-tight">Join 5,000+ Students</h4>
          <div className="flex text-amber-400 text-xs">
            {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default function Home({ user }: { user: User | null }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F9FAFB] min-h-screen"
    >
      <BentoGrid user={user} />
      
      {/* Testimonials Marquee / Benefits */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 overflow-x-auto pb-8 no-scrollbar">
           {[
             { title: 'Expert Mentorship', value: 'Live 1:1', color: 'bg-emerald-50 text-emerald-600' },
             { title: 'Certification', value: 'SkillUp Verify', color: 'bg-blue-50 text-blue-600' },
             { title: 'Earnings Payout', value: '24h Process', color: 'bg-indigo-50 text-indigo-600' },
             { title: 'Support', value: '24/7 Discord', color: 'bg-amber-50 text-amber-600' }
           ].map((b, i) => (
             <div key={i} className="min-w-[280px] bento-card p-8 flex flex-col justify-between h-48">
                <div className={`w-12 h-12 rounded-2xl ${b.color} flex items-center justify-center shadow-sm`}>
                   <BookOpen className="w-6 h-6" />
                </div>
                <div>
                   <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{b.title}</div>
                   <div className="text-2xl font-black text-slate-800 tracking-tight">{b.value}</div>
                </div>
             </div>
           ))}
        </div>
      </section>
      
      {/* Call to Action Card */}
      <div className="max-w-7xl mx-auto px-4 pb-24 sm:px-6 lg:px-8">
         <div className="bg-slate-900 rounded-[48px] p-12 md:p-24 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent)] pointer-events-none" />
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight relative z-10">Start Your Digital Career Now</h2>
            <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto relative z-10">
               Join the fastest growing education platform in Nepal and start building your financial freedom.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
               <button className="w-full sm:w-auto px-10 py-5 bg-emerald-500 text-slate-900 rounded-[24px] font-black text-lg hover:scale-105 transition-all">
                  Join Community
               </button>
               <Link to="/courses" className="w-full sm:w-auto px-10 py-5 bg-white/10 border border-white/20 rounded-[24px] font-black text-lg hover:bg-white/20 transition-all backdrop-blur-md">
                  Explore Courses
               </Link>
            </div>
         </div>
      </div>
    </motion.div>
  );
}
