import React, { useEffect, useState } from 'react';
import MasjidLogo from './MasjidLogo';

export default function SplashScreen({ onFinish }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 2500);
    const t2 = setTimeout(() => onFinish(), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onFinish]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-500 islamic-pattern"
      style={{
        background: 'linear-gradient(135deg, #003300 0%, #1B5E20 50%, #003300 100%)',
        opacity: fade ? 0 : 1,
      }}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border border-yellow-400 opacity-20"/>
        <div className="absolute top-6 left-6 w-44 h-44 rounded-full border border-yellow-400 opacity-10"/>
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full border border-yellow-400 opacity-20"/>
        <div className="absolute bottom-6 right-6 w-44 h-44 rounded-full border border-yellow-400 opacity-10"/>
        {/* Islamic geometric pattern */}
        {[...Array(8)].map((_, i) => (
          <div key={i}
            className="absolute border border-yellow-400 opacity-5 rounded-full"
            style={{ width: 60 + i * 40, height: 60 + i * 40, top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 px-8 text-center relative">
        {/* Logo with gold ring */}
        <div
          className="gold-pulse rounded-full p-4"
          style={{ background: 'rgba(201,168,76,0.15)', border: '2px solid #C9A84C' }}
        >
          <MasjidLogo size={90} color="#C9A84C" />
        </div>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 w-full max-w-xs">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-400"/>
          <span className="text-yellow-400 text-lg">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-400"/>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-yellow-300 leading-relaxed mb-1"
            style={{ textShadow: '0 2px 8px rgba(201,168,76,0.5)' }}>
            জামিয়া হাসানিয়া কওমিয়া
          </h1>
          <h2 className="text-xl font-semibold text-yellow-200 mb-4">ও এতিমখানা</h2>
          <p className="text-green-200 text-base">মাদরাসা ভর্তি ব্যবস্থাপনা সিস্টেম</p>
        </div>

        <div className="flex items-center gap-3 w-full max-w-xs">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-400"/>
          <span className="text-yellow-400 text-lg">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-400"/>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-yellow-400"
              style={{ animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }}/>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%, 80%, 100% { transform: scale(0); opacity: 0.5; } 40% { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}
