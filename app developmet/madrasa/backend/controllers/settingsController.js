const Settings = require('../models/Settings');

exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    if (req.file) {
      settings.logo = `/uploads/${req.file.filename}`;
    }
    await settings.save();
    res.json({ success: true, data: settings, message: 'সেটিংস সংরক্ষণ হয়েছে' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
