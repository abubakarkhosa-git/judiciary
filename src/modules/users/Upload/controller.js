// import { apiError } from '../../../utils/apiErrorHandler.js';
// import { disableMultiple, disableSingle, getDocumentById, uploadMultiple, uploadSingle } from './services.js';

// export const uploadSingleController = async (req, res, next) => {
//   try {
//     if (!req.file) {
//       return next(apiError.notFound('No file uploaded', 'uploadSingle'));
//     }
    
//     const userId = req.body.userId;
//     const document = await uploadSingle(req.file, userId);
    
//     res.status(200).json({
//       isSuccess: true,
//       message: 'File uploaded successfully to AWS S3',
//       document: document,
//     });
//   } catch (error) {
//     console.error(error);
//     return next(apiError.internal(error, 'uploadSingle'));
//   }
// };

// export const uploadMultipleController = async (req, res, next) => {
//   try {
//     if (!req.files || req.files.length === 0) {
//       return next(apiError.notFound('No files uploaded', 'uploadMultiple'));
//     }

//     const userId = req.body.userId; // Assuming userId is sent in the request body
//     const documents = await uploadMultiple(req.files, userId);

//     res.status(200).json({
//       isSuccess: true,
//       message: 'Files uploaded successfully to AWS S3',
//       documents: documents,
//     });
//   } catch (error) {
//     console.error(error);
//     return next(apiError.internal(error, 'uploadMultiple'));
//   }
// };

// export const disableSingleController = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const document = await disableSingle(id);
    
//     if (!document) {
//       return next(apiError.notFound('Document not found', 'disableSingle'));
//     }
    
//     res.status(200).json({
//       isSuccess: true,
//       message: 'Document disabled successfully',
//       document: document,
//     });
//   } catch (error) {
//     console.error(error);
//     return next(apiError.internal(error, 'disableSingle'));
//   }
// };

// export const disableMultipleController = async (req, res, next) => {
//   try {
//     const { ids } = req.params;
//     const documentIds = ids.split(',');
//     const documents = await disableMultiple(documentIds);

//     if (!documents) {
//       return next(apiError.notFound('Documents not found', 'disableMultiple'));
//     }

//     res.status(200).json({
//       isSuccess: true,
//       message: 'Documents disabled successfully',
//       documents: documents,
//     });
//   } catch (error) {
//     console.error(error);
//     return next(apiError.internal(error, 'disableMultiple'));
//   }
// };

// export const getDocumentByIdController = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const document = await getDocumentById(id);
    
//     if (!document) {
//       return next(apiError.notFound('Document not found', 'getDocumentById'));
//     }
    
//     res.status(200).json({
//       isSuccess: true,
//       message: 'Document retrieved successfully',
//       document: document,
//     });
//   } catch (error) {
//     console.error(error);
//     return next(apiError.internal(error, 'getDocumentById'));
//   }
// };
// export default {
  
// }



























// // import { MESSEGES } from '../../../constants/index.js';
// // import { apiError } from '../../../utils/apiErrorHandler.js';
// // import {
// //   disableMultipleDocuments,
// //   disableSingleDocument,
// //   getDocumentsByUserId,
// //   saveMultipleDocuments,
// //   saveSingleDocument
// // } from './services.js';

// //  const uploadSingle = async (req, res, next) => {
// //   if (!req.file) {
// //     return next(
// //       apiError.notFound(MESSEGES.NO_FILEUPLOAD, "uploadSingle")
// //     );
// //   }

// //   try {
// //     const savedDocument = await saveSingleDocument(req.file,req.userId);

// //     return res.status(200).send({
// //       isSuccess: true,
// //       data: savedDocument,
// //     });
   
  
// //   } catch (error) {
// //     console.error(error);
// //     return next(apiError.internal(error, "uploadSingle"));
// //   }
// // };

// //  const uploadMultiple = async (req, res, next) => {
// //   if (!req.files) {
// //     return next(
// //       apiError.notFound(MESSEGES.NO_FILEUPLOAD, "-uploadMultiple")
// //     );
// //   }

// //   try {
// //     const savedDocuments = await saveMultipleDocuments(req.files,req.userId);
   
// //     res.status(200).json({
// //       isSuccess: true,
// //       data: savedDocuments,
// //     });
// //   }  catch (error) {
// //     console.error(error);
// //     return next(apiError.internal(error, "uploadMultiple"));
// //   }
// // };

// //  const getDocuments = async (req, res, next) => {
  
// //   try {
// //     const userId = req.userId; 
// //     const documents = await getDocumentsByUserId(userId);
// //     if (documents.length === 0) {

// //        return next(
// //         apiError.notFound(MESSEGES.DOCUMENT_NOT_FOUND, "getDocuments")
// //       );

