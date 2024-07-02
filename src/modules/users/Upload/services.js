// import Document from './model.js';

// export const uploadSingle = async (file, userId) => {
//   const document = new Document({
//     userId: userId,
//     fileUrl: file.location, // Assuming location is the S3 URL
//   });

//   return await document.save();
// };

// export const uploadMultiple = async (files, userId) => {
//   const documents = files.map(file => ({
//     userId: userId,
//     fileUrl: file.location,
//   }));

//   return await Document.insertMany(documents);
// };

// export const disableSingle = async (documentId) => {
//   return await Document.findByIdAndUpdate(documentId, { isDisabled: true }, { new: true });
// };

// export const disableMultiple = async (documentIds) => {
//   return await Document.updateMany({ _id: { $in: documentIds } }, { isDisabled: true });
// };

// export const getDocumentById = async (documentId) => {
//   return await Document.findById(documentId);
// };









// // import Document from './model.js';

// // export const saveSingleDocument = async (file,userId) => {
// //   const document = new Document({
// //     userId: userId,
// //     filename: file.filename,
// //     originalname: file.originalname,
// //     path: file.path,
// //     size: file.size
// //   });

// //   return await document.save();
// // };

// // export const saveMultipleDocuments = async (files,userId) => {
// //   const documents = files.map(file => ({
// //     userId: userId,
// //     filename: file.filename,
// //     originalname: file.originalname,
// //     path: file.path,
// //     size: file.size
// //   }));

// //   return await Document.insertMany(documents);
// // };


// // export const getDocumentsByUserId = async (userId) => {
// //   try {
// //     return await Document.find({ userId: userId });
// //   } catch (error) {
// //     throw new Error('Error fetching documents');
// //   }
// // };

// // export const findDocumentById = async (id) => {
// //   return await Document.findById(id);
// // };

// // // export const disableSingleDocument = async (id) => {
// // //   const document = await Document.findById(id);
// // //   if (document) {
// // //     document.isDisable = true; 
// // //     await document.save();
// // //     return document;
// // //   }
// // //   return null;
// // // };
// // export const disableSingleDocument = async (id) => {
// //   // Consider removing this function if deletion is permanent
// //   // Update the logic if you still need soft deletion
// //   const document = await Document.findById(id);
// //   if (document) {
// //     // Update document status or handle soft deletion logic here
// //     await document.save();
// //     return document;
// //   }
// //   return null;
// // };







// // export const disableMultipleDocuments = async (ids) => {
// //   const documents = await Document.find({ _id: { $in: ids } });
// //   if(documents.isDisable){
// //     return next(
// //       apiError.notFound("Already Disable", "getDocuments")
// //     );
// //   }
// //   for (const document of documents) {
// //     document.isDisable = true; // Mark document as disabled
// //     await document.save(); // Save each document
// //   }
// //   return documents;
// // };