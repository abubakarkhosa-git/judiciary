import fs from 'fs';
import Document from '../model/documents.js';

export const uploadSingle = async (req, res) => {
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

export const uploadMultiple = async (req, res) => {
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

export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find();
    res.status(200).send(documents);
  } catch (err) {
    res.status(500).send(err);
  }
};

export const deleteSingle = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).send('Document not found.');
    }

    fs.unlinkSync(document.path);
    await Document.findByIdAndDelete(req.params.id);
    res.status(200).send('Document deleted successfully.');
  } catch (err) {
    res.status(500).send(err);
  }
};

export const deleteMultiple = async (req, res) => {
  const { ids } = req.body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).send('Invalid input.');
  }

  try {
    const documents = await Document.find({ _id: { $in: ids } });
    const filePaths = documents.map(doc => doc.path);

    filePaths.forEach(filePath => fs.unlinkSync(filePath));
    await Document.deleteMany({ _id: { $in: ids } });

    res.status(200).send('Documents deleted successfully.');
  } catch (err) {
    res.status(500).send(err);
  }
};

























// const Document = require('../model/documents');
// const fs = require('fs');
// const path = require('path');

// exports.uploadSingle = async (req, res) => {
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

// exports.uploadMultiple = async (req, res) => {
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

// exports.getDocuments = async (req, res) => {
//   try {
//     const documents = await Document.find();
//     res.status(200).send(documents);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// exports.deleteSingle = async (req, res) => {
//   try {
//     const document = await Document.findById(req.params.id);
//     if (!document) {
//       return res.status(404).send('Document not found.');
//     }

//     fs.unlinkSync(document.path);
//     await Document.findByIdAndDelete(req.params.id);
//     res.status(200).send('Document deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };

// exports.deleteMultiple = async (req, res) => {
//   const { ids } = req.body;

//   if (!Array.isArray(ids) || ids.length === 0) {
//     return res.status(400).send('Invalid input.');
//   }

//   try {
//     const documents = await Document.find({ _id: { $in: ids } });
//     const filePaths = documents.map(doc => doc.path);

//     filePaths.forEach(filePath => fs.unlinkSync(filePath));
//     await Document.deleteMany({ _id: { $in: ids } });

//     res.status(200).send('Documents deleted successfully.');
//   } catch (err) {
//     res.status(500).send(err);
//   }
// };
