import { useState } from 'react';
import { motion } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck, CheckCircle2, ChevronLeft, ArrowRight, Wallet } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Payment() {
  const [searchParams] = useSearchParams();
  const doctorName = searchParams.get('doctor') || 'Specialist';
  const date = searchParams.get('date');
  const time = searchParams.get('time');
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Confirmed after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 max-w-md"
        >
          <div className="w-24 h-24 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Sync Confirmed.</h1>
          <p className="text-slate-500 font-medium">Your appointment with {doctorName} is secured for {date} at {time}.</p>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Registry ID</p>
             <p className="text-sm font-mono font-bold text-slate-900">#AG-SYNC-{(Math.random() * 10000).toFixed(0)}</p>
          </div>
          <p className="text-xs text-slate-400 animate-pulse">Redirecting to Intelligence Hub...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 space-y-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-primary-600 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Scheduling
      </button>

      <header className="space-y-4">
        <div className="badge-clay bg-primary-50 text-primary-600">Secure Payment Terminal</div>
        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-none text-display">Settlement.</h1>
        <p className="text-xl text-slate-500 font-medium">Finalize clinical synchronization fee.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7 space-y-10">
          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Select Payment Method</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('card')}
                className={cn(
                  "p-6 rounded-[2rem] border-2 transition-all flex flex-col items-start gap-4",
                  paymentMethod === 'card' 
                    ? "bg-slate-950 border-slate-950 text-white shadow-xl" 
                    : "bg-white border-slate-100 text-slate-400 hover:border-primary-200"
                )}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-sm font-black uppercase tracking-widest">Credit Card</span>
              </button>
              <button
                onClick={() => setPaymentMethod('upi')}
                className={cn(
                  "p-6 rounded-[2rem] border-2 transition-all flex flex-col items-start gap-4",
                  paymentMethod === 'upi' 
                    ? "bg-slate-950 border-slate-950 text-white shadow-xl" 
                    : "bg-white border-slate-100 text-slate-400 hover:border-primary-200"
                )}
              >
                <Wallet className="w-6 h-6" />
                <span className="text-sm font-black uppercase tracking-widest">UPI Sync</span>
              </button>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Payment Credentials</h3>
            {paymentMethod === 'card' ? (
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Card Number" 
                  className="w-full bg-slate-50 border border-slate-100 p-5 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none" />
                  <input type="text" placeholder="CVV" className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="VPA / UPI ID (e.g. user@okaxis)" 
                  className="w-full bg-slate-50 border border-slate-100 p-5 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
              </div>
            )}
          </section>
        </div>

        <div className="md:col-span-5">
           <div className="card-sleek !p-10 bg-slate-900 border-slate-800 text-white space-y-8 sticky top-32">
              <div className="space-y-6">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Synchronization Summary</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Clinical Fee</span>
                  <span className="text-lg font-black font-mono">₹850.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Sync Tax (GST 18%)</span>
                  <span className="text-lg font-black font-mono">₹153.00</span>
                </div>
                <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-base font-black uppercase tracking-widest">Total Secure</span>
                  <span className="text-2xl font-black font-mono text-primary-400">₹1,003.00</span>
                </div>
              </div>

              <div className="pt-6">
                 <div className="flex items-center gap-2 mb-6">
                    <ShieldCheck className="w-4 h-4 text-primary-400" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">256-bit AES Encryption Active</span>
                 </div>
                 <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full btn-primary bg-primary-500 hover:bg-primary-600 !rounded-3xl !py-6 font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-primary-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
                 >
                   {isProcessing ? (
                     <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing Sync...
                     </>
                   ) : (
                     <>
                      Authorize Payment
                      <ArrowRight className="w-5 h-5" />
                     </>
                   )}
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
