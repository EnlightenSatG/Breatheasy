import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Activity, MapPin, Wind, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => (
  <section className="relative pt-24 lg:pt-32 pb-32 overflow-hidden bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700">
            <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">PediaBreath Clinical Node</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.85] tracking-tighter">
            Pediatric <br />
            <span className="text-primary-500 italic">Asthma Care.</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-xl font-medium">
            A comprehensive management platform for children's respiratory health. Data-driven screening and specialist networking for a safer tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <Link to="/signup" className="btn-black">
              <span>Initialize Health Profile</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/awareness" className="px-8 py-4 rounded-2xl border-2 border-slate-100 font-bold hover:border-slate-200 transition-all text-sm flex items-center justify-center">
              Explore Intelligence
            </Link>
          </div>
          <div className="flex items-center space-x-10 pt-4">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-slate-800 tracking-tighter">95%</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Model Precision</span>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div className="flex flex-col">
              <span className="text-4xl font-black text-slate-800 tracking-tighter">Live</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">AQI Node Sync</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.08)] border-[12px] border-white">
             <img 
               src="https://images.unsplash.com/photo-1591108639354-eb802616dfb8?q=80&w=2070&auto=format&fit=crop" 
               alt="Happy Parent and Child" 
               className="w-full h-auto object-cover aspect-[4/5] lg:aspect-[4/3]"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
          </div>
          {/* Abstract blobs */}
          <div className="absolute -top-16 -right-16 w-128 h-128 bg-primary-100/50 rounded-full blur-[100px] opacity-60 animate-blob" />
          <div className="absolute -bottom-16 -left-16 w-128 h-128 bg-emerald-100/50 rounded-full blur-[100px] opacity-60 animate-blob animation-delay-2000" />
        </motion.div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-32 bg-slate-50/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="space-y-4">
          <h2 className="badge-clay bg-primary-50 text-primary-600">Advanced Ecosystem</h2>
          <p className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-none">Built for <br/>Protection.</p>
        </div>
        <p className="text-slate-500 max-w-md text-lg font-medium leading-relaxed">
           Our proprietary clinical engine cross-references 12+ environmental variables with personal medical history to predict triggers 24h in advance.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: ShieldCheck,
            title: "Relational Risk Model",
            desc: "Predictive analysis correlating family history, condition severity, and triggers with local environment."
          },
          {
            icon: Wind,
            title: "Spatial AQI Monitoring",
            desc: "Location-aware air quality intelligence with station-level data for precise outdoor safety planning."
          },
          {
            icon: MapPin,
            title: "Specialist Node",
            desc: "Instant access to vetted pediatricians and respiratory specialists near your current location."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-sleek"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-primary-600 transition-all duration-300">
              <feature.icon className="w-7 h-7 text-primary-500" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">{feature.title}</h3>
            <p className="text-slate-500 text-base leading-relaxed font-medium">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="py-24 border-y border-slate-100 bg-white">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { label: "Risk Reduction", val: "85%" },
            { label: "Monitor Uptime", val: "24/7" },
            { label: "Guardian Nodes", val: "500+" },
            { label: "MD Registry", val: "50+" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-6xl font-black text-slate-900 tracking-tighter">{stat.val}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
     </div>
  </section>
);

export default function Landing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen"
    >
      <Hero />
      <Stats />
      <Features />
      
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-[4rem] p-12 lg:p-32 text-center relative overflow-hidden shadow-2xl shadow-slate-900/40">
            <div className="relative z-10 max-w-3xl mx-auto space-y-10">
              <h2 className="text-5xl lg:text-8xl font-black text-white tracking-tighter leading-[0.85]">Master Asthma <br />Management.</h2>
              <p className="text-slate-400 text-xl font-medium leading-relaxed">
                Empower your child's journey with deep clinical research and real-time environmental awareness.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link
                  to="/signup"
                  className="btn-primary w-full sm:w-auto"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/awareness"
                  className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all text-sm w-full sm:w-auto"
                >
                  Read Protocol
                </Link>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Wind className="w-96 h-96 text-white -rotate-12" />
            </div>
            <div className="absolute bottom-0 left-0 p-12 opacity-10 pointer-events-none">
              <HeartPulse className="w-72 h-72 text-white rotate-12" />
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-slate-100 text-center">
         <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2026 Clinical Asthma Guardian. All Rights Reserved.</p>
      </footer>
    </motion.div>
  );
}
