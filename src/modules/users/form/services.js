import { MESSEGES } from "../../../constants/index.js";
import { apiError } from "../../../utils/apiErrorHandler.js";
import Form from "./model.js";
import mongoose from "mongoose";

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

export const findFormsById = async (formId) => {
  try {
    const form = await Form.findById(formId).lean();

    return form;
  } catch (error) {
    throw new Error(`Failed to find form by ID: ${error.message}`);
  }
};
export const countUserForms = async (userId, status) => {
  const filter = { user: userId, isDisable: false };
  if (status) filter.formStatus = status;
  return await Form.countDocuments(filter);
};

export const disableFormById = async (formId, next) => {
  const form = await Form.findById(formId);
  if (form.isDisable) {
    return next(apiError.badRequest(MESSEGES.FORM_DELETED_ALREADY, "DELETEForm"));
  }
  if (form) {
    form.isDisable = true;
    await form.save();
  }
  return form;
};
