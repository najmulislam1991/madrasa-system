import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentAPI } from '../services/api';
import { DEPARTMENTS, CLASSES } from '../services/constants';

const initialForm = {
  studentName: '', fatherName: '', motherName: '',
  dateOfBirth: '', mobile: '', address: '',
  department: '', className: '', admissionDate: new Date().toISOString().split('T')[0],
  photo: null,
};

function Field({ label, children, required }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-semibold text-green-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass = "w-full border-2 border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors bg-white";

export default function Admission() {
  const [form, setForm] = useState(initialForm);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => {
      const updated = { ...f, [name]: value };
      if (name === 'department') updated.className = '';
      return updated;
    });
    setErrors(er => ({ ...er, [name]: '' }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm(f => ({ ...f, photo: file }));
    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs = {};
    if (!form.studentName.trim()) errs.studentName = 'ছাত্রের নাম আবশ্যক';
    if (!form.fatherName.trim()) errs.fatherName = 'পিতার নাম আবশ্যক';
    if (!form.motherName.trim()) errs.motherName = 'মাতার নাম আবশ্যক';
    if (!form.dateOfBirth) errs.dateOfBirth = 'জন্ম তারিখ আবশ্যক';
    if (!form.mobile.trim()) errs.mobile = 'মোবাইল নম্বর আবশ্যক';
    if (!form.address.trim()) errs.address = 'ঠিকানা আবশ্যক';
    if (!form.department) errs.department = 'বিভাগ নির্বাচন করুন';
    if (!form.className) errs.className = 'শ্রেণী নির্বাচন করুন';
    if (!form.admissionDate) errs.admissionDate = 'ভর্তি তারিখ আবশ্যক';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v && k !== 'photo') fd.append(k, v); });
      if (form.photo) fd.append('photo', form.photo);
      await studentAPI.create(fd);
      setSuccessMsg('ছাত্র সফলভাবে ভর্তি হয়েছে! 🎉');
      setForm({ ...initialForm, admissionDate: new Date().toISOString().split('T')[0] });
      setPhotoPreview(null);
      setTimeout(() => { setSuccessMsg(''); navigate('/students'); }, 2000);
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'ভর্তি ব্যর্থ হয়েছে' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden fade-in">
        {/* Header */}
        <div className="px-6 py-5" style={{ background: 'linear-gradient(135deg, #003300, #1B5E20)' }}>
          <h2 className="text-white text-xl font-bold">নতুন ছাত্র ভর্তি</h2>
          <p className="text-green-300 text-sm mt-1">সকল তারকা চিহ্নিত তথ্য পূরণ আবশ্যক</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Photo upload */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-28 h-28 rounded-full border-4 border-green-300 overflow-hidden bg-green-50 flex items-center justify-center">
              {photoPreview
                ? <img src={photoPreview} alt="preview" className="w-full h-full object-cover"/>
                : <span className="text-5xl">👤</span>
              }
            </div>
            <label className="cursor-pointer bg-green-50 border-2 border-green-300 border-dashed rounded-xl px-4 py-2 text-green-700 text-sm hover:bg-green-100 transition-colors">
              📷 ছবি যোগ করুন (ঐচ্ছিক)
              <input type="file" accept="image/*" className="hidden" onChange={handlePhoto}/>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="ছাত্রের নাম" required>
              <input name="studentName" value={form.studentName} onChange={handleChange}
                className={`${inputClass} ${errors.studentName ? 'border-red-400' : ''}`} placeholder="পূর্ণ নাম লিখুন"/>
              {errors.studentName && <p className="text-red-500 text-xs">{errors.studentName}</p>}
            </Field>

            <Field label="পিতার নাম" required>
              <input name="fatherName" value={form.fatherName} onChange={handleChange}
                className={`${inputClass} ${errors.fatherName ? 'border-red-400' : ''}`} placeholder="পিতার নাম"/>
              {errors.fatherName && <p className="text-red-500 text-xs">{errors.fatherName}</p>}
            </Field>

            <Field label="মাতার নাম" required>
              <input name="motherName" value={form.motherName} onChange={handleChange}
                className={`${inputClass} ${errors.motherName ? 'border-red-400' : ''}`} placeholder="মাতার নাম"/>
              {errors.motherName && <p className="text-red-500 text-xs">{errors.motherName}</p>}
            </Field>

            <Field label="জন্ম তারিখ" required>
              <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
                className={`${inputClass} ${errors.dateOfBirth ? 'border-red-400' : ''}`}/>
              {errors.dateOfBirth && <p className="text-red-500 text-xs">{errors.dateOfBirth}</p>}
            </Field>

            <Field label="মোবাইল নম্বর" required>
              <input name="mobile" value={form.mobile} onChange={handleChange}
                className={`${inputClass} ${errors.mobile ? 'border-red-400' : ''}`} placeholder="০১XXXXXXXXX"/>
              {errors.mobile && <p className="text-red-500 text-xs">{errors.mobile}</p>}
            </Field>

            <Field label="ভর্তি তারিখ" required>
              <input type="date" name="admissionDate" value={form.admissionDate} onChange={handleChange}
                className={`${inputClass} ${errors.admissionDate ? 'border-red-400' : ''}`}/>
              {errors.admissionDate && <p className="text-red-500 text-xs">{errors.admissionDate}</p>}
            </Field>
          </div>

          <Field label="ঠিকানা" required>
            <textarea name="address" value={form.address} onChange={handleChange} rows={2}
              className={`${inputClass} resize-none ${errors.address ? 'border-red-400' : ''}`} placeholder="পূর্ণ ঠিকানা"/>
            {errors.address && <p className="text-red-500 text-xs">{errors.address}</p>}
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="বিভাগ" required>
              <select name="department" value={form.department} onChange={handleChange}
                className={`${inputClass} ${errors.department ? 'border-red-400' : ''}`}>
                <option value="">-- বিভাগ নির্বাচন করুন --</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.department && <p className="text-red-500 text-xs">{errors.department}</p>}
            </Field>

            <Field label="শ্রেণী" required>
              <select name="className" value={form.className} onChange={handleChange}
                className={`${inputClass} ${errors.className ? 'border-red-400' : ''}`}
                disabled={!form.department}>
                <option value="">-- শ্রেণী নির্বাচন করুন --</option>
                {(CLASSES[form.department] || []).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.className && <p className="text-red-500 text-xs">{errors.className}</p>}
            </Field>
          </div>

          {errors.submit && (
            <div className="bg-red-50 border border-red-300 rounded-xl p-4 text-red-700 text-sm">
              ❌ {errors.submit}
            </div>
          )}

          {successMsg && (
            <div className="bg-green-50 border border-green-300 rounded-xl p-4 text-green-700 text-sm font-medium">
              ✅ {successMsg}
            </div>
          )}

          <button type="submit" disabled={submitting}
            className="w-full py-4 rounded-xl text-white font-bold text-base transition-all active:scale-95 disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
            {submitting
              ? <span className="flex items-center justify-center gap-2"><span className="spin w-5 h-5 border-2 border-white border-t-transparent rounded-full inline-block"/>সংরক্ষণ হচ্ছে...</span>
              : '✅ ভর্তি সংরক্ষণ করুন'
            }
          </button>
        </form>
      </div>
    </div>
  );
}
