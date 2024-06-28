import { MESSEGES } from '../../../constants/index.js';
import { apiError } from '../../../utils/apiErrorHandler.js';
import {
  disableMultipleDocuments,
  disableSingleDocument,
  getAllDocuments,
  saveMultipleDocuments,
  saveSingleDocument
} from './services.js';

 const uploadSingle = async (req, res, next) => {
  if (!req.file) {
    return next(
      apiError.notFound(MESSEGES.NO_FILEUPLOAD, "uploadSingle")
    );
  }

  try {
    const savedDocument = await saveSingleDocument(req.file,req.userId);

    return res.status(200).send({
      isSuccess: true,
      data: savedDocument,
    });
   
  
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "uploadSingle"));
  }
};

 const uploadMultiple = async (req, res, next) => {
  if (!req.files) {
    return next(
      apiError.notFound(MESSEGES.NO_FILEUPLOAD, "-uploadMultiple")
    );
    // return res.status(400).send('No files uploaded.');
  }

  try {
    const savedDocuments = await saveMultipleDocuments(req.files,req.userId);
   
    res.status(200).json({
      isSuccess: true,
      data: savedDocuments,
    });
  }  catch (error) {
    console.error(error);
    return next(apiError.internal(error, "uploadMultiple"));
  }
};

 const getDocuments = async (req, res, next) => {
  try {
    const userId = req.userId; 
    const documents = await getAllDocuments(userId);
    if (documents.length === 0) {

       return next(
        apiError.notFound(MESSEGES.DOCUMENT_NOT_FOUND, "getDocuments")
      );

    }
  
  res.status(200).json({
      isSuccess: true,
      data: documents,
    });
  }  catch (error) {
    console.error(error);
    return next(apiError.internal(error, "getDocumentsGallery"));
  }
};

 const deleteSingle = async (req, res, next) => {
  try {
    const document = await disableSingleDocument(req.params.id);
    if (!document) {
      return next(
        apiError.notFound(MESSEGES.DOCUMENT_NOT_FOUND, "getDocuments")
      );
    } 
    if(document.isDisable){
      return next(
        apiError.notFound("Already Disable", "getDocuments")
      );
    }
    return res.status(200).send({
      isSuccess: true,
      message: MESSEGES.DOCUMENT_DELETED,
    });
  }  catch (error) {
    console.error(error);
    return next(apiError.internal(error, "deleteSingle"));
  }
};


 const deleteMultiple = async (req, res, next) => {
  const { ids } = req.body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).send('Invalid input.');
  }

  try {
    await disableMultipleDocuments(ids);
   
    return res.status(200).send({
      isSuccess: true,
      message: MESSEGES.DOCUMENT_DELETED,
    });
  }  catch (error) {
    console.error(error);
    return next(apiError.internal(error, "deleteMultiple"));
  }
};

export default{
  uploadSingle,
  deleteSingle,
  deleteMultiple,
  getDocuments,
  uploadMultiple,
}




// import fs from 'fs';
// import Document from './model.js';

//  const uploadSingle = async (req, res,next) => {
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

//  const uploadMultiple = async (req, res,next) => {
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

//  const getDocuments = async (req, res,next) => {
//   try {
//     const documents = await Document.find();
//     res.status(200).send(documents);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteSingle = async (req, res,next) => {
//   try {
//     const document = await Document.findById(req.params.id);
//     if (!document) {
//       return res.status(404).send('Document not found.');
//     }

//     fs.unlinkSync(document.path);
  
//     document.isDisable=true;
//     if(document.isDisable){
//     res.status(200).send('Document deleted successfully.');
//     }
 
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteMultiple = async (req, res,next) => {
//   const { ids } = req.body;

//   if (!Array.isArray(ids) || ids.length === 0) {
//     return res.status(400).send('Invalid input.');
//   }

//   try {
//     const documents = await Document.find({ _id: { $in: ids } });
//     const filePaths = documents.map(doc => doc.path);

//     filePaths.forEach(filePath => fs.unlinkSync(filePath));
//     // await Document.deleteMany({ _id: { $in: ids } });
//     document.isDisable=true;

//     if(document.isDisable){
//       res.status(200).send('Document deleted successfully.');
//       }
//     // res.status(200).send('Documents deleted successfully.');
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

// import fs from 'fs';
// import Document from './model.js';

//  const uploadSingle = async (req, res,next) => {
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

//  const uploadMultiple = async (req, res,next) => {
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

//  const getDocuments = async (req, res,next) => {
//   try {
//     const documents = await Document.find();
//     res.status(200).send(documents);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteSingle = async (req, res,next) => {
//   try {
//     const document = await Document.findById(req.params.id);
//     if (!document) {
//       return res.status(404).send('Document not found.');
//     }

//     fs.unlinkSync(document.path);
  
//     document.isDisable=true;
//     if(document.isDisable){
//     res.status(200).send('Document deleted successfully.');
//     }
 
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

//  const deleteMultiple = async (req, res,next) => {
//   const { ids } = req.body;

//   if (!Array.isArray(ids) || ids.length === 0) {
//     return res.status(400).send('Invalid input.');
//   }

//   try {
//     const documents = await Document.find({ _id: { $in: ids } });
//     const filePaths = documents.map(doc => doc.path);

//     filePaths.forEach(filePath => fs.unlinkSync(filePath));
//     // await Document.deleteMany({ _id: { $in: ids } });
//     document.isDisable=true;

//     if(document.isDisable){
//       res.status(200).send('Document deleted successfully.');
//       }
//     // res.status(200).send('Documents deleted successfully.');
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

