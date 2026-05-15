import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react';
import { cn } from '../lib/utils';

const faqs = [
  {
    category: 'General',
    icon: HelpCircle,
    questions: [
      {
        q: "Can children outgrow asthma?",
        a: "Many children with asthma experience fewer symptoms as they grow older, particularly if their asthma was triggered only by viral infections. However, the condition may return later in life."
      },
      {
        q: "How does air quality affect asthma?",
        a: "Pollutants like PM 2.5 can penetrate deep into the lungs, causing inflammation and triggering bronchial spasms. In Kolhapur, dust and industrial emissions are common irritants."
      }
    ]
  },
  {
    category: 'Safety',
    icon: ShieldCheck,
    questions: [
      {
        q: "Is it safe for an asthmatic child to play sports?",
        a: "Yes! In fact, physical activity is good for lung health. The key is managing 'Exercise-Induced Asthma' by warming up properly and keeping a reliever inhaler nearby."
      },
      {
        q: "What should I do if my child is wheezing?",
        a: "Check their risk score on BreatheEasy. If it's a mild wheeze, follow their clinician-approved action plan. If they struggle for breath, seek emergency care."
      }
    ]
  },
  {
    category: 'Medication',
    icon: Stethoscope,
    questions: [
      {
        q: "Are inhalers habit-forming?",
        a: "No. Inhalers are medical tools to manage inflammation or open airways. They are necessary to keep the lungs healthy and prevent permanent damage."
      }
    ]
  }
];

const AccordionItem = ({ q, a, index }: { q: string, a: string, index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className={cn(
          "text-lg font-bold transition-colors",
          isOpen ? "text-primary-600" : "text-gray-900 group-hover:text-primary-600"
        )}>
          {q}
        </span>
        <div className={cn(
          "p-1 rounded-lg transition-all",
          isOpen ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
        )}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-gray-600 leading-relaxed font-medium">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
       <header className="mb-12 space-y-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
          Common concerns addressed by pediatric specialists and respiratory therapists.
        </p>
      </header>

      <div className="space-y-12 mb-20">
        {faqs.map((category, i) => (
          <section key={i} className="space-y-6">
            <div className="flex items-center space-x-3 px-2">
               <category.icon className="w-5 h-5 text-primary-600" />
               <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">{category.category}</h2>
            </div>
            <div className="bg-white px-8 rounded-3xl border border-gray-100 shadow-xl shadow-primary-50/10">
               {category.questions.map((item, idx) => (
                 <AccordionItem key={idx} q={item.q} a={item.a} index={idx} />
               ))}
            </div>
          </section>
        ))}
      </div>

      <div className="p-8 bg-gray-900 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
         <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Still have questions?</h3>
            <p className="text-gray-400 font-medium">Our community specialists are here to help you 24/7.</p>
         </div>
         <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/40">
            Chat with an Expert
         </button>
      </div>
    </div>
  );
}
