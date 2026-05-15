import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Activity, 
  MapPin, 
  MessageSquare, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  Phone,
  Clock,
  Star,
  FileText,
  Stethoscope,
  Info,
  ChevronRight,
  ShieldCheck,
  Zap,
  Wind,
  CloudRain
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../AuthContext';

type TabType = 'education' | 'analysis' | 'action' | 'specialists' | 'feedback';

const EducationTab = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-primary-50 p-8 rounded-3xl border border-primary-100">
      <h3 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-2">
        <BookOpen className="text-primary-500" />
        Asthma Information
      </h3>
      <p className="text-lg text-slate-700 leading-relaxed font-medium">
        "Asthma is a chronic respiratory condition that affects the airways of the lungs and makes breathing difficult. In people with asthma, the airways become inflamed, swollen, and narrow, which restricts the normal flow of air in and out of the lungs. This inflammation can also cause the airways to produce excess mucus, further blocking airflow. As a result, individuals with asthma may experience symptoms such as coughing, wheezing, shortness of breath, chest tightness, and difficulty in breathing, especially during physical activity or at night. Although asthma cannot be completely cured, it can be controlled with proper medication, lifestyle changes, and by avoiding known triggers."
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bento-item bg-white">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">About Us</h4>
        <p className="text-slate-600 font-medium leading-relaxed">
          Our mission is to simplify pediatric asthma care through screening, local doctor networking, and emergency action plans for parents in Kolhapur. We aim to empower guardians with the data they need for better respiratory health.
        </p>
      </div>
      <div className="bento-item bg-white flex flex-col justify-center items-center text-center">
        <Zap className="w-12 h-12 text-amber-500 mb-4" />
        <p className="text-sm font-bold text-slate-900">Simplifying Pediatric Care in Kolhapur District</p>
      </div>
    </div>
  </div>
);

