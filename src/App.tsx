import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, LogIn, User as UserIcon, BookOpen, TrendingUp, HelpCircle, Mail, Menu, X, ArrowRight, Instagram, Facebook, Twitter, Award, Users, ShieldCheck } from 'lucide-react';
import { auth, loginWithGoogle, logout } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

// Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

const Navbar = ({ user }: { user: User | null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Explore Courses', path: '/courses' },
    { name: 'Mentorship', path: '/mentorship' },
    { name: 'Affiliate Portal', path: '/dashboard' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-white px-6 py-4 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/20">S</div>
        <span className="text-xl font-bold tracking-tight text-slate-800">SkillUp<span className="text-emerald-500">Next</span></span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`transition-colors ${
              location.pathname === link.path ? 'text-slate-900 font-bold' : 'hover:text-slate-900'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 hover:bg-slate-100 transition-colors">
              <img src={user.photoURL || ''} alt="" className="w-6 h-6 rounded-full" />
              <span className="text-xs font-bold text-slate-700">{user.displayName?.split(' ')[0]}</span>
            </Link>
            <button onClick={logout} className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors">Sign Out</button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-3">
            <button onClick={loginWithGoogle} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">Sign In</button>
            <button onClick={loginWithGoogle} className="px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-medium shadow-lg hover:bg-slate-800 transition-all">Get Started</button>
          </div>
        )}
        
        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-600 hover:text-emerald-500 focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-0 right-0 md:hidden bg-white border border-slate-200 rounded-[32px] shadow-2xl p-6 mx-4 overflow-hidden"
          >
            <div className="space-y-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-bold text-slate-800 hover:text-emerald-500"
                >
                  {link.name}
                </Link>
              ))}
              {!user && (
                <button
                  onClick={() => { loginWithGoogle(); setIsOpen(false); }}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold"
                >
                  Get Started
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-1">
        <Link to="/" className="flex items-center space-x-2 mb-6">
          <Award className="w-6 h-6 text-indigo-600" />
          <span className="font-bold text-xl text-gray-900">SkillUp</span>
        </Link>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          The ultimate Learn & Earn platform. Master digital skills and create sustainable income through our affiliate ecosystem.
        </p>
        <div className="flex space-x-4">
          <Facebook className="w-5 h-5 text-gray-400 hover:text-indigo-600 cursor-pointer" />
          <Twitter className="w-5 h-5 text-gray-400 hover:text-indigo-600 cursor-pointer" />
          <Instagram className="w-5 h-5 text-gray-400 hover:text-indigo-600 cursor-pointer" />
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-6">Platform</h4>
        <ul className="space-y-4 text-sm text-gray-600">
          <li><Link to="/courses" className="hover:text-indigo-600">Courses</Link></li>
          <li><Link to="/mentorship" className="hover:text-indigo-600">Mentorship</Link></li>
          <li><Link to="/affiliate" className="hover:text-indigo-600">Affiliate Program</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-6">Company</h4>
        <ul className="space-y-4 text-sm text-gray-600">
          <li><Link to="/about" className="hover:text-indigo-600">About Us</Link></li>
          <li><Link to="/blog" className="hover:text-indigo-600">Blog</Link></li>
          <li><Link to="/contact" className="hover:text-indigo-600">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-6">Support</h4>
        <ul className="space-y-4 text-sm text-gray-600">
          <li><HelpCircle className="w-4 h-4 inline mr-2" /> Help Center</li>
          <li><Mail className="w-4 h-4 inline mr-2" /> support@skillup.com</li>
          <li className="mt-4 pt-4 border-t border-gray-200">
             <span className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Location</span>
             Kathmandu, Nepal
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
      <p>© 2024 SkillUp. All rights reserved.</p>
      <div className="flex space-x-6 mt-4 md:mt-0">
        <a href="#" className="hover:text-indigo-600">Terms</a>
        <a href="#" className="hover:text-indigo-600">Privacy</a>
        <a href="#" className="hover:text-indigo-600">Cookies</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
        <Navbar user={user} />
        <main className="pt-16">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home user={user} />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/dashboard" element={<Dashboard user={user} />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
