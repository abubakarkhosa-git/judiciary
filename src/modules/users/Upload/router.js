import express from 'express';
import fs from 'fs';
import multer from 'multer';
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';
import controller from './controller.js';
import { isAuthorized } from '../../../middleware/index.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'public/uploads/'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });
const router = express.Router();
router.use(isAuthorized)
router
  .post('/single', upload.single('file'), controller.uploadSingle)
  .post('/multiple', upload.array('files', 10), controller.uploadMultiple)
  .get('/documents', controller.getDocuments)
  .delete('/delete/:id', controller.deleteSingle)
  .delete('/delete', controller.deleteMultiple);

const uploadDir = path.join(__dirname, 'public/uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
router.use('/uploads', express.static(uploadDir));

export default router;