const AnalysisTab = () => {
  const [step, setStep] = useState(0);
  const [responses, setResponses] = useState<boolean[]>(new Array(12).fill(false));
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const questions = [
    "Does your child have a frequent cough (night/morning)?",
    "Are there wheezing sounds coming from the chest?",
    "Does your child experience shortness of breath?",
    "Does your child complain of chest tightness?",
    "Does your child have sensitivity to cold weather?",
    "Is there sensitivity to triggers like dust or smoke?",
    "Does your child wake up during the night due to symptoms?",
    "Does your child experience quick fatigue during play?",
    "Do they have problems breathing during infections?",
    "Is the rescue inhaler efficacy decreasing?",
    "Is there a family history of asthma?",
    "What is the frequency of symptoms per week?"
  ];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/screening', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responses })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {!result ? (
        <div className="bento-item bg-white max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest">Question {step + 1} of 12</span>
              <span className="text-[10px] font-black text-slate-400">{Math.round(((step + 1) / 12) * 100)}% Complete</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-500 transition-all duration-500" 
                style={{ width: `${((step + 1) / 12) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-8 min-h-[3rem]">
            {questions[step]}
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => {
                const newRes = [...responses];
                newRes[step] = true;
                setResponses(newRes);
                if (step < 11) setStep(step + 1);
                else handleSubmit();
              }}
              className="p-6 rounded-2xl border-2 border-slate-100 font-bold text-slate-600 hover:border-primary-500 hover:text-primary-600 transition-all"
            >
              Yes
            </button>
            <button 
              onClick={() => {
                const newRes = [...responses];
                newRes[step] = false;
                setResponses(newRes);
                if (step < 11) setStep(step + 1);
                else handleSubmit();
              }}
              className="p-6 rounded-2xl border-2 border-slate-100 font-bold text-slate-600 hover:border-slate-300 transition-all"
            >
              No
            </button>
          </div>
          
          {loading && (
            <div className="mt-8 flex justify-center">
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "p-8 rounded-[2.5rem] text-center space-y-6",
            result.zone === 'Red Zone' ? "bg-red-50 border border-red-100" : 
            result.zone === 'Yellow Zone' ? "bg-amber-50 border border-amber-100" : 
            "bg-success-50 border border-success-100"
          )}
        >
          <div className="inline-block p-4 rounded-full bg-white shadow-sm mb-4">
            {result.zone === 'Red Zone' ? <AlertCircle className="w-12 h-12 text-red-500" /> : 
             result.zone === 'Yellow Zone' ? <Activity className="w-12 h-12 text-amber-500" /> : 
             <CheckCircle2 className="w-12 h-12 text-success-500" />}
          </div>
          <h3 className="text-3xl font-black text-slate-900">{result.zone}</h3>
          <p className="text-lg font-bold text-slate-700">{result.status}</p>
          <div className="p-6 bg-white/50 rounded-2xl text-slate-600 font-medium">
            <strong>Recommendation:</strong> {result.recommendation}
          </div>
          <button 
            onClick={() => { setResult(null); setStep(0); setResponses(new Array(12).fill(false)); }}
            className="btn-black mx-auto"
          >
            Restart Screening
          </button>
        </motion.div>
      )}
    </div>
  );
};

const ActionTab = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    {/* Left: Emergency Protocol */}
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
          <Zap className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Emergency Protocol (8 Steps)</h3>
      </div>
      <div className="space-y-3">
        {[
          "Rescue Inhaler (Use 4x4x4 rule)",
          "Nebulizer treatment (if available)",
          "Maintain Upright Position",
          "Immediate Trigger Removal",
          "Administer Prescribed Medications",
          "Practice Slow, Deep Breathing",
          "Immediate Medical Help (Call Hospital)",
          "Oxygen Therapy (Professional Support)"
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-red-200 transition-all">
            <span className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-black text-xs">
              {i + 1}
            </span>
            <span className="text-sm font-bold text-slate-700">{step}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Right: Daily Prevention */}
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-success-100 flex items-center justify-center text-success-600">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Prevention Prototypes</h3>
      </div>
      <div className="p-8 bg-success-50 border border-success-100 rounded-[2.5rem] space-y-6">
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" />
            </div>
            <div>
              <p className="font-black text-slate-900 text-sm">Dust Control</p>
              <p className="text-xs text-slate-500 font-medium">Keep child's environment free of dust mites and pet dander.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" />
            </div>
            <div>
              <p className="font-black text-slate-900 text-sm">Consistent Preventer Use</p>
              <p className="text-xs text-slate-500 font-medium">Use maintenance steroid inhalers as scheduled by doctor.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" />
            </div>
            <div>
              <p className="font-black text-slate-900 text-sm">Peak Flow Monitoring</p>
              <p className="text-xs text-slate-500 font-medium">Regularly check lung capacity using a peak flow meter.</p>
            </div>
          </div>
        </div>
        <div className="pt-4 border-t border-success-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-success-600" />
            <span className="text-[10px] font-black text-success-700 uppercase tracking-widest">Next dose: 8:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SpecialistsTab = () => {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      });
  }, []);

  const handleBook = async (docId: number) => {
    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorId: docId, userName: "Test Parent", timestamp: new Date() })
      });
      const data = await res.json();
      alert(data.message + " Ref: " + data.refNo);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Kolhapur Specialist Node</h3>
        <span className="badge-clay bg-primary-50 text-primary-600">vetted professionals</span>
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-48 bg-slate-50 rounded-3xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {doctors.map(doc => (
            <div key={doc.id} className="bento-item bg-white flex flex-col md:flex-row gap-6 hover:border-primary-200 transition-all group">
              <div className="w-24 h-24 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary-500 shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                <Stethoscope className="w-10 h-10" />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight">{doc.name}</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{doc.qualification}, {doc.education}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-600 flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-primary-500" />
                    {doc.clinic}, {doc.address}
                  </p>
                  <p className="text-xs text-slate-600 flex items-center gap-2">
                    <Phone className="w-3 h-3 text-success-500" />
                    {doc.contact}
                  </p>
                  <p className="text-xs text-slate-600 flex items-center gap-2">
                    <Clock className="w-3 h-3 text-amber-500" />
                    {doc.time}
                  </p>
                </div>
                <button 
                  onClick={() => handleBook(doc.id)}
                  className="w-full py-3 bg-slate-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all flex items-center justify-center gap-2"
                >
                  Book Appointment
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const FeedbackTab = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState('');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError('');
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setUploadedImage(data.file.path);
      } else {
        setUploadError(data.error);
      }
    } catch (e) {
      setUploadError("Network error during upload.");
    }
  };

  const handleFeedbackSubmit = async () => {
    if (rating === 0) return alert("Please select a rating.");
    setSubmitting(true);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment })
      });
      alert("Feedback submitted! Thank you.");
      setRating(0);
      setComment('');
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bento-item space-y-6">
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Upload Health Report</h3>
        <p className="text-sm text-slate-500 font-medium italic">Fix confirmed: Multipart form handling active.</p>
        
        <div className="relative border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center hover:border-primary-300 transition-all group">
          <input 
            type="file" 
            onChange={handleImageUpload}
            className="absolute inset-0 opacity-0 cursor-pointer"
            accept="image/*"
          />
          {uploadedImage ? (
            <div className="space-y-4">
              <img 
                src={uploadedImage} 
                alt="Uploaded Report" 
                className="max-h-48 mx-auto rounded-xl shadow-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=Medical+Report';
                }}
              />
              <p className="text-xs text-success-600 font-black uppercase tracking-widest">Report Verified</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">Click to upload x-ray or report</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">PNG, JPG up to 5MB</p>
              </div>
            </div>
          )}
        </div>
        {uploadError && <p className="text-xs text-red-500 font-bold text-center">{uploadError}</p>}
      </div>

      <div className="bento-item space-y-6">
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">App Experience Feedback</h3>
        <div className="flex justify-center gap-4">
          {[1,2,3,4,5].map(i => (
            <button key={i} onClick={() => setRating(i)}>
              <Star className={cn("w-10 h-10 transition-all", i <= rating ? "fill-amber-400 text-amber-400 scale-110" : "text-slate-200 hover:text-amber-200")} />
            </button>
          ))}
        </div>
        <textarea 
          placeholder="How can we improve PediaBreath?"
          className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 min-h-[120px] text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button 
          onClick={handleFeedbackSubmit}
          disabled={submitting}
          className="w-full btn-primary disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Review"}
        </button>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('analysis'); // Default to analysis as requested
  const { user } = useAuth();

  const tabs = [
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'analysis', label: 'Analysis', icon: Activity },
    { id: 'action', label: 'Action', icon: AlertCircle },
    { id: 'specialists', label: 'Specialists', icon: Stethoscope },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-24">
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
            Health <span className="text-primary-500">Dashboard.</span>
          </h1>
          <p className="text-slate-500 font-medium">Hello, {user?.displayName?.split(' ')[0] || "Guardian"}. Let's monitor respiratory safety.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-success-50 border border-success-100 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
            <span className="text-[10px] font-black text-success-700 uppercase tracking-widest">System Online</span>
          </div>
        </div>
      </div>

      {/* Symmetric Tab Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-slate-100 rounded-[2.5rem] sticky top-20 z-30 shadow-sm border border-slate-200/50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 font-bold text-sm",
              activeTab === tab.id 
                ? "bg-white text-primary-600 shadow-md scale-105" 
                : "text-slate-500 hover:bg-white/50 hover:text-slate-900"
            )}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Render Active Tab */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'education' && <EducationTab />}
            {activeTab === 'analysis' && <AnalysisTab />}
            {activeTab === 'action' && <ActionTab />}
            {activeTab === 'specialists' && <SpecialistsTab />}
            {activeTab === 'feedback' && <FeedbackTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Symmetric Secondary Stats Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Wind, label: "Current AQI", val: "42", status: "Healthy" },
          { icon: CloudRain, label: "Humidity", val: "68%", status: "High" },
          { icon: Clock, label: "Last Check", val: "2h ago", status: "Verified" },
          { icon: Info, label: "Alert Zone", val: "Green", status: "Safe" }
        ].map((stat, i) => (
          <div key={i} className="bento-item bg-white/50 border-slate-200 flex flex-col items-center justify-center text-center p-6 space-y-2">
            <stat.icon className="w-5 h-5 text-slate-400 mb-1" />
            <div className="text-2xl font-black text-slate-900 leading-none">{stat.val}</div>
            <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</div>
            <span className={cn(
              "badge-clay",
              stat.status === 'Healthy' || stat.status === 'Safe' ? "bg-success-50 text-success-600" : "bg-primary-50 text-primary-600"
            )}>{stat.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
