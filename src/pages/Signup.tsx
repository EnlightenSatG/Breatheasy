import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, ClipboardList, Pill, Thermometer, ArrowRight, LogIn, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../AuthContext';
import { loginWithGoogle } from '../components/firebase';
import { userService } from '../services/userService';

const steps = [
  { id: 'personal', title: 'Personal Info', icon: UserIcon },
  { id: 'medical', title: 'Medical History', icon: ClipboardList },
  { id: 'condition', title: 'Current Status', icon: Thermometer },
  { id: 'treatment', title: 'Medications', icon: Pill },
];

export default function Signup() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    location: 'Kolhapur',
    medicalHistory: '',
    currentCondition: 'stable' as const,
    medicines: '',
    treatmentHistory: '',
    familyHistory: false,
    triggers: [] as string[],
  });

  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (!user) return;
      setSubmitting(true);
      try {
        await userService.createProfile(user.uid, {
          ...formData,
          age: Number(formData.age),
        });
        navigate('/dashboard');
      } catch (error) {
        console.error('Signup failed:', error);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const tiggerOptions = ['Pollen', 'Dust', 'Pets', 'Cold Air', 'Smoke', 'Exercise', 'Strong Odors'];

  const toggleTrigger = (trigger: string) => {
    setFormData(prev => ({
      ...prev,
      triggers: prev.triggers.includes(trigger)
        ? prev.triggers.filter(t => t !== trigger)
        : [...prev.triggers, trigger]
    }));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="max-w-md w-full card-sleek !p-12 text-center space-y-12"
        >
           <div className="w-24 h-24 bg-primary-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-primary-600 border border-primary-100 shadow-inner">
              <LogIn className="w-10 h-10" />
           </div>
           <div className="space-y-4">
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Identity Node.</h1>
              <p className="text-slate-500 font-medium leading-relaxed">Clinical profiles must be authenticated via Google to initialize your child's medical registry.</p>
           </div>
           <button
             onClick={() => loginWithGoogle()}
             className="btn-black w-full"
           >
             <LogIn className="w-5 h-5" />
             <span>Authorize with Google</span>
           </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full space-y-12 card-sleek !p-12 md:!p-20"
      >
        <div className="text-center space-y-4">
           <div className="badge-clay bg-primary-50 text-primary-600">Registry Initializer v2.1</div>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-none text-display">Clinical Enrollment.</h1>
          <p className="text-slate-500 font-medium text-lg">Standardized medical protocol for asthma risk profiling.</p>
        </div>

        {/* Stepper */}
        <div className="relative flex items-center justify-between px-4">
          <div className="absolute top-5 left-10 right-10 h-px bg-slate-100 z-0" />
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-4 relative z-10">
              <div
                className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700 border-2",
                  idx < currentStep ? "bg-primary-500 border-primary-500 text-white shadow-lg shadow-primary-500/20" :
                  idx === currentStep ? "bg-white border-primary-500 text-primary-600 shadow-[0_0_30px_rgba(16,185,129,0.15)]" :
                  "bg-white border-slate-100 text-slate-300"
                )}
              >
                {idx < currentStep ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
              </div>
              <span className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em]",
                idx <= currentStep ? "text-slate-900" : "text-slate-300"
              )}>
                {step.title}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-slate-50/50 rounded-[3rem] p-10 border border-slate-100">
          {currentStep === 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Child's Designation</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter full name"
                    className="w-full px-6 py-5 rounded-2xl bg-white border border-slate-100 focus:ring-8 focus:ring-primary-500/5 focus:border-primary-300 outline-none transition-all font-bold text-slate-800 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={e => setFormData({...formData, age: e.target.value})}
                      placeholder="Years"
                      className="w-full px-6 py-5 rounded-2xl bg-white border border-slate-100 focus:ring-8 focus:ring-primary-500/5 focus:border-primary-300 outline-none transition-all font-bold text-slate-800 text-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Node</label>
                    <div className="w-full px-6 py-5 rounded-2xl bg-slate-100 border border-slate-100 text-slate-400 font-black flex items-center justify-between text-xs tracking-tight">
                       <span>Kolhapur</span>
                       <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Medical Inventory</label>
                  <textarea
                    value={formData.medicalHistory}
                    onChange={e => setFormData({...formData, medicalHistory: e.target.value})}
                    placeholder="Document premature birth, respiratory history, or verified allergies..."
                    rows={4}
                    className="w-full px-8 py-6 rounded-[2.5rem] bg-white border border-slate-100 focus:ring-8 focus:ring-primary-500/5 focus:border-primary-300 outline-none transition-all resize-none font-medium text-slate-600 leading-relaxed italic text-sm"
                  />
                </div>
                 <button
                  onClick={() => setFormData(prev => ({...prev, familyHistory: !prev.familyHistory}))}
                  className={cn(
                    "w-full flex items-center justify-between p-8 rounded-[2rem] border-2 transition-all duration-500",
                    formData.familyHistory ? "bg-primary-50 border-primary-500/30" : "bg-white border-slate-100"
                  )}
                >
                  <div className="flex items-center space-x-6">
                     <div className={cn(
                       "w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all",
                       formData.familyHistory ? "bg-primary-500 border-primary-500 text-white" : "bg-white border-slate-200"
                     )}>
                        {formData.familyHistory && <CheckCircle2 className="w-5 h-5" />}
                     </div>
                     <span className="text-base font-black text-slate-800">Relational History (Family Asthma)</span>
                  </div>
                  <span className={cn(
                    "badge-clay",
                    formData.familyHistory ? "bg-primary-500 text-white" : "bg-slate-100 text-slate-400"
                  )}>
                    {formData.familyHistory ? "Active" : "Negative"}
                  </span>
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2 tracking-[0.2em]">Environmental Aggressors</label>
                <div className="flex flex-wrap gap-4">
                  {tiggerOptions.map(t => (
                    <button
                      key={t}
                      onClick={() => toggleTrigger(t)}
                      className={cn(
                        "px-8 py-4 rounded-2xl text-xs font-black transition-all border-2 duration-300",
                        formData.triggers.includes(t)
                          ? "bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/10"
                          : "bg-white border-slate-100 text-slate-400 hover:border-primary-100 hover:text-primary-500"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2 tracking-[0.2em]">Current Clinical State</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['stable', 'mild', 'moderate', 'severe'].map(c => (
                    <button
                      key={c}
                      onClick={() => setFormData({...formData, currentCondition: c as any})}
                      className={cn(
                        "px-6 py-6 rounded-2xl border-2 text-[10px] font-black capitalize transition-all tracking-widest",
                        formData.currentCondition === c
                          ? "bg-primary-500 border-primary-500 text-white shadow-xl shadow-primary-500/20"
                          : "bg-white border-slate-100 text-slate-400 hover:border-primary-200"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Pharmacology Registry</label>
                  <input
                    type="text"
                    value={formData.medicines}
                    onChange={e => setFormData({...formData, medicines: e.target.value})}
                    placeholder="Identify active inhalers or controller meds..."
                    className="w-full px-8 py-6 rounded-2xl bg-white border border-slate-100 focus:ring-8 focus:ring-primary-500/5 focus:border-primary-300 outline-none transition-all font-bold text-slate-800 text-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Historical Interventions</label>
                  <textarea
                    value={formData.treatmentHistory}
                    onChange={e => setFormData({...formData, treatmentHistory: e.target.value})}
                    placeholder="Summarize previous hospitalizations or emergency clinic visits..."
                    rows={4}
                    className="w-full px-8 py-6 rounded-[2.5rem] bg-white border border-slate-100 focus:ring-8 focus:ring-primary-500/5 focus:border-primary-300 outline-none transition-all resize-none font-medium text-slate-600 leading-relaxed italic text-sm"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="flex space-x-6">
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              disabled={submitting}
              className="px-12 py-5 rounded-[1.5rem] border-2 border-slate-100 text-slate-400 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all disabled:opacity-50"
            >
              Back
            </button>
          )}
          <button
            onClick={nextStep}
            disabled={(currentStep === 0 && !formData.name) || submitting}
            className="flex-1 btn-primary !rounded-[1.5rem] !py-6"
          >
            <span className="tracking-[0.1em]">
              {submitting ? 'Encrypting Profile...' : currentStep === steps.length - 1 ? 'Authorize Enrollment' : 'Save & Continue'}
            </span>
            {!submitting && <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
