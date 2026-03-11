const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  madrasaName: { type: String, default: 'জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা' },
  mobile: { type: String, default: '০১৭৫২৩৬৮৭৪১' },
  address: { type: String, default: 'রঘুনাথপুর, শিঙ্গাশোলপুর, কালিয়া, নড়াইল' },
  logo: { type: String, default: null }
});

module.exports = mongoose.model('Settings', settingsSchema);
