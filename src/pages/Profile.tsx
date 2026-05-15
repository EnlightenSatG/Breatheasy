import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, ClipboardList, Pill, Thermometer, Save, Trash2, HeartPulse, LogOut, Activity, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { useAuth } from '../AuthContext';
import { userService } from '../services/userService';
import { auth } from '../components/firebase';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    userService.getProfile(user.uid).then(data => {
      setProfile(data);
      setLoading(false);
    });
  }, [user, authLoading]);

  const handleSave = async () => {
    if (!user || !profile) return;
    await userService.updateProfile(user.uid, profile);
    setEditing(false);
  };

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  if (loading || authLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!profile) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
       <div className="w-24 h-24 bg-slate-100 rounded-[2rem] flex items-center justify-center border border-slate-200">
          <User className="w-10 h-10 text-slate-400" />
       </div>
       <div className="text-center space-y-3">
          <h2 className="text-3xl font-black text-slate-800 tracking-tighter">No Profile Found</h2>
          <p className="text-slate-500 max-w-xs font-medium leading-relaxed">You haven't initialized your child's clinical profile in our medical node yet.</p>
       </div>
       <button 
         onClick={() => navigate('/signup')}
         className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
       >
          Create Medical Profile
       </button>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-4">
        <div className="flex items-center space-x-6">
           <div className="relative group">
             <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center border border-slate-200 shadow-sm relative z-10 overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-10 h-10 text-blue-600" />
                )}
             </div>
             <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 border-4 border-slate-50 rounded-2xl z-20 shadow-sm" />
             <div className="absolute inset-0 bg-blue-100 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
           </div>
           <div>
              <h1 className="text-4xl lg:text-5xl font-black text-slate-800 tracking-tighter leading-none mb-2">{profile.name}</h1>
              <div className="flex items-center space-x-2 text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em]">
                 <Activity className="w-3.5 h-3.5 text-blue-500" />
                 <span>Monitoring Sync Since {new Date().getFullYear()}</span>
              </div>
           </div>
        </div>
        <div className="flex items-center space-x-4">
           {editing ? (
              <>
                <button 
                  onClick={() => setEditing(false)}
                  className="px-6 py-3 rounded-2xl border border-slate-200 font-bold text-slate-600 hover:bg-white transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all text-sm shadow-xl shadow-blue-100"
                >
                   <Save className="w-4 h-4 inline-block mr-2" />
                   Save Changes
                </button>
              </>
           ) : (
              <>
                <button 
                  onClick={() => setEditing(true)}
                  className="px-6 py-3 rounded-2xl border border-slate-200 font-bold text-slate-600 hover:bg-white transition-all text-sm shadow-sm"
                >
                  Modify Registry
                </button>
                <button 
                  onClick={handleLogout}
                  className="px-6 py-3 bg-white text-slate-500 border border-slate-200 rounded-2xl font-bold hover:text-red-500 hover:border-red-100 transition-all text-sm shadow-sm"
                >
                   <LogOut className="w-4 h-4 inline-block mr-2" />
                   Logout
                </button>
              </>
           )}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Vital Info */}
        <div className="md:col-span-4 space-y-8">
          <section className="card-sleek space-y-8">
             <div className="flex items-center space-x-3 text-slate-400 font-black">
                <Thermometer className="w-4 h-4 text-blue-500" />
                <span className="text-[10px] uppercase tracking-widest leading-none">Vital Bio-Data</span>
             </div>
             
             <div className="space-y-6">
                <div className="space-y-2">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Patient Age</p>
                   {editing ? (
                      <input 
                        type="number" 
                        value={profile.age} 
                        onChange={e => setProfile({...profile, age: Number(e.target.value)})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 font-bold text-lg focus:ring-2 focus:ring-blue-500/20"
                      />
                   ) : (
                      <p className="text-3xl font-black text-slate-800 tracking-tighter">{profile.age} <span className="text-sm font-bold text-slate-400">Years</span></p>
                   )}
                </div>
                <div className="space-y-2">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Severity Index</p>
                   <div className="flex items-center space-x-2">
                      <div className={cn(
                        "w-3 h-3 rounded-full shadow-sm",
                        profile.currentCondition === 'severe' ? "bg-red-500" :
                        profile.currentCondition === 'moderate' ? "bg-amber-500" : "bg-emerald-500"
                      )} />
                      <p className="text-lg font-bold capitalize text-slate-700">{profile.currentCondition}</p>
                   </div>
                </div>
             </div>

             <div className="space-y-4 pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Triggers</p>
                <div className="flex flex-wrap gap-2">
                   {profile.triggers.map(t => (
                      <span key={t} className="px-3 py-1 bg-slate-50 border border-slate-100 text-slate-600 rounded-lg text-[10px] font-bold tracking-wide uppercase">
                         {t}
                      </span>
                   ))}
                </div>
             </div>
          </section>

          <section className="bg-slate-900 card-sleek border-0 text-white relative overflow-hidden">
             <div className="relative z-10 space-y-4">
                <div className="flex items-center space-x-2 text-blue-400 font-bold">
                   <HeartPulse className="w-4 h-4" />
                   <span className="text-[10px] uppercase tracking-widest">Data Guard</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight">Privacy Node</h3>
                <p className="text-slate-400 text-xs font-medium leading-relaxed">
                   Clinical data is encrypted and synced with our regional medical monitoring node. Access is strictly audited.
                </p>
             </div>
             <ShieldAlertIcon className="absolute top-0 right-0 p-4 w-32 h-32 text-white/5 -rotate-12 pointer-events-none" />
          </section>
        </div>

        {/* Clinical History & Pharmacology */}
        <div className="md:col-span-8 space-y-8">
          <section className="card-sleek space-y-8">
             <div className="flex items-center space-x-3 text-slate-400 font-black">
                <ClipboardList className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] uppercase tracking-widest leading-none">Clinical History Narrative</span>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-3">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Developmental Path</p>
                   <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 min-h-[120px]">
                      <p className="text-sm text-slate-600 leading-relaxed font-medium italic">
                        "{profile.medicalHistory || 'Historical background not provided yet.'}"
                      </p>
                   </div>
                </div>
                <div className="space-y-3">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Past Interventions</p>
                   <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 min-h-[120px]">
                      <p className="text-sm text-slate-600 leading-relaxed font-medium italic">
                        "{profile.treatmentHistory || 'Treatment history registry empty.'}"
                      </p>
                   </div>
                </div>
             </div>
          </section>

          <section className="card-sleek space-y-8">
             <div className="flex items-center justify-between">
               <div className="flex items-center space-x-3 text-slate-400 font-black">
                  <Pill className="w-4 h-4 text-amber-500" />
                  <span className="text-[10px] uppercase tracking-widest leading-none">Pharmacology Registry</span>
               </div>
               <span className="text-[10px] bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-black uppercase tracking-widest">Clinical Grade</span>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="p-6 bg-slate-900 rounded-[2rem] border border-slate-800 shadow-xl shadow-slate-900/10">
                     <p className="text-xl font-bold text-white tracking-tight">{profile.medicines || 'Unmonitored'}</p>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Active Rx Registry</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Critical compliance alert: All medications must be cross-verified with a pediatric pulmonologist. 
                    Ensure rescue inhalers (Relievers) are verified daily.
                  </p>
                  <div className="flex items-center space-x-2 text-xs font-bold text-blue-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Registry synchronization active</span>
                  </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ShieldAlertIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}
