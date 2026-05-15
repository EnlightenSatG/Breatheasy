import { useState } from 'react';
import { motion } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Clock, User, ShieldCheck, ArrowRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const doctorName = searchParams.get('doctor') || 'Clinical Specialist';
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = [
    { day: 'Mon', date: '10 May' },
    { day: 'Tue', date: '11 May' },
    { day: 'Wed', date: '12 May' },
    { day: 'Thu', date: '13 May' },
    { day: 'Fri', date: '14 May' },
  ];

  const times = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  const handleProceed = () => {
    if (selectedDate && selectedTime) {
      navigate(`/payment?doctor=${encodeURIComponent(doctorName)}&date=${selectedDate}&time=${selectedTime}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 space-y-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-primary-600 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Registry
      </button>

      <header className="space-y-4">
        <div className="badge-clay bg-primary-50 text-primary-600">Clinical Scheduling Node</div>
        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-none text-display">Secure Sync.</h1>
        <p className="text-xl text-slate-500 font-medium">Synchronizing clinical availability for {doctorName}.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8 space-y-10">
          {/* Date Selector */}
          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Select Synchronization Date</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
              {dates.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDate(d.date)}
                  className={cn(
                    "flex-shrink-0 w-24 p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2",
                    selectedDate === d.date 
                      ? "bg-slate-950 border-slate-950 text-white shadow-xl" 
                      : "bg-white border-slate-100 text-slate-400 hover:border-primary-200"
                  )}
                >
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{d.day}</span>
                  <span className="text-sm font-black">{d.date}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Time Selector */}
          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Available Time Slots</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {times.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedTime(t)}
                  className={cn(
                    "p-5 rounded-2xl border-2 font-bold text-xs transition-all",
                    selectedTime === t
                      ? "bg-primary-500 border-primary-500 text-white shadow-lg shadow-primary-500/20"
                      : "bg-white border-slate-100 text-slate-500 hover:border-primary-100"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="md:col-span-4 space-y-6">
          <div className="card-sleek !p-8 bg-slate-50 border-slate-100 space-y-8 sticky top-32">
             <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary-500">
                      <User className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Provider</p>
                      <p className="text-sm font-black text-slate-900">{doctorName}</p>
                   </div>
                </div>
                {selectedDate && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-500">
                        <CalendarIcon className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Date</p>
                        <p className="text-sm font-black text-slate-900">{selectedDate}, 2024</p>
                    </div>
                  </div>
                )}
                {selectedTime && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary-600">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Time</p>
                        <p className="text-sm font-black text-slate-900">{selectedTime}</p>
                    </div>
                  </div>
                )}
             </div>

             <div className="pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-6">
                   <ShieldCheck className="w-4 h-4 text-primary-500" />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Encrypted Booking Registry</span>
                </div>
                <button 
                  disabled={!selectedDate || !selectedTime}
                  onClick={handleProceed}
                  className="w-full btn-primary !rounded-2xl !py-5 disabled:opacity-50 disabled:grayscale transition-all"
                >
                  Proceed to Payment
                  <ArrowRight className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
