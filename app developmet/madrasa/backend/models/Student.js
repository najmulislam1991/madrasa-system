const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true },
  fatherName: { type: String, required: true, trim: true },
  motherName: { type: String, required: true, trim: true },
  dateOfBirth: { type: Date, required: true },
  mobile: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  department: {
    type: String,
    required: true,
    enum: ['কিরাত বিভাগ', 'হিফজ বিভাগ', 'কিতাব বিভাগ']
  },
  className: { type: String, required: true, trim: true },
  admissionDate: { type: Date, required: true, default: Date.now },
  photo: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
