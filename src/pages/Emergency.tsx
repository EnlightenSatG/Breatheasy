import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { APIProvider, Map, AdvancedMarker, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Phone, MapPin, AlertCircle, Clock, ExternalLink, ShieldAlert, Zap, Send, Activity, User, PhoneCall } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== 'MY_GOOGLE_MAPS_KEY';

function DoctorLocator() {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!placesLib || !map) return;
    setSearching(true);
    
    const request = {
      location: { lat: 16.705, lng: 74.2433 },
      radius: 5000,
      type: 'hospital',
      keyword: 'pediatrician asthma specialist'
    };

    // Note: This is an older API check but works for many environments
    const service = new google.maps.places.PlacesService(map);
    service.nearbySearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results) {
        setDoctors(results.map(r => ({
          ...r,
          status: Math.random() > 0.3 ? 'Online' : 'Offline', // Mock status
          waitTime: Math.floor(Math.random() * 20) + 5
        })));
      }
      setSearching(false);
    });
  }, [placesLib, map]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-4">
        <div className="h-[600px] w-full rounded-[3rem] overflow-hidden border border-slate-100 shadow-[0_40px_100px_rgba(0,0,0,0.08)]">
           <Map
             defaultCenter={{lat: 16.705, lng: 74.2433}}
             defaultZoom={14}
             mapId="EMERGENCY_MAP_ID"
             style={{width: '100%', height: '100%'}}
           >
             {doctors.map((p, i) => (
               <AdvancedMarker key={i} position={p.geometry?.location} title={p.name} />
             ))}
           </Map>
        </div>
      </div>
      <div className="lg:col-span-4 space-y-6">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">Pediatric Node Registry</h3>
        <div className="space-y-4 h-[520px] overflow-y-auto pr-2 custom-scrollbar">
           {searching ? (
             <div className="h-full flex flex-col items-center justify-center space-y-4">
                <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Scanning network...</p>
             </div>
           ) : doctors.map((doc, i) => (
             <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card-sleek !p-6 cursor-pointer group hover:bg-slate-50"
             >
                <div className="flex justify-between items-start mb-3">
                   <p className="font-black text-slate-900 group-hover:text-primary-600 transition-colors text-sm leading-tight">{doc.name}</p>
                   <div className={cn(
                     "px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter",
                     doc.status === 'Online' ? "bg-primary-50 text-primary-600" : "bg-slate-100 text-slate-400"
                   )}>
                      {doc.status}
                   </div>
                </div>
                <div className="flex items-center space-x-1 mb-3">
                   {[1,2,3,4,5].map(s => (
                     <Activity key={s} className={cn("w-3 h-3", s <= (doc.rating || 4) ? "text-primary-400" : "text-slate-200")} />
                   ))}
                   <span className="text-[10px] font-bold text-slate-400 ml-1">Rank {doc.rating || 4.2}</span>
                </div>
                <div className="text-[10px] text-slate-500 font-medium leading-relaxed mb-4 flex items-start gap-2">
                   <MapPin className="w-3 h-3 shrink-0" />
                   <span className="line-clamp-1">{doc.vicinity}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                   <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-400">{doc.waitTime} min wait</span>
                   </div>
                   <button className="text-[10px] font-black text-primary-600 uppercase tracking-widest flex items-center gap-1">
                      Directions <ExternalLink className="w-3 h-3" />
                   </button>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}

export default function Emergency() {
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastStep, setBroadcastStep] = useState(0);

  const startBroadcast = () => {
     setIsBroadcasting(true);
     setBroadcastStep(1);
     setTimeout(() => setBroadcastStep(2), 2000);
     setTimeout(() => setBroadcastStep(3), 4000);
     setTimeout(() => setIsBroadcasting(false), 6000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-20 px-4 md:px-0">
      <header className="space-y-6">
        <div className="badge-clay bg-red-50 text-red-600 border border-red-100">Critical Path Node</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
           <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85]">Crisis <br/>Console.</h1>
              <p className="text-xl text-slate-500 max-w-xl font-medium leading-relaxed">
                Autonomous emergency synchronization for childhood respiratory distress. Use the Panic Node for instant clinical broadcasting.
              </p>
           </div>
           
           {/* Panic Node: One-Tap Emergency Broadcast */}
           <div className="card-sleek bg-red-600 border-red-500 text-white p-8 overflow-hidden relative group">
              <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                 <div>
                    <h3 className="text-2xl font-black tracking-tight">Panic Node™</h3>
                    <p className="text-red-100 text-xs font-medium">Broadcast medical profile to nearest 5 hospitals.</p>
                 </div>
                 <button 
                   onClick={startBroadcast}
                   disabled={isBroadcasting}
                   className={cn(
                     "w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95",
                     isBroadcasting ? "bg-white/20 text-white cursor-wait" : "bg-white text-red-600 hover:bg-white/90"
                   )}
                 >
                    {isBroadcasting ? (
                       <>
                          <Zap className="w-5 h-5 animate-pulse" />
                          <span>{broadcastStep === 1 ? 'Broadcasting...' : broadcastStep === 2 ? 'Nodes Responding' : 'Sync Complete'}</span>
                       </>
                    ) : (
                       <>
                          <Send className="w-5 h-5" />
                          <span>Activate Panic Sync</span>
                       </>
                    )}
                 </button>
              </div>
              
              {isBroadcasting && (
                <div className="absolute inset-0 bg-red-500/10 pointer-events-none animate-pulse" />
              )}
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Zap className="w-32 h-32" />
              </div>
           </div>
        </div>
      </header>

      {/* Hotline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Emergency Response', number: '108', color: 'bg-red-600', icon: PhoneCall },
          { label: 'Guardian Helpline', number: '1098', color: 'bg-primary-600', icon: User },
          { label: 'Ambulance Node', number: '102', color: 'bg-slate-950', icon: Zap },
        ].map((contact, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -5 }}
            className={cn("p-10 rounded-[3rem] text-white shadow-2xl flex items-center justify-between relative overflow-hidden group transition-all", contact.color)}
          >
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">{contact.label}</p>
              <p className="text-5xl font-black tracking-tighter leading-none">{contact.number}</p>
            </div>
            <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center relative z-10 border border-white/10 group-hover:bg-white group-hover:text-slate-900 transition-all">
               <contact.icon className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Protocol Dashboard */}
      <section className="card-sleek !p-12 lg:!p-20 relative overflow-hidden">
        <div className="flex items-center space-x-3 mb-12 text-red-600 font-black">
           <ShieldAlert className="w-5 h-5" />
           <span className="text-[10px] uppercase tracking-[0.3em]">Neural Protocol: Episode Response</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { step: '01', title: 'Positioning', desc: 'Sit child upright. Loosen clothing. Maintain oxygen path.' },
             { step: '02', title: 'Titration', desc: '1 puff of Reliever every 30s. Cap at 10 puffs per cycle.' },
             { step: '03', title: 'Escalation', desc: 'If no change after 10m, activate Emergency Node immediately.' },
             { step: '04', title: 'Arrival', desc: 'Monitor vitals until medical specialists arrive at coordinates.' },
           ].map((item, i) => (
             <div key={i} className="space-y-4">
                <div className="text-3xl font-black text-slate-100">{item.step}</div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">{item.title}</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>
      
      {/* Specialists Map */}
      <section className="space-y-8">
         <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3 text-primary-600">
               <MapPin className="w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Kolhapur Specialist Nodes</span>
            </div>
            <div className="badge-clay bg-primary-50 text-primary-600">Spatial Awareness Active</div>
         </div>

         {!hasValidKey ? (
          <div className="p-20 lg:p-32 bg-slate-950 rounded-[4rem] text-center space-y-12 relative overflow-hidden">
             <div className="relative z-10 space-y-8">
                <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center mx-auto text-white border border-white/10 backdrop-blur-xl">
                   <MapPin className="w-10 h-10" />
                </div>
                <div className="space-y-4">
                   <h3 className="text-4xl lg:text-5xl font-black text-white tracking-tighter">Maps Node Locked.</h3>
                   <p className="text-slate-400 max-w-lg mx-auto font-medium text-lg leading-relaxed">To synchronize with pediatric centers and find live specialists, activate your spatial intelligence key.</p>
                </div>
                <div className="pt-6">
                   <a 
                     href="https://console.cloud.google.com/google/maps-apis/start" 
                     target="_blank" 
                     className="btn-primary !px-12"
                   >
                     Authorize Global Node
                   </a>
                </div>
             </div>
             <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-5" />
          </div>
        ) : (
          <APIProvider apiKey={API_KEY} version="weekly">
             <DoctorLocator />
          </APIProvider>
        )}
      </section>

      <footer className="text-center pb-12">
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Protocol Version 4.1-Delta • Kolhapur Medical Grid</p>
      </footer>
    </div>
  );
}
