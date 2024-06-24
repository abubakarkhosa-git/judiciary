import Form from "./model.js";
import mongoose from "mongoose";
import { validateForm } from "./validation.js";
import { MESSEGES } from "../../../constants/index.js";
import { apiError } from "../../../utils/apiErrorHandler.js";

export const createForm = async (data, userId) => {
  const { error, value } = validateForm("formTypeAndRegistry", data);
  if (error) {
    throw apiError.badRequest(
      error.details.map((err) => err.message),
      "Add Form"
    );
  }

  const form = new Form({
    formType: value.formType,
    probateRegistry: value.probateRegistry,
    user: userId,
  });

  await form.save();
  return form;
};

export const updateFormSection = async (formId, section, data) => {
  const { error, value } = validateForm(section, data);
  if (error) {
    throw apiError.badRequest(
      error.details.map((err) => err.message),
      "Update Form"
    );
  }

  const form = await Form.findById(formId);
  if (!form) {
    return next(apiError.badRequest(validationResult.msg, "emailResend"));

    // throw apiError.notFound(MESSEGES.FORM_NOT_FOUND, "Update Form");
  }

  switch (section) {
    case "petition":
      form.petition = value;
      break;
    case "oathOfExecutor":
      form.oathOfExecutor = value;
      break;
    case "affidavitOfAttesting":
      form.affidavitOfAttesting = value.affidavitOfAttesting;
      break;
    case "uploadDoc":
      form.uploadDoc = value;
      break;
    default:
      throw apiError.badRequest("Invalid form section", "Update Form");
  }

  await form.save();
  return form;
};

export const findFormById = async (formId) => {
  if (!mongoose.Types.ObjectId.isValid(formId)) {
    throw apiError.badRequest(MESSEGES.INVALID_FORMID, "View Form");
  }

  const form = await Form.findById(formId).select("-user").lean();
  if (!form) {
    throw apiError.notFound(MESSEGES.FORM_NOT_FOUND, "View Form");
  }

  if (form.isDisable) {
    throw apiError.badRequest(MESSEGES.FORM_DELETED, "View Form");
  }

  return form;
};

export const countUserForms = async (userId, status) => {
  const filter = { user: userId, isDisable: false };
  if (status) {
    filter.formStatus = status;
  }

  const count = await Form.countDocuments(filter);
  return count;
};

export const disableFormById = async (formId) => {
  if (!mongoose.Types.ObjectId.isValid(formId)) {
    throw apiError.badRequest(MESSEGES.INVALID_FORMID, "Delete Form");
  }

  const form = await Form.findById(formId);
  if (!form) {
    throw apiError.notFound(MESSEGES.FORM_NOT_FOUND, "Delete Form");
  }

  form.isDisable = true;
  await form.save();
  return form;
};
