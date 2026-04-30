import { motion } from 'motion/react';
import { Award, ShieldCheck, Zap, ArrowRight, Chrome } from 'lucide-react';
import { loginWithGoogle } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl -ml-48 -mb-48" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-100 border border-gray-100 p-12 text-center relative z-10"
      >
        <div className="inline-flex p-4 rounded-3xl bg-indigo-50 text-indigo-600 mb-8 shadow-inner">
          <Award className="w-10 h-10" />
        </div>
        
        <h1 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Welcome to SkillUp</h1>
        <p className="text-gray-500 mb-10 leading-relaxed font-medium">
          Sign in to access your courses, track your affiliate earnings, and join our mentorship community.
        </p>

        <div className="space-y-4">
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center space-x-3 bg-gray-900 text-white rounded-2xl py-4 font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 active:scale-95"
          >
            <Chrome className="w-5 h-5" />
            <span>Continue with Google</span>
          </button>
          
          <div className="pt-8 border-t border-gray-50 flex items-center justify-center space-x-4 opacity-70 grayscale">
             <ShieldCheck className="w-5 h-5 text-indigo-600" />
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Security Verified</span>
          </div>
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl opacity-60">
         {[
           { icon: <Zap className="w-5 h-5" />, title: 'Instant Access', desc: 'No complex forms' },
           { icon: <Award className="w-5 h-5" />, title: 'Pro Profile', desc: 'Auto-verify credentials' },
           { icon: <ShieldCheck className="w-5 h-5" />, title: 'Secure Data', desc: 'Enterprise encryption' }
         ].map((f, i) => (
           <div key={i} className="flex items-center space-x-3 text-left">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-900">{f.icon}</div>
              <div>
                 <div className="text-sm font-bold text-gray-900">{f.title}</div>
                 <div className="text-xs text-gray-500">{f.desc}</div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
