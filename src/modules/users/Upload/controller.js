import {
  uploadMultiple,
  uploadSingle
} from './service.js'

export const uploadSingle=async(req,res,next)=>{
  try {
    if(!req.file){
      res.status(400).send("No  file Upload")
    }
    const document=await uploadSingle(req.file)
    res.status(200).send(document)
    
  } catch (error) {
    next(error)
  }
}


export const uploadMultiple=async(req,res,next)=>{
  try {
    if(!req.files){
      res.status(400).send("No Files are uploaded")

    }
    const documents=await uploadMultiple(req.files)
    res.status(201).send(documents)
  } catch (error) {
    next(error)
  }
}





























// import fs from 'fs';
// import Document from '../model/documents.js';

// export const uploadSingle = async (req, res, next) => {
//   if (!req.file) {
//     return res.status(400).send('No file uploaded.');
//   }

//   const document = new Document({
//     filename: req.file.filename,
//     originalname: req.file.originalname,
//     path: req.file.path,
//     size: req.file.size
//   });

//   try {
//     const savedDocument = await document.save();
//     res.status(200).send(savedDocument);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// export const uploadMultiple = async (req, res, next) => {
//   if (!req.files) {
//     return res.status(400).send('No files uploaded.');
//   }

//   try {
//     const documents = req.files.map(file => ({
//       filename: file.filename,
//       originalname: file.originalname,
//       path: file.path,
//       size: file.size
//     }));

//     const savedDocuments = await Document.insertMany(documents);
//     res.status(200).send(savedDocuments);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// export const getDocuments = async (req, res, next) => {
//   try {
//     const documents = await Document.find();
//     res.status(200).send(documents);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// export const deleteSingle = async (req, res, next) => {
//   try {
//     const document = await Document.findById(req.params.id);
//     if (!document) {
//       return res.status(404).send('Document not found.');
//     }

//     fs.unlinkSync(document.path);
//     document.isDisable=true;
//     if(document.isDisable){
//       res.status(200).send("Document deleted Successfully")
//     }
//     // await Document.findByIdAndDelete(req.params.id);
//     // res.status(200).send('Document deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// export const deleteMultiple = async (req, res, next) => {
//   const { ids } = req.body;

//   if (!Array.isArray(ids) || ids.length === 0) {
//     return res.status(400).send('Invalid input.');
//   }

//   try {
//     const documents = await Document.find({ _id: { $in: ids } });
//     const filePaths = documents.map(doc => doc.path);

//     filePaths.forEach(filePath => fs.unlinkSync(filePath));
//     // await Document.deleteMany({ _id: { $in: ids } });
//     document.isDisable= true;
//     if(document.isDisable){
//       res.status(200).send('Document Deleted Successfully')
//     }

//     // res.status(200).send('Documents deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };








// // import {
// //   disableMultipleDocuments,
// //   disableSingleDocument,
// //   getAllDocuments,
// //   saveMultipleDocuments,
// //   saveSingleDocument
// // } from './service.js';

// // export const uploadSingle = async (req, res, next) => {
// //   if (!req.file) {
// //     return res.status(400).send('No file uploaded.');
// //   }

// //   try {
// //     const savedDocument = await saveSingleDocument(req.file);
// //     res.status(200).send(savedDocument);
// //   } catch (err) {
// //     res.status(500).send(err);
// //   }
// // };

// // export const uploadMultiple = async (req, res, next) => {
// //   if (!req.files) {
// //     return res.status(400).send('No files uploaded.');
// //   }

// //   try {
// //     const savedDocuments = await saveMultipleDocuments(req.files);
// //     res.status(200).send(savedDocuments);
// //   } catch (err) {
// //     res.status(500).send(err);
// //   }
// // };

// // export const getDocuments = async (req, res, next) => {
// //   try {
// //     const documents = await getAllDocuments();
// //     res.status(200).send(documents);
// //   } catch (err) {
// //     res.status(500).send(err);
// //   }
// // };

// // export const deleteSingle = async (req, res, next) => {
// //   try {
// //     const document = await disableSingleDocument(req.params.id);
// //     if (!document) {
// //       return res.status(404).send('Document not found.');
// //     }
// //     res.status(200).send('Document deleted successfully.');
// //   } catch (err) {
// //     res.status(500).send(err);
// //   }
// // };

// // export const deleteMultiple = async (req, res, next) => {
// //   const { ids } = req.body;

// //   if (!Array.isArray(ids) || ids.length === 0) {
// //     return res.status(400).send('Invalid input.');
// //   }

// //   try {
// //     const documents = await disableMultipleDocuments(ids);
// //     res.status(200).send('Documents deleted successfully.');
// //   } catch (err) {
// //     res.status(500).send(err);
// //   }
// // };
