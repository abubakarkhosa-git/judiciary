import Form from "../users/form/model.js";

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
