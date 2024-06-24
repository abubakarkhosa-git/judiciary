import Form from "./model.js";


export const createForm = async (formData) => {
  const form = new Form(formData);
  await form.save();
  return form;
};

export const updateForm = async (formId, updateData) => {
  const form = await Form.findByIdAndUpdate(formId, updateData, { new: true });
  return form;
};

export const findFormById = async (formId) => {
  return await Form.findById(formId);
};

export const countUserForms = async (userId, status) => {
  const filter = { user: userId, isDisable: false };
  if (status) filter.formStatus = status;
  return await Form.countDocuments(filter);
};


export const disableFormById = async (formId) => {
  const form = await Form.findById(formId);
  if (form) {
    form.isDisable = true;
    await form.save();
  }
  return form;
};