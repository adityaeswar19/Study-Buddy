import React, { useState, useMemo } from 'react';
import Header from './components/layout/Header';
import Tabs from './components/layout/Tabs';
import PersonalTutor from './components/features/PersonalTutor';
import ExamPrepAssistant from './components/features/ExamPrepAssistant';
import CodingMentor from './components/features/CodingMentor';
import ProfilePage from './components/features/ProfilePage';
import { FEATURES, FeatureId } from './constants';
import { useAuth } from './contexts/AuthContext';
import LandingPage from './components/auth/LandingPage';
import Loader from './components/ui/Loader';


const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<FeatureId>(FeatureId.TUTOR);
  const { user, isLoading } = useAuth();

  const ActiveComponent = useMemo(() => {
    switch (activeFeature) {
      case FeatureId.TUTOR: return PersonalTutor;
      case FeatureId.EXAM_PREP: return ExamPrepAssistant;
      case FeatureId.CODING_MENTOR: return CodingMentor;
      case FeatureId.PROFILE: return ProfilePage;
      default: return PersonalTutor;
    }
  }, [activeFeature]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#020203] flex justify-center items-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (!user) return <LandingPage />;

  return (
    <div className="min-h-screen bg-[#020203] text-gray-100 font-sans flex flex-col items-center selection:bg-indigo-500/30">
      
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="w-full max-w-7xl mx-auto p-4 sm:p-10 relative z-10">
        <Header onNavigate={setActiveFeature} />
        
        <main className="mt-8 animate-in-up">
          <Tabs
            features={FEATURES}
            activeFeature={activeFeature}
            setActiveFeature={setActiveFeature}
          />
          
          <div className="mt-8 bg-white/[0.02] backdrop-blur-3xl p-4 sm:p-10 rounded-[3rem] border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.4)] min-h-[70vh]">
            <ActiveComponent />
          </div>
        </main>

        <footer className="text-center text-gray-600 text-[10px] mt-20 pb-10 font-black uppercase tracking-[0.5em]">
          <p className="flex items-center justify-center gap-4">
            Study Buddy &bull; 2024 &bull; Intelligence Augmented
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in-up { animation: in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

export default App;
