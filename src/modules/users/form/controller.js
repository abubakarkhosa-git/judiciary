import mongoose from "mongoose";
import {
  createForm,
  updateForm,
  findFormById,
  countUserForms,
  disableFormById,
  findFormsById,
} from "./services.js";

import { validateForm } from "./validation.js";
import { MESSEGES } from "../../../constants/index.js";
import { apiError } from "../../../utils/apiErrorHandler.js";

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
    const { formId, section } = req.body;

    if (!req.body.data) {
      return next(
        apiError.badRequest(MESSEGES.FORM_DATA_REQUIRED, "Update Form Section")
      );
    }

    let data;
    try {
      data = JSON.parse(req.body.data);
    } catch (err) {
      return next(
        apiError.badRequest(MESSEGES.INVALID_FORM_DATA, "Update Form Section")
      );
    }

    const { error, value } = validateForm(section, data);
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((err) => err.message) });
    }

    if (!formId || !mongoose.Types.ObjectId.isValid(formId)) {
      return next(
        apiError.badRequest(MESSEGES.INVALID_FORMID, "Update Form Section")
      );
    }

    const form = await findFormById(formId);
    if (!form) {
      return next(
        apiError.badRequest(MESSEGES.FORM_NOT_FOUND, "Update Form Section")
      );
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
        if (req.files && req.files.length > 0) {
          const uploadedFiles = req.files.map((file) => ({
            uploadDoc: file.path,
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

    if (req.userRole === "admin") {
      form.formStatus = "Approved";
    }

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

    if (form?.user !== req.userId) {
      return next(apiError.forbidden(MESSEGES.NOT_OWNER, "deleteForm"));
    }
    console.log(form.user);
    console.log(req.userId);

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

  
    console.log(form.user);

    console.log(req.userId);


    // if (form.user !== req.userId) {
    //   return next(apiError.forbidden(MESSEGES.NOT_OWNER, "deleteForm"));
    // }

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
