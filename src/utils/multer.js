// import fs from 'fs';
// import multer from 'multer';
// import path from 'path';

// app.use('/uploads', express.static(uploadDir));

// export  const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//       cb(null, 'public/uploads/');
//     },
//     filename: function (req, file, cb) {
//       cb(null, Date.now() + '-' + file.originalname);
//     }
//   });
  
//  export const upload = multer({ storage: storage });

  
//  const uploadDir = path.join(__dirname, 'public/uploads');

//  if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }


