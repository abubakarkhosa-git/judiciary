import fs from 'fs';
import Document from './model.js';

export const saveSingleDocument = async (file,userId) => {
  const document = new Document({
    userId: userId,
    filename: file.filename,
    originalname: file.originalname,
    path: file.path,
    size: file.size
  });

  return await document.save();
};

export const saveMultipleDocuments = async (files,userId) => {
  const documents = files.map(file => ({
    userId: userId,
    filename: file.filename,
    originalname: file.originalname,
    path: file.path,
    size: file.size
  }));

  return await Document.insertMany(documents);
};

export const getAllDocuments = async (userId) => {
  return await Document.find({ userId:userId,isDisable: false });
};


export const findDocumentById = async (id) => {
  return await Document.findById(id);
};

export const disableSingleDocument = async (id) => {
  const document = await Document.findById(id);
  if (document) {
    document.isDisable = true; // Mark document as disabled
    await document.save();
    return document;
  }
  return null;
};


export const disableMultipleDocuments = async (ids) => {
  const documents = await Document.find({ _id: { $in: ids } });
  if(documents.isDisable){
    return next(
      apiError.notFound("Already Disable", "getDocuments")
    );
  }
  for (const document of documents) {
    document.isDisable = true; // Mark document as disabled
    await document.save(); // Save each document
  }
  return documents;
};
