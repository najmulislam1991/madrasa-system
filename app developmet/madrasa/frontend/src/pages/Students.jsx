import React, { useEffect, useState, useCallback } from 'react';
import { studentAPI } from '../services/api';
import { DEPARTMENTS, CLASSES, DEPT_COLORS, formatDate } from '../services/constants';

function ViewModal({ student, onClose }) {
  if (!student) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden fade-in" onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 flex items-center justify-between" style={{ background: 'linear-gradient(135deg, #003300, #1B5E20)' }}>
          <h3 className="text-white font-bold text-lg">ছাত্রের তথ্য</h3>
          <button onClick={onClose} className="text-white text-2xl hover:text-yellow-300">✕</button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full border-4 border-green-300 overflow-hidden bg-green-50 flex items-center justify-center">
              {student.photo
                ? <img src={student.photo} alt={student.studentName} className="w-full h-full object-cover"/>
                : <span className="text-4xl">👤</span>}
            </div>
            <div>
              <h4 className="text-xl font-bold text-green-900">{student.studentName}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${DEPT_COLORS[student.department]}`}>
                {student.department}
              </span>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            {[
              ['পিতার নাম', student.fatherName],
              ['মাতার নাম', student.motherName],
              ['জন্ম তারিখ', formatDate(student.dateOfBirth)],
              ['মোবাইল', student.mobile],
              ['শ্রেণী', student.className],
              ['ঠিকানা', student.address],
              ['ভর্তির তারিখ', formatDate(student.admissionDate)],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-3 border-b border-gray-100 pb-2">
                <span className="text-gray-500 w-32 shrink-0">{k}:</span>
                <span className="font-medium text-gray-800">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EditModal({ student, onClose, onSave }) {
  const [form, setForm] = useState({ ...student });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => {
      const updated = { ...f, [name]: value };
      if (name === 'department') updated.className = '';
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined && k !== '_id' && k !== '__v') fd.append(k, v); });
      await studentAPI.update(student._id, fd);
      onSave();
    } catch (err) {
      alert('আপডেট ব্যর্থ হয়েছে');
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full border-2 border-green-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-500 bg-white";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto fade-in" onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 flex items-center justify-between sticky top-0" style={{ background: 'linear-gradient(135deg, #003300, #1B5E20)' }}>
          <h3 className="text-white font-bold">তথ্য সম্পাদনা</h3>
          <button onClick={onClose} className="text-white text-2xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {[
            { name: 'studentName', label: 'ছাত্রের নাম' },
            { name: 'fatherName', label: 'পিতার নাম' },
            { name: 'motherName', label: 'মাতার নাম' },
            { name: 'mobile', label: 'মোবাইল' },
          ].map(f => (
            <div key={f.name}>
              <label className="block text-sm font-semibold text-green-800 mb-1">{f.label}</label>
              <input name={f.name} value={form[f.name] || ''} onChange={handleChange} className={inputClass}/>
            </div>
          ))}
          <div>
            <label className="block text-sm font-semibold text-green-800 mb-1">ঠিকানা</label>
            <textarea name="address" value={form.address || ''} onChange={handleChange} rows={2} className={`${inputClass} resize-none`}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-green-800 mb-1">বিভাগ</label>
              <select name="department" value={form.department || ''} onChange={handleChange} className={inputClass}>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-green-800 mb-1">শ্রেণী</label>
              <select name="className" value={form.className || ''} onChange={handleChange} className={inputClass}>
                {(CLASSES[form.department] || []).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={saving}
            className="w-full py-3 rounded-xl text-white font-bold text-sm disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
            {saving ? 'সংরক্ষণ হচ্ছে...' : '✅ সংরক্ষণ করুন'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [viewStudent, setViewStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filterDept) params.department = filterDept;
      if (filterClass) params.className = filterClass;
      if (search) params.search = search;
      const res = await studentAPI.getAll(params);
      setStudents(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filterDept, filterClass, search]);

  useEffect(() => {
    const timer = setTimeout(fetchStudents, 300);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const handleDelete = async () => {
    try {
      await studentAPI.delete(deleteId);
      setDeleteId(null);
      fetchStudents();
    } catch { alert('মুছতে ব্যর্থ হয়েছে'); }
  };

  const availableClasses = filterDept ? CLASSES[filterDept] : Object.values(CLASSES).flat();

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-md p-4 space-y-3">
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="ছাত্র খুঁজুন..."
          className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500"
        />
        <div className="grid grid-cols-2 gap-3">
          <select value={filterDept} onChange={e => { setFilterDept(e.target.value); setFilterClass(''); }}
            className="border-2 border-green-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-500 bg-white">
            <option value="">সকল বিভাগ</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={filterClass} onChange={e => setFilterClass(e.target.value)}
            className="border-2 border-green-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-500 bg-white">
            <option value="">সকল শ্রেণী</option>
            {availableClasses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-green-800 text-sm font-medium px-1">মোট {students.length} জন ছাত্র</p>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden fade-in">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full"/>
          </div>
        ) : students.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <div className="text-5xl mb-3">📭</div>
            <p>কোনো ছাত্র পাওয়া যায়নি</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
                  {['নাম', 'বিভাগ', 'শ্রেণী', 'মোবাইল', 'ভর্তির তারিখ', 'কার্যক্রম'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-white font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s._id} className={`border-t border-gray-100 hover:bg-green-50 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-sm overflow-hidden shrink-0">
                          {s.photo ? <img src={s.photo} alt="" className="w-full h-full object-cover"/> : '👤'}
                        </div>
                        <span className="font-medium text-gray-800 whitespace-nowrap">{s.studentName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${DEPT_COLORS[s.department]}`}>
                        {s.department?.replace(' বিভাগ', '')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{s.className}</td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{s.mobile}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{formatDate(s.admissionDate)}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => setViewStudent(s)}
                          className="px-2 py-1.5 text-xs rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium">
                          দেখুন
                        </button>
                        <button onClick={() => setEditStudent(s)}
                          className="px-2 py-1.5 text-xs rounded-lg bg-yellow-100 text-yellow-700 hover:bg-yellow-200 font-medium">
                          সম্পাদনা
                        </button>
                        <button onClick={() => setDeleteId(s._id)}
                          className="px-2 py-1.5 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200 font-medium">
                          মুছুন
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {viewStudent && <ViewModal student={viewStudent} onClose={() => setViewStudent(null)}/>}
      {editStudent && <EditModal student={editStudent} onClose={() => setEditStudent(null)} onSave={() => { setEditStudent(null); fetchStudents(); }}/>}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center fade-in">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">নিশ্চিত করুন</h3>
            <p className="text-gray-600 text-sm mb-6">আপনি কি সত্যিই এই ছাত্রকে মুছে দিতে চান?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50">
                বাতিল
              </button>
              <button onClick={handleDelete}
                className="flex-1 py-2.5 bg-red-600 rounded-xl text-white font-medium hover:bg-red-700">
                মুছে দিন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
