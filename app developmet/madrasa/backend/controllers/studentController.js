const Student = require('../models/Student');

// Create student
exports.createStudent = async (req, res) => {
  try {
    const studentData = { ...req.body };
    if (req.file) {
      studentData.photo = `/uploads/${req.file.filename}`;
    }
    const student = new Student(studentData);
    await student.save();
    res.status(201).json({ success: true, data: student, message: 'ছাত্র সফলভাবে ভর্তি হয়েছে' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all students
exports.getStudents = async (req, res) => {
  try {
    const { department, className, search, page = 1, limit = 50 } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (className) filter.className = className;
    if (search) {
      filter.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { fatherName: { $regex: search, $options: 'i' } },
        { mobile: { $regex: search, $options: 'i' } }
      ];
    }
    const students = await Student.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    const total = await Student.countDocuments(filter);
    res.json({ success: true, data: students, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single student
exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'ছাত্র পাওয়া যায়নি' });
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.photo = `/uploads/${req.file.filename}`;
    }
    const student = await Student.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ success: false, message: 'ছাত্র পাওয়া যায়নি' });
    res.json({ success: true, data: student, message: 'তথ্য সফলভাবে আপডেট হয়েছে' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'ছাত্র পাওয়া যায়নি' });
    res.json({ success: true, message: 'ছাত্র সফলভাবে মুছে ফেলা হয়েছে' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get stats
exports.getStats = async (req, res) => {
  try {
    const total = await Student.countDocuments();
    const kirat = await Student.countDocuments({ department: 'কিরাত বিভাগ' });
    const hifz = await Student.countDocuments({ department: 'হিফজ বিভাগ' });
    const kitab = await Student.countDocuments({ department: 'কিতাব বিভাগ' });
    const recent = await Student.find().sort({ createdAt: -1 }).limit(10);
    res.json({ success: true, data: { total, kirat, hifz, kitab, recent } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
