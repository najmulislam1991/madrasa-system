import React, { useState } from 'react';
import { exportAPI } from '../services/api';
import { DEPARTMENTS, CLASSES } from '../services/constants';

export default function Reports() {
  const [filterDept, setFilterDept] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [downloading, setDownloading] = useState('');

  const download = (format) => {
    const params = {};
    if (filterDept) params.department = filterDept;
    if (filterClass) params.className = filterClass;
    setDownloading(format);
    const url = format === 'excel' ? exportAPI.excel(params) : exportAPI.word(params);
    const a = document.createElement('a');
    a.href = url;
    a.download = format === 'excel' ? 'ছাত্র-তালিকা.xlsx' : 'ছাত্র-তালিকা.docx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => setDownloading(''), 2000);
  };

  const availableClasses = filterDept ? CLASSES[filterDept] : Object.values(CLASSES).flat();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden fade-in">
        <div className="px-6 py-5" style={{ background: 'linear-gradient(135deg, #003300, #1B5E20)' }}>
          <h2 className="text-white text-xl font-bold">📥 রিপোর্ট ডাউনলোড</h2>
          <p className="text-green-300 text-sm mt-1">ফিল্টার করুন এবং রিপোর্ট ডাউনলোড করুন</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Filters */}
          <div className="bg-green-50 rounded-2xl p-4 space-y-4">
            <h3 className="font-bold text-green-800">ফিল্টার</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-green-700 mb-1">বিভাগ</label>
                <select value={filterDept} onChange={e => { setFilterDept(e.target.value); setFilterClass(''); }}
                  className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 bg-white">
                  <option value="">সকল বিভাগ</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-green-700 mb-1">শ্রেণী</label>
                <select value={filterClass} onChange={e => setFilterClass(e.target.value)}
                  className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 bg-white">
                  <option value="">সকল শ্রেণী</option>
                  {availableClasses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
            <p className="font-medium mb-1">📋 রিপোর্টে থাকবে:</p>
            <p>ছাত্রের নাম • পিতার নাম • বিভাগ • শ্রেণী • মোবাইল • ভর্তির তারিখ</p>
          </div>

          {/* Download buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => download('excel')}
              disabled={downloading === 'excel'}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-green-200 hover:border-green-500 hover:bg-green-50 transition-all active:scale-95 disabled:opacity-60"
            >
              <span className="text-5xl">📊</span>
              <div className="text-center">
                <p className="font-bold text-green-800">Excel ফাইল</p>
                <p className="text-xs text-gray-500">.xlsx ফরম্যাট</p>
              </div>
              {downloading === 'excel' && (
                <span className="text-xs text-green-600 font-medium">ডাউনলোড হচ্ছে...</span>
              )}
            </button>

            <button
              onClick={() => download('word')}
              disabled={downloading === 'word'}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-blue-200 hover:border-blue-500 hover:bg-blue-50 transition-all active:scale-95 disabled:opacity-60"
            >
              <span className="text-5xl">📝</span>
              <div className="text-center">
                <p className="font-bold text-blue-800">Word ফাইল</p>
                <p className="text-xs text-gray-500">.docx ফরম্যাট</p>
              </div>
              {downloading === 'word' && (
                <span className="text-xs text-blue-600 font-medium">ডাউনলোড হচ্ছে...</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
