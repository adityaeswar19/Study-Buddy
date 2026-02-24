import React, { useState, useEffect } from 'react';
import { SparklesIcon } from '../icons/SparklesIcon';
import { useAuth } from '../../contexts/AuthContext';
import RamAgent from '../features/RamAgent';
import { FeatureId } from '../../constants';
import { ArrowsPointingOutIcon } from '../icons/ArrowsPointingOutIcon';
import { ArrowsPointingInIcon } from '../icons/ArrowsPointingInIcon';

interface HeaderProps {
    onNavigate: (featureId: FeatureId) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <header className="relative w-full max-w-5xl mx-auto flex flex-col items-center gap-10 py-10">
      
      {/* Platform Branding */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="flex items-center gap-6">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-2xl">
                <SparklesIcon className="text-indigo-400 h-8 w-8" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Study Buddy
            </h1>
        </div>
        <div className="flex flex-col gap-2">
            <p className="text-[10px] text-indigo-500 font-black uppercase tracking-[0.5em]">AI Learning Studio</p>
            <p className="text-xl text-gray-500 font-medium tracking-tight italic">Study Smarter, Not Harder</p>
        </div>
      </div>
      
      {user && (
        <>
            {/* Top Bar Navigation (Floating) */}
            <div className="fixed top-6 right-6 flex items-center gap-3 bg-black/40 p-2 rounded-3xl backdrop-blur-2xl border border-white/10 z-[100] shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                <button
                    onClick={toggleFullscreen}
                    className="p-3 text-gray-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"
                >
                    {isFullscreen ? <ArrowsPointingInIcon className="h-5 w-5" /> : <ArrowsPointingOutIcon className="h-5 w-5" />}
                </button>
                <div className="h-8 w-px bg-white/10 mx-1 hidden sm:block"></div>
                <div 
                  className="flex items-center gap-3 pl-2 pr-2 hidden sm:flex cursor-pointer hover:bg-white/5 rounded-2xl p-1 transition-all"
                  onClick={() => onNavigate(FeatureId.PROFILE)}
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-black text-white shadow-xl overflow-hidden border border-white/20">
                        {user.avatar ? (
                          <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                          user.name.charAt(0)
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white font-black text-xs uppercase tracking-widest">{user.name}</span>
                        <span className="text-gray-500 text-[9px] font-bold">{user.email}</span>
                    </div>
                </div>
                <button 
                    onClick={logout} 
                    className="bg-white text-black px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all shadow-xl"
                >
                    Logout
                </button>
            </div>
            <RamAgent onNavigate={onNavigate} />
        </>
      )}
    </header>
  );
};

export default Header;
