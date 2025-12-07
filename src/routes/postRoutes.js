const express = require('express');
const router = express.Router();
const controller = require('../controllers/postController');
const upload = require('../config/multer');

router.post('/', upload.single('image'), controller.create);
router.get('/', controller.list);
router.get('/:id', controller.get);
router.put('/:id', upload.single('image'), controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
