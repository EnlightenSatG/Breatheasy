import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, LayoutDashboard, Info, HelpCircle, Phone, Menu, X, UserCircle, MapPin, LogIn } from 'lucide-react';
import { useState } from 'react';
import { cn } from './lib/utils';
import { AuthProvider, useAuth } from './AuthContext';
import { loginWithGoogle, auth } from './components/firebase';

import Chatbot from './pages/Chatbot';

// Page components
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Awareness from './pages/Awareness';
import FAQ from './pages/FAQ';
import Emergency from './pages/Emergency';
import Profile from './pages/Profile';
import Signup from './pages/Signup';
import Booking from './pages/Booking';
import Payment from './pages/Payment';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { name: 'Health Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Emergency Support', path: '/emergency', icon: Phone },
    { name: 'Awareness Hub', path: '/awareness', icon: Info },
    { name: 'Risk FAQ', path: '/faq', icon: HelpCircle },
  ];

  return (
    <>
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col p-6 space-y-8 fixed h-full z-50">
        <div className="flex items-center space-x-3 text-blue-600">
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-100/50">
            P
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">PediaBreath</span>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-2 px-3">
            Main Dashboard
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 p-3 rounded-xl font-medium transition-all duration-200",
                location.pathname === item.path
                  ? "bg-blue-50 text-blue-700 shadow-sm shadow-blue-100/50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}
          
          {user && (
             <Link
              to="/profile"
              className={cn(
                "flex items-center space-x-3 p-3 rounded-xl font-medium transition-all duration-200",
                location.pathname === '/profile'
                  ? "bg-blue-50 text-blue-700 shadow-sm shadow-blue-100/50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <UserCircle className="w-5 h-5" />
              <span>Patient Profile</span>
            </Link>
          )}
        </nav>

        <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
          <div className="text-red-700 font-bold text-xs mb-1">Emergency Hotline</div>
          <div className="text-red-600 text-lg font-mono font-bold leading-none">102 / 108</div>
          <div className="text-[10px] text-red-500 mt-2 italic font-medium leading-tight">
            Direct access to pediatric respiratory units
          </div>
        </div>
      </aside>

      {/* Top Header Mobile/Desktop */}
      <header className="fixed top-0 left-0 right-0 h-16 lg:h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 lg:left-64 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-500 hover:bg-slate-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex flex-col">
            <h2 className="text-sm lg:text-base font-bold text-slate-800 line-clamp-1 leading-none lg:leading-tight">
              {location.pathname === '/' ? 'Welcome to PediaBreath' : 
               location.pathname.slice(1).charAt(0).toUpperCase() + location.pathname.slice(2).replace('-', ' ')}
            </h2>
            <div className="flex items-center space-x-1.5 text-[10px] lg:text-xs text-slate-500 mt-0.5">
               <MapPin className="w-3 h-3 text-primary-500" />
               <span className="font-medium">Pediatric Care Center • Kolhapur</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 lg:space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:block text-right">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider leading-none mb-0.5">
                  Logged In As
                </div>
                <div className="text-xs font-bold text-slate-800">{user.displayName?.split(' ')[0]}</div>
              </div>
              <Link to="/profile" className="w-9 h-9 lg:w-11 lg:h-11 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden hover:ring-2 hover:ring-blue-500/20 transition-all">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-50 text-blue-600">
                    <UserCircle className="w-6 h-6" />
                  </div>
                )}
              </Link>
            </div>
          ) : (
            <button
              onClick={() => loginWithGoogle()}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100/50 flex items-center space-x-2"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
          )}
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="lg:hidden fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-[55]"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed top-0 left-0 bottom-0 w-72 bg-white z-[60] p-6 flex flex-col space-y-8"
          >
            <div className="flex items-center justify-between">
               <div className="flex items-center space-x-3 text-blue-600">
                 <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                   P
                 </div>
                 <span className="text-xl font-bold tracking-tight text-slate-800">PediaBreath</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="p-2 text-slate-400">
                 <X className="w-6 h-6" />
               </button>
            </div>

            <nav className="flex-1 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 p-4 rounded-xl font-medium transition-all",
                    location.pathname === item.path
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-lg">{item.name}</span>
                </Link>
              ))}
            </nav>
            
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
              <div className="text-red-700 font-bold text-sm mb-1 uppercase tracking-wider">Emergency</div>
              <div className="text-red-600 text-3xl font-mono font-bold">102 / 108</div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

function AppContent() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex">
      {!isLanding && <Navigation />}
      <main className={cn(
        "flex-1 flex flex-col min-w-0 transition-all duration-300",
        !isLanding ? "lg:pl-64 pt-16 lg:pt-20" : ""
      )}>
        <Chatbot />
        <div className={cn(
          "flex-1",
          !isLanding ? "p-4 lg:p-8" : ""
        )}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/signup" element={<Signup />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/awareness" element={<Awareness />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/emergency" element={<Emergency />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </AnimatePresence>
        </div>
        
        {!isLanding && (
          <footer className="bg-white border-t border-slate-200 py-10 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center space-x-3">
                  <Wind className="w-6 h-6 text-primary-600" />
                  <span className="text-xl font-bold tracking-tight text-slate-800">PediaBreath</span>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase tracking-widest">v3.0</span>
                </div>
                <p className="text-xs text-slate-400 font-medium tracking-wide">
                  © 2026 PediaBreath • Pediatric Asthma Solutions • Kolhapur Medical Node
                </p>
                <div className="flex space-x-8 text-xs font-bold text-slate-400">
                  <Link to="/" className="hover:text-blue-600 transition-colors">PRIVACY</Link>
                  <Link to="/" className="hover:text-blue-600 transition-colors">TERMS</Link>
                </div>
              </div>
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
