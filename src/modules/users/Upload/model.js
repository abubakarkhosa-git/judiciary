// import mongoose from 'mongoose';

// const documentSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   fileUrl: { type: String, required: true },
//   isDisabled: { type: Boolean, required: true, default: false },
// });

// export default mongoose.model('Document', documentSchema);
















// // import mongoose from 'mongoose';
// // function fileTypeValidator(value) {
// //   const allowedExtensions = ['.pdf', '.doc', '.docx'];
// //   const fileExtension = value.slice(value.lastIndexOf('.')).toLowerCase();
// //   return allowedExtensions.includes(fileExtension);
// // }

// // const documentSchema = new mongoose.Schema({
// //   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
// //   filename: { 
// //     type: String, 
// //     required: true,
// //     validate: {
// //       validator: fileTypeValidator,
// //       message: props =>` ${props.value} is not a valid file type. Only PDF and Word documents are allowed.`
// //     }
// //   },
// //   originalname: { 
// //     type: String, 
// //     required: true,
// //     validate: {
// //       validator: fileTypeValidator,
// //       message: props =>`${props.value} is not a valid file type. Only PDF and Word documents are allowed.`
// //     }
// //   },
// //   path: { type: String, required: true },
// //   size: { type: Number, required: true },
// //   uploadDate: { type: Date, default: Date.now },
// //   isDisable: { type: Boolean, default: false }
// // });

// // export default mongoose.model('Document', documentSchema);

// // import { Schema, model } from 'mongoose';

// // const UserDocumentSchema = new Schema(
// //   {
// //     urls: [{ type: String, required: true }],
// //     user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
// //     documentStatus: {
// //         type: String,
// //         enum: ['pending', 'approved', 'rejected'],
// //         default: 'pending'
// //     },
// //   },
// //   { timestamps: true }
// // );

// // const UserDocument = model('UserDocument', UserDocumentSchema);

// // export default UserDocument;
