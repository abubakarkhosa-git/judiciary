

import Form from "../users/form/model.js";



// export const generateFormNumber = (form) => {
//     const createdAt = new Date(form.createdAt);  // Convert to Date object
//     const year = createdAt.getFullYear();  // Extract the year
//     const sequenceNumber = form._id.toString().slice(-4);  // Use the last 4 digits of the _id as a sequence number
//     return `${year}/CLE/GEN/${sequenceNumber}`;
//   };
  
export const findFormById = async (formId) => {
  return await Form.findById(formId);
};

export const findAllForms = async () => {
  return await Form.find({ isDisable: false }).lean();
};

export const countForms = async (condition) => {
  return await Form.countDocuments(condition);
};

export const updateForm = async (formId, update) => {
  return await Form.findByIdAndUpdate(formId, update, { new: true });
};

