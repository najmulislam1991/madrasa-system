const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const controller = require('../controllers/studentController');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/stats', controller.getStats);
router.get('/', controller.getStudents);
router.get('/:id', controller.getStudent);
router.post('/', upload.single('photo'), controller.createStudent);
router.put('/:id', upload.single('photo'), controller.updateStudent);
router.delete('/:id', controller.deleteStudent);

module.exports = router;
