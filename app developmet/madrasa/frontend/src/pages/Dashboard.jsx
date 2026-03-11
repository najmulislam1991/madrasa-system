import React, { useEffect, useState } from 'react';
import { studentAPI } from '../services/api';
import { DEPT_COLORS, formatDate } from '../services/constants';
import { Link } from 'react-router-dom';

function StatCard({ label, value, icon, color, bg }) {
  return (
    <div className={`rounded-2xl p-5 ${bg} shadow-md fade-in flex items-center gap-4`}
      style={{ border: `1px solid ${color}30` }}>
      <div className="text-4xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-600 mb-1">{label}</p>
        <p className="text-3xl font-bold" style={{ color }}>{value ?? '...'}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.getStats()
      .then(r => setStats(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-2xl p-6 text-white fade-in"
        style={{ background: 'linear-gradient(135deg, #003300 0%, #1B5E20 60%, #2E7D32 100%)' }}>
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">আস-সালামু আলাইকুম! 🌙</h2>
            <p className="text-green-200 text-sm">জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা</p>
            <p className="text-green-300 text-xs mt-1">রঘুনাথপুর, শিঙ্গাশোলপুর, কালিয়া, নড়াইল</p>
          </div>
          <div className="ml-auto text-5xl opacity-30">🕌</div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="মোট ছাত্র" value={stats?.total} icon="👨‍🎓" color="#1B5E20" bg="bg-white"/>
        <StatCard label="কিরাত বিভাগ" value={stats?.kirat} icon="📖" color="#0d7230" bg="bg-white"/>
        <StatCard label="হিফজ বিভাগ" value={stats?.hifz} icon="🕌" color="#C9A84C" bg="bg-white"/>
        <StatCard label="কিতাব বিভাগ" value={stats?.kitab} icon="📚" color="#1565C0" bg="bg-white"/>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/admission"
          className="rounded-2xl p-4 text-white text-center font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
          <div className="text-3xl mb-2">✍️</div>
          <p className="text-sm">নতুন ভর্তি</p>
        </Link>
        <Link to="/students"
          className="rounded-2xl p-4 text-white text-center font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #A07820)' }}>
          <div className="text-3xl mb-2">👥</div>
          <p className="text-sm">ছাত্র তালিকা</p>
        </Link>
      </div>

      {/* Recent admissions */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden fade-in">
        <div className="px-5 py-4 border-b border-green-100 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
          <h3 className="text-white font-bold">সাম্প্রতিক ভর্তি ছাত্র তালিকা</h3>
          <Link to="/students" className="text-yellow-300 text-sm hover:underline">সব দেখুন →</Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full"/>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-green-50 text-green-800">
                  <th className="px-4 py-3 text-right font-semibold">ছাত্রের নাম</th>
                  <th className="px-4 py-3 text-right font-semibold">বিভাগ</th>
                  <th className="px-4 py-3 text-right font-semibold hidden sm:table-cell">শ্রেণী</th>
                  <th className="px-4 py-3 text-right font-semibold hidden md:table-cell">ভর্তির তারিখ</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recent?.length === 0 && (
                  <tr><td colSpan={4} className="py-8 text-center text-gray-400">কোনো ছাত্র নেই</td></tr>
                )}
                {stats?.recent?.map((s, i) => (
                  <tr key={s._id} className={`border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-green-50/30'} hover:bg-green-50 transition-colors`}>
                    <td className="px-4 py-3 font-medium text-gray-800">{s.studentName}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${DEPT_COLORS[s.department]}`}>
                        {s.department?.replace(' বিভাগ', '')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{s.className}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{formatDate(s.admissionDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
