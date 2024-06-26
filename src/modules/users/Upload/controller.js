import fs from 'fs';
import Document from './model.js';

 const uploadSingle = async (req, res,next) => {
  if (!req.file) {

    return res.status(400).send('No file uploaded.');
  }

  const document = new Document({
    filename: req.file.filename,
    originalname: req.file.originalname,
    path: req.file.path,
    size: req.file.size
  });

  try {
    const savedDocument = await document.save();
    res.status(200).send(savedDocument);
  } catch (err) {
    res.status(500).send(err);
  }
};

 const uploadMultiple = async (req, res,next) => {
  if (!req.files) {
    return res.status(400).send('No files uploaded.');
  }

  try {
    const documents = req.files.map(file => ({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      size: file.size
    }));

    const savedDocuments = await Document.insertMany(documents);
    res.status(200).send(savedDocuments);
  } catch (err) {
    res.status(500).send(err);
  }
};

 const getDocuments = async (req, res,next) => {
  try {
    const documents = await Document.find();
    res.status(200).send(documents);
  } catch (err) {
    res.status(500).send(err);
  }
};

 const deleteSingle = async (req, res,next) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).send('Document not found.');
    }

    fs.unlinkSync(document.path);
    // await Document.findByIdAndDelete(req.params.id);
    document.isDisable=true;
    if(document.isDisable){
    res.status(200).send('Document deleted successfully.');
    }
    // res.status(200).send('Document deleted successfully.');
  } catch (err) {
    res.status(500).send(err);
  }
};

 const deleteMultiple = async (req, res,next) => {
  const { ids } = req.body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).send('Invalid input.');
  }

  try {
    const documents = await Document.find({ _id: { $in: ids } });
    const filePaths = documents.map(doc => doc.path);

    filePaths.forEach(filePath => fs.unlinkSync(filePath));

    // await Document.deleteMany({ _id: { $in: ids } });
    document.isDisable=true;

    if(document.isDisable){
      res.status(200).send('Document deleted successfully.');
      }
    // res.status(200).send('Documents deleted successfully.');
  } catch (err) {
    res.status(500).send(err);
  }
};
 
export default{
  uploadSingle,
  deleteSingle,
  deleteMultiple,
  getDocuments,
  uploadMultiple,
}





// import {
//   disableMultipleDocuments,
//   disableSingleDocument,
//   getAllDocuments,
//   saveMultipleDocuments,
//   saveSingleDocument
// } from './services.js';

//  const uploadSingle = async (req, res, next) => {
//   if (!req.file) {
//     return res.status(400).send('No file uploaded.');
//   }

//   try {
//     const savedDocument = await saveSingleDocument(req.file);
//     res.status(200).send(savedDocument);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const uploadMultiple = async (req, res, next) => {
//   if (!req.files) {
//     return res.status(400).send('No files uploaded.');
//   }

//   try {
//     const savedDocuments = await saveMultipleDocuments(req.files);
//     res.status(200).send(savedDocuments);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const getDocuments = async (req, res, next) => {
//   try {
//     const documents = await getAllDocuments();
//     res.status(200).send(documents);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteSingle = async (req, res, next) => {
//   try {
//     const document = await disableSingleDocument(req.params.id);
//     if (!document) {
//       return res.status(404).send('Document not found.');
//     }
//     res.status(200).send('Document deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteMultiple = async (req, res, next) => {
//   const { ids } = req.body;

//   if (!Array.isArray(ids) || ids.length === 0) {
//     return res.status(400).send('Invalid input.');
//   }

//   try {
//     const documents = await disableMultipleDocuments(ids);
//     res.status(200).send('Documents deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };
// export default{
//   uploadSingle,
//   deleteSingle,
//   deleteMultiple,
//   getDocuments,
//   uploadMultiple,
// }