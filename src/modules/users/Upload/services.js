// import fs from 'fs';
// import Document from './model.js';

// export const saveSingleDocument = async (file) => {
//   const document = new Document({
//     filename: file.filename,
//     originalname: file.originalname,
//     path: file.path,
//     size: file.size
//   });

//   return await document.save();
// };

// export const saveMultipleDocuments = async (files) => {
//   const documents = files.map(file => ({
//     filename: file.filename,
//     originalname: file.originalname,
//     path: file.path,
//     size: file.size
//   }));

//   return await Document.insertMany(documents);
// };

// export const getAllDocuments = async () => {
//   return await Document.find();
// };

// export const findDocumentById = async (id) => {
//   return await Document.findById(id);
// };

// export const disableSingleDocument = async (id) => {
//   const document = await Document.findById(id);
//   if (document) {
//     fs.unlinkSync(document.path);
//     document.isDisable = true;
//     await document.save();
//     return document;
//   }
//   return null;
// };

// export const disableMultipleDocuments = async (ids) => {
//   const documents = await Document.find({ _id: { $in: ids } });
//   documents.forEach(document => {
//     fs.unlinkSync(document.path);
//     document.isDisable = true;
//     document.save();
//   });
//   return documents;
// };