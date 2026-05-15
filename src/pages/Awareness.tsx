import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, Info, Wind, ShieldCheck, HeartPulse, ArrowRight, Camera, Image, CheckCircle, Tag, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

const content = `
# Understanding Childhood Asthma

Asthma is one of the most common long-term diseases of children, but it's manageable with the right knowledge and tools.

## What is Asthma?
Asthma is a disease that affects your lungs. It causes repeated episodes of wheezing, breathlessness, chest tightness, and nighttime or early morning coughing.

## Common Triggers in children
Triggers are things that can cause an asthma attack. Common ones include:
- **Air Pollution**: High AQI levels, smoke, and smog.
- **Dust Mites**: Found in carpets, bedding, and soft toys.
- **Pollen**: From trees, grass, and weeds.
- **Pets**: Dander from fur or feathers.
- **Physical Activity**: Exercise-induced bronchospasm.
`;

const TriggerJournal = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const simulateUpload = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        tags: ['Dust Mite Potential', 'Dander Node', 'Mold Spores'],
        risk: 'High',
        advice: 'Found potential allergens in fabric fibers. Suggest deep cleaning or HEPA filtration.'
      });
    }, 2500);
  };

  return (
    <div className="card-sleek p-10 lg:p-14 space-y-8 bg-white border-2 border-primary-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Trigger Journal™</h2>
          <p className="text-slate-500 font-medium">Upload photos of your domestic environment for AI-driven allergen tagging.</p>
        </div>
        <button 
          onClick={simulateUpload}
          className="btn-black !bg-primary-600 hover:!bg-primary-700"
        >
          <Camera className="w-5 h-5" />
          <span>Capture Environment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="aspect-square bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center space-y-4 group cursor-pointer hover:border-primary-300 transition-all">
          <div className="w-20 h-20 bg-white rounded-[2rem] shadow-sm flex items-center justify-center text-slate-300 group-hover:text-primary-500 transition-colors">
            <Image className="w-10 h-10" />
          </div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Drop Image Node</p>
        </div>

        <div className="space-y-6">
           <AnimatePresence mode="wait">
             {analyzing ? (
               <motion.div 
                 key="analyzing"
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }} 
                 exit={{ opacity: 0 }}
                 className="space-y-6"
               >
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
                     <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Neural Vision Active...</p>
                  </div>
                  <div className="space-y-2">
                     <div className="h-4 bg-slate-100 rounded-full w-full animate-pulse" />
                     <div className="h-4 bg-slate-100 rounded-full w-3/4 animate-pulse" />
                  </div>
               </motion.div>
             ) : result ? (
               <motion.div 
                 key="result"
                 initial={{ opacity: 0, x: 20 }} 
                 animate={{ opacity: 1, x: 0 }}
                 className="space-y-6"
               >
                  <div className="badge-clay bg-red-50 text-red-600">Allergen Detected</div>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag: string) => (
                      <span key={tag} className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-full flex items-center gap-2">
                        <Tag className="w-3 h-3" /> {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed italic border-l-4 border-primary-500 pl-4">
                    "{result.advice}"
                  </p>
                  <button className="text-[10px] font-black text-primary-600 uppercase tracking-widest flex items-center gap-2">
                     Add to Medical Registry <CheckCircle className="w-3 h-3" />
                  </button>
               </motion.div>
             ) : (
               <div className="space-y-6 opacity-40">
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center justify-center text-center">
                     <AlertTriangle className="w-10 h-10 text-slate-300 mb-4" />
                     <p className="text-xs font-bold text-slate-400 leading-tight">Awaiting analysis of rugs, curtains, <br/>or pet areas.</p>
                  </div>
               </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default function Awareness() {
  return (
    <div className="max-w-6xl mx-auto space-y-20 pb-32 px-4 md:px-0">
      <header className="space-y-6">
        <div className="badge-clay bg-primary-50 text-primary-600">Clinical Library v4.2</div>
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85]">Health <br/>Intelligence.</h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
            Standardized protocols for pediatric respiratory care, preventative triggers, and AI-driven clinical management.
          </p>
        </div>
      </header>

      {/* Trigger Journal Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 px-2">
           <Zap className={cn("w-4 h-4 text-primary-500")} />
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Neural Feature</span>
        </div>
        <TriggerJournal />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Wind, title: 'Atmosphere', val: 'AQI Correlation', color: 'text-primary-500' },
          { icon: ShieldCheck, title: 'Protocol', val: 'Trigger Inventory', color: 'text-emerald-500' },
          { icon: HeartPulse, title: 'Biometrics', val: 'Clinical Logging', color: 'text-rose-500' },
        ].map((item, i) => (
          <div key={i} className="card-sleek p-10 space-y-6 group border-slate-100 hover:border-primary-100">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-slate-950 transition-all duration-500">
              <item.icon className={cn("w-6 h-6 transition-colors group-hover:text-white", item.color)} />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.title}</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">{item.val}</p>
            </div>
          </div>
        ))}
      </div>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="prose prose-slate lg:prose-xl max-w-none bg-white p-10 md:p-24 rounded-[4rem] border border-slate-100 shadow-[0_40px_100px_rgba(0,0,0,0.03)]"
      >
        <div className="markdown-body">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </motion.article>

      <section className="p-16 lg:p-24 bg-slate-950 rounded-[4rem] text-white overflow-hidden relative shadow-2xl shadow-slate-900/40">
         <div className="relative z-10 space-y-10">
            <div className="badge-clay bg-white/10 text-white border border-white/20">Registry Sync</div>
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none">Need specific <br/>clinical guidance?</h2>
            <p className="text-slate-400 max-w-xl text-lg font-medium leading-relaxed">
              Our clinical library covers everything from daily maintenance to emergency interventions. Reference our verified registries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/faq" className="btn-primary !rounded-[2rem]">
                 Clinical FAQ Registry
                 <ArrowRight className="w-4 h-4" />
              </a>
              <button className="px-10 py-5 bg-white/5 border border-white/10 rounded-[2rem] font-bold text-sm tracking-tight hover:bg-white/10 transition-all">
                Download Protocol v4.0
              </button>
            </div>
         </div>
         <Info className="absolute -bottom-10 -right-10 w-96 h-96 text-white/5 rotate-12 pointer-events-none" />
      </section>

      <footer className="text-center">
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Medical Registry • Knowledge Node Alpha</p>
      </footer>
    </div>
  );
}

function Zap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
