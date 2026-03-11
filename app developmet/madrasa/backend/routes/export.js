const express = require('express');
const router = express.Router();
const controller = require('../controllers/exportController');

router.get('/excel', controller.exportExcel);
router.get('/word', controller.exportWord);

module.exports = router;
