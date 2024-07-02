// import express from 'express';
// import upload from '../../../middleware/uploadFileMiddleware.js';
// import { isAuthorized } from '../../../middleware/index.js';
// import { disableMultipleController, disableSingleController, getDocumentByIdController, uploadMultipleController, uploadSingleController } from './controller.js';

// const router = express.Router();
// router.use(isAuthorized)
// router
// .post('/single', upload.single('file'), uploadSingleController)
// .post('/multiple', upload.array('files', 10), uploadMultipleController)
// .put('/disable/single/:id', disableSingleController)
// .put('/disable/multiple/:ids', disableMultipleController)
// .get('/document/:id', getDocumentByIdController);

// export default router;




// // import express from 'express';
// // import upload from '../../../middleware/fileuploadmiddleware.js';
// // import { isAuthorized } from '../../../middleware/index.js';
// // import controller from './controller.js';

// // const router = express.Router();
// // router.use(isAuthorized)
// // router
// //   .post('/single', upload.single('file'), controller.uploadSingle)
// //   .post('/multiple', upload.array('files', 10), controller.uploadMultiple)
// //   .get('/documents', controller.getDocuments)
// //   .delete('/delete/:id', controller.deleteSingle)
// //   .delete('/delete', controller.deleteMultiple);

// // export default router;


// // import { Router } from 'express';
// // import { uploadUserDocumentsHandler } from '../controllers/userDocumentsController.js';
// // import fileUpload from '../../../middleware/uploadFileMiddleware.js';
// // import authenticatedMiddleware from '../../../middleware/auth.js';

// // const documentsRoutes = Router();

// // documentsRoutes.post(
// //     '/upload-documents',
// //     authenticatedMiddleware, 
// //     fileUpload.array('documents', 10),
// //     uploadUserDocumentsHandler
// // );
// // export default router;
