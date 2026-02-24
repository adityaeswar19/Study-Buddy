import React from 'react';
import { FeatureId } from '../../constants';

interface Feature {
  id: FeatureId;
  name: string;
  icon: React.ReactNode;
}

interface TabsProps {
  features: Feature[];
  activeFeature: FeatureId;
  setActiveFeature: (feature: FeatureId) => void;
}

const Tabs: React.FC<TabsProps> = ({ features, activeFeature, setActiveFeature }) => {
  return (
    <div className="flex justify-center mb-4">
      <div className="inline-flex items-center bg-white/[0.03] p-1.5 rounded-[2rem] border border-white/5 backdrop-blur-3xl shadow-2xl">
        {features.map((feature) => (
          <button
            key={feature.id}
            onClick={() => setActiveFeature(feature.id)}
            className={`relative flex items-center gap-3 px-6 py-3 text-xs font-black uppercase tracking-widest rounded-full transition-all duration-500
              ${
                activeFeature === feature.id
                  ? 'text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }
            `}
            role="tab"
            aria-selected={activeFeature === feature.id}
          >
            {activeFeature === feature.id && (
              <div className="absolute inset-0 bg-white/5 rounded-full ring-1 ring-white/20 animate-in-scale"></div>
            )}
            <span className={`relative z-10 transition-transform duration-300 ${activeFeature === feature.id ? 'scale-110 text-indigo-400' : ''}`}>
              {feature.icon}
            </span>
            <span className="relative z-10 hidden sm:inline">{feature.name}</span>
          </button>
        ))}
      </div>
      <style>{`
        @keyframes in-scale {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in-scale { animation: in-scale 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Tabs;
