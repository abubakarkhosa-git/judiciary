import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import documentController from './controller.js';

const app = express(); 

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });
const router = express.Router();

router
  .post('/upload/single', upload.single('file'), documentController.uploadSingle)
  .post('/upload/multiple', upload.array('files', 10), documentController.uploadMultiple)
  .get('/documents', documentController.getDocuments)
  .delete('/delete/:id', documentController.deleteSingle)
  .delete('/delete', documentController.deleteMultiple);

const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use('/uploads', express.static(uploadDir));




export default router;

