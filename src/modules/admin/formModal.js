// import mongoose from 'mongoose';

// // Define sub-schema for Feedback
// const feedbackSchema = new mongoose.Schema({
//   title: String,
//   description: String,
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// // Define main form schema for admin
// const formSchema = new mongoose.Schema({
//   formNo: String,

//   formTitle: String,
//   formType: String,
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
//   commencementDate: Date,
//   formStatus: {
//     type: String,
//     enum: ['Unknown', 'Approved', 'Rejected'],
//     default: 'Unknown',
//   },
//   formAction: String,
//   feedback: [feedbackSchema],
// });

// const AdminForm = mongoose.model('AdminForm', formSchema);
// export default AdminForm;
