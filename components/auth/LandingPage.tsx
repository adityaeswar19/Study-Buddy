import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';
import Loader from '../ui/Loader';

const LandingPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { initiateLogin } = useAuth();

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      initiateLogin(email, password);
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#020203] text-white selection:bg-indigo-500/30 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-600/20 blur-[150px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="relative z-10 w-full max-w-xl text-center flex flex-col items-center">
        
        {/* Floating Logo Badge */}
        <div className="mb-8 animate-float">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative p-5 bg-black rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl">
              <SparklesIcon className="h-10 w-10 text-indigo-400" />
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="space-y-4 mb-12 animate-in-up">
          <h1 className="text-6xl sm:text-7xl font-black tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            Study Buddy
          </h1>
          <p className="text-indigo-400 font-bold uppercase tracking-[0.4em] text-[10px] sm:text-xs">
            The Next-Gen AI Learning Platform
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent mx-auto mt-6"></div>
          <p className="text-xl sm:text-2xl text-gray-400 font-medium tracking-tight">
            Study Smarter, <span className="text-white italic">Not Harder</span>
          </p>
        </div>

        {/* Login Card */}
        <div className="w-full animate-in-up-delay bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 sm:p-12 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleLoginSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="group text-left">
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-indigo-400 transition-colors">
                  Workspace Email
                </label>
                <div className="relative">
                   <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder-gray-700 shadow-inner"
                  />
                </div>
              </div>

              <div className="group text-left">
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-indigo-400 transition-colors">
                  Secure Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder-gray-700 shadow-inner"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !email || !password}
              className="w-full py-5 text-sm rounded-2xl bg-white text-black hover:bg-indigo-50 font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-[0.98] transition-all group"
            >
              {isSubmitting ? <Loader size="sm" className="mx-auto" /> : (
                <span className="flex items-center justify-center gap-2">
                  Launch Platform
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </span>
              )}
            </Button>
          </form>
        </div>
        
        <p className="mt-12 text-gray-600 text-[9px] uppercase tracking-[0.5em] font-bold">
          Encrypted &bull; AI Powered &bull; Realtime
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.1); }
        }
        @keyframes in-up {
          from { opacity: 0; transform: translateY(30px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-in-up { animation: in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-in-up-delay { animation: in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; opacity: 0; }
      `}</style>
    </div>
  );
};

export default LandingPage;
