import React, { useEffect, useState } from 'react';
import { settingsAPI } from '../services/api';

export default function Settings() {
  const [form, setForm] = useState({ madrasaName: '', mobile: '', address: '' });
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    settingsAPI.get().then(r => {
      const d = r.data.data;
      setForm({ madrasaName: d.madrasaName || '', mobile: d.mobile || '', address: d.address || '' });
      if (d.logo) setLogoPreview(d.logo);
    });
  }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLogo(file);
    const reader = new FileReader();
    reader.onloadend = () => setLogoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (logo) fd.append('logo', logo);
      await settingsAPI.update(fd);
      setMsg('সেটিংস সফলভাবে সংরক্ষিত হয়েছে!');
      setTimeout(() => setMsg(''), 3000);
    } catch {
      setMsg('সংরক্ষণ ব্যর্থ হয়েছে');
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full border-2 border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 bg-white";

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden fade-in">
        <div className="px-6 py-5" style={{ background: 'linear-gradient(135deg, #003300, #1B5E20)' }}>
          <h2 className="text-white text-xl font-bold">⚙️ সেটিংস</h2>
          <p className="text-green-300 text-sm mt-1">প্রতিষ্ঠানের তথ্য আপডেট করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-28 h-28 rounded-full border-4 border-green-300 overflow-hidden bg-green-50 flex items-center justify-center">
              {logoPreview
                ? <img src={logoPreview} alt="লোগো" className="w-full h-full object-cover"/>
                : <span className="text-5xl">🕌</span>}
            </div>
            <label className="cursor-pointer bg-green-50 border-2 border-green-300 border-dashed rounded-xl px-4 py-2 text-green-700 text-sm hover:bg-green-100">
              🖼️ লোগো পরিবর্তন করুন
              <input type="file" accept="image/*" className="hidden" onChange={handleLogo}/>
            </label>
          </div>

          <div>
            <label className="block text-sm font-semibold text-green-800 mb-1">মাদরাসার নাম</label>
            <input name="madrasaName" value={form.madrasaName} onChange={handleChange} className={inputClass}/>
          </div>

          <div>
            <label className="block text-sm font-semibold text-green-800 mb-1">মোবাইল নম্বর</label>
            <input name="mobile" value={form.mobile} onChange={handleChange} className={inputClass}/>
          </div>

          <div>
            <label className="block text-sm font-semibold text-green-800 mb-1">ঠিকানা</label>
            <textarea name="address" value={form.address} onChange={handleChange} rows={3}
              className={`${inputClass} resize-none`}/>
          </div>

          {msg && (
            <div className={`rounded-xl p-3 text-sm font-medium ${msg.includes('ব্যর্থ') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {msg.includes('ব্যর্থ') ? '❌' : '✅'} {msg}
            </div>
          )}

          <button type="submit" disabled={saving}
            className="w-full py-4 rounded-xl text-white font-bold disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
            {saving ? 'সংরক্ষণ হচ্ছে...' : '✅ সেটিংস সংরক্ষণ করুন'}
          </button>
        </form>
      </div>
    </div>
  );
}
