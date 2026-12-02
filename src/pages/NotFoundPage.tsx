import React from 'react';
import { Compass, ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-md mx-auto px-4 py-28 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center mx-auto mb-2">
        <Compass className="w-8 h-8" />
      </div>
      <h1 className="font-display text-4xl font-bold text-stone-900 dark:text-stone-100">
        404
      </h1>
      <h2 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200">
        Off the Beaten Trail
      </h2>
      <p className="text-xs text-stone-500 leading-relaxed max-w-xs mx-auto">
        The page or experience you are looking for has moved or does not exist on the marketplace.
      </p>
      <div className="pt-4">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </div>
    </div>
  );
};
