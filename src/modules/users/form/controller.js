import mongoose from "mongoose";
import {
  countUserForms,
  createForm,
  disableFormById,
  findFormById,
  findFormsById,
  updateForm,
} from "./services.js";

import pkg from "body-parser";
import { MESSEGES } from "../../../constants/index.js";
import { apiError } from "../../../utils/apiErrorHandler.js";
import { validateForm } from "./validation.js";
const { json }=pkg

export const addFormTypeAndRegistry = async (req, res, next) => {
  try {
    const { data } = req.body;
    const { error, value } = validateForm("formTypeAndRegistry", data);
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((err) => err.message) });
    }
   
    const form = await createForm({
      formType: value.formType,
      probateRegistry: value.probateRegistry,
      user: req?.userId,
      formStatus: req.userRole === "admin" ? "Approved" : "Draft", // Check the user role
    });

    return res.status(200).json({
      message: MESSEGES.ADD_INITIAL_FORM,
      formId: { _id: form._id },
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "addFormTypeAndRegistry"));
  }
};

export const updateFormSection = async (req, res, next) => {
  try {
    const { formId, section, data } = req.body;

    // Ensure data is an object
    if (typeof data !== 'object' || data === null) {
      return next(
        apiError.badRequest(MESSEGES.INVALID_FORM_DATA, "Update Form Section")
      );
    }

    // Validate the form section and data
    const { error, value } = validateForm(section, data);
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((err) => err.message) });
    }

    // Validate formId
    if (!formId || !mongoose.Types.ObjectId.isValid(formId)) {
      return next(
        apiError.badRequest(MESSEGES.INVALID_FORMID, "Update Form Section")
      );
    }

    // Find the form by ID
    const form = await findFormById(formId);
    if (!form) {
      return next(
        apiError.badRequest(MESSEGES.FORM_NOT_FOUND, "Update Form Section")
      );
    }

    // Update the appropriate section of the form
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
        if (data.uploadDoc.length ) {
          const uploadedFiles = data.uploadDoc.map((file) => ({
            uploadDoc: file,
          }));
          form.uploadDoc = [...form.uploadDoc, ...uploadedFiles];
        } else {
          return next(
            apiError.badRequest(MESSEGES.NO_FILEUPLOAD, "Update Form Section")
          );
        }
        break;
      default:
        return next(
          apiError.badRequest(
            MESSEGES.INVALID_FORM_SECTION,
            "Update Form Section"
          )
        );
    }

    // If the user role is admin, approve the form
    if (req.userRole === "admin") {
      form.formStatus = "Approved";
    }

    // Save the updated form
    const updatedForm = await updateForm(formId, form);
    return res.status(200).json({
      message: `Successfully saved ${section} data`,
      formId: { _id: updatedForm._id },
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "updateFormSection"));
  }
};

export const viewForm = async (req, res, next) => {
  try {
    const formId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(formId)) {
      return next(apiError.badRequest(MESSEGES.INVALID_FORMID, "viewForm"));
    }

    const form = await findFormsById(formId);

    if (!form) {
      return next(
        apiError.badRequest(MESSEGES.FORM_NOT_FOUND, "Update Form Section")
      );
    }

    

    if (form.user.toString() !== req.userId.toString()) {
      return next(apiError.forbidden(MESSEGES.NOT_OWNER, "viewForm"));
    }

    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "viewForm"));
    }

    if (form.isDisable) {
      return next(apiError.badRequest(MESSEGES.FORM_DELETED, "viewForm"));
    }

    res.status(200).json({
      isSuccess: true,
      data: form,
    });
  } catch (error) {
    console.error("Error in viewForm:", error);
    return next(apiError.internal(error, "viewForm"));
  }
};

export const userDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalForms = await countUserForms(userId);
    const approvedForms = await countUserForms(userId, "Approved");
    const rejectedForms = await countUserForms(userId, "Rejected");

    res.status(200).send({ totalForms, approvedForms, rejectedForms });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "userDashboard"));
  }
};

export const deleteForm = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(apiError.badRequest(MESSEGES.INVALID_FORMID, "deleteForm"));
    }

    const form = await disableFormById(id,next);

  
    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "deleteForm"));
    }


  if (form.user.toString() !== req.userId.toString()) {
      return next(apiError.forbidden(MESSEGES.NOT_OWNER, "viewForm"));
    }

    res.status(200).json({ message: MESSEGES.FORM_DELETED });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "deleteForm"));
  }
};

export default {
  addFormTypeAndRegistry,
  updateFormSection,
  viewForm,
  userDashboard,
  deleteForm,
};