// //     }
  
// //   res.status(200).json({
// //       isSuccess: true,
// //       data: documents,
// //     });
// //   }  catch (error) {
// //     console.error(error);
// //     return next(apiError.internal(error, "getDocumentsGallery"));
// //   }
// // };

// // const getUserIdFromToken = (authorizationHeader) => {
// //   if (!authorizationHeader) {
// //     throw new Error('Authorization header is missing');
// //   }
// // }
// // const deleteSingle = async (req, res, next) => {
// //   try {
// //     const documentId = req.params.id;

// //     // Find the document by ID
// //     const document = await disableSingleDocument(documentId);
// //     if (!document) {
// //       return res.status(404).json({ message: MESSEGES.DOCUMENT_NOT_FOUND });
// //     }

// //     // Extract the user ID from the authorization token
// //     const userId =
// //     await
// //     getUserIdFromToken(req.headers.authorization); 

// //     // Check if the user is authorized to delete the document
// //     if (userId !== document.authorId) { 
// //       return res.status(403).json({ message: "Unauthorized: You cannot delete this document." });
// //     }

// //     // Delete the document
// //     await document.deleteOne();
// //     return res.status(200).json({ isSuccess: true, message: MESSEGES.DOCUMENT_DELETED });
// //   } catch (error) {
// //     console.error(error);
// //     return next(new Error("Internal server error"));
// //   }
// // };
// // //   try {
// // //     const document = await disableSingleDocument(req.params.id);
// // //     if (!document) {
// // //       return next(
// // //         apiError.notFound( MESSEGES.DOCUMENT_NOT_FOUND, "getDocuments")
// // //       );
// // //     } 
    
// // //     // Example logic assuming userId and Token are variables you have access to
// // //     const userId = req.user.id; // Example: Get user ID from request
// // //     const userToken = req.headers.authorization; // Example: Get user token from request headers
    
   
    
// // //     // Example condition: Check if token matches authorized user
// // //     if (document.token === userToken) {
// // //       // Perform deletion logic here, e.g., await deleteDocument(document.id);
// // //       return res.send("Document successfully deleted");
// // //     }
    
// // //     // If none of the above conditions match, return success message
// // //     return res.status(200).send({
// // //       isSuccess: true,
// // //       message:  MESSEGES.DOCUMENT_DELETED,
// // //     });
// // //   } catch (error) {
// // //     console.error(error);
// // //     return next(apiError.internal(error, "deleteSingle"));
// // //   }
// // // };

// // // export const deleteSingle = async (req, res, next) => {
// // //   try {
// // //     const documentId = req.params.id;
// // //     const userId = req.userId; // Assuming req.userId is set by your authentication middleware

// // //     // Attempt to disable the document
// // //     const document = await disableSingleDocument(documentId);

// // //     // Handle case where document is not found
// // //     if (!document) {
// // //       return res.status(404).json({
// // //         isSuccess: false,
// // //         message: 'Document not found.',
// // //       });
// // //     }

// // //     // Check if user is authorized to delete the document
// // //     // if (document.userId.toString() !== userId) {
// // //     //   return res.status(403).json({
// // //     //     isSuccess: false,
// // //     //     message: 'You are not authorized to delete this document.',
// // //     //   });
// // //     // }

// // //     // Check if the document is already disabled
// // //     if (document.isDisable) {
// // //       return res.status(400).json({
// // //         isSuccess: false,
// // //         message: 'This document has already been deleted.',
// // //       });
// // //     }

// // //     // Mark document as disabled and save
// // //     document.isDisable = true;
// // //     await document.save();

// // //     return res.status(200).json({
// // //       isSuccess: true,
// // //       message: 'Document successfully deleted.',
// // //     });
// // //   } catch (error) {
// // //     console.error(error);
// // //     return res.status(500).json({
// // //       isSuccess: false,
// // //       message: 'Internal server error.',
// // //     });
// // //   }
// // // };

// //  const deleteMultiple = async (req, res, next) => {
// //   try {
// //   const { ids } = req.body;
// //   if (!Array.isArray(ids) || ids.length === 0) {
// //     return res.status(400).send('Invalid input.');
// //   }

 
// //     await disableMultipleDocuments(ids);
   
// //     return res.status(200).send({
// //       isSuccess: true,
// //       message: MESSEGES.DOCUMENT_DELETED,
// //     });
// //   }  catch (error) {
// //     console.error(error);
// //     return next(apiError.internal(error, "deleteMultiple"));
// //   }
// // };

// // export default{
// //   uploadSingle,
// //   deleteSingle,
// //   deleteMultiple,
// //   getDocuments,
// //   uploadMultiple,
// // }
