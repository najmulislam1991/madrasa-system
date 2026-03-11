import React from 'react';
import MasjidLogo from '../components/MasjidLogo';

export default function About() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden fade-in">
        {/* Hero */}
        <div className="px-6 py-10 text-center"
          style={{ background: 'linear-gradient(135deg, #003300 0%, #1B5E20 50%, #003300 100%)' }}>
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full" style={{ background: 'rgba(201,168,76,0.2)', border: '2px solid #C9A84C' }}>
              <MasjidLogo size={80} color="#C9A84C"/>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-yellow-300 leading-relaxed">
            জামিয়া হাসানিয়া কওমিয়া
          </h1>
          <h2 className="text-xl font-semibold text-yellow-200 mb-3">ও এতিমখানা</h2>
          <div className="h-0.5 w-24 mx-auto bg-yellow-400 rounded"/>
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          {[
            { icon: '📍', label: 'গ্রাম', value: 'রঘুনাথপুর, শিঙ্গাশোলপুর' },
            { icon: '🏙️', label: 'উপজেলা ও জেলা', value: 'কালিয়া, নড়াইল' },
            { icon: '📞', label: 'মোবাইল', value: '০১৭৫২৩৬৮৭৪১' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-green-50 border border-green-100">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-xs text-green-600 font-medium">{item.label}</p>
                <p className="font-bold text-green-900">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Departments */}
        <div className="px-6 pb-6">
          <h3 className="font-bold text-green-800 mb-3">বিভাগসমূহ</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'কিরাত বিভাগ', icon: '📖', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
              { name: 'হিফজ বিভাগ', icon: '🕌', color: 'bg-amber-50 border-amber-300 text-amber-800' },
              { name: 'কিতাব বিভাগ', icon: '📚', color: 'bg-blue-50 border-blue-300 text-blue-800' },
            ].map(d => (
              <div key={d.name} className={`rounded-xl p-3 text-center border ${d.color}`}>
                <div className="text-2xl mb-1">{d.icon}</div>
                <p className="text-xs font-semibold leading-tight">{d.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-center">
          <p className="text-gray-400 text-xs">মাদরাসা ভর্তি ব্যবস্থাপনা সিস্টেম v1.0</p>
          <p className="text-gray-300 text-xs mt-1">সর্বস্বত্ব সংরক্ষিত © ২০২৫</p>
        </div>
      </div>
    </div>
  );
}
