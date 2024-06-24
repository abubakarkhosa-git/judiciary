import mongoose from "mongoose";
import {
  createForm,
  updateForm,
  findFormById,
  countUserForms,
  disableFormById,
} from "./services.js";
import { validateForm } from "./validation.js";
import { MESSEGES } from "../../../constants/index.js";
import { apiError } from "../../../utils/apiErrorHandler.js";

export const submitFormSection = async (req, res, next) => {
  try {
    const { formId, section, data } = req.body;

    const { error, value } = validateForm(section, data);
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((err) => err.message) });
    }

    if (section === "formTypeAndRegistry") {
      const { error: typeRegError, value: typeRegValue } = validateForm(
        "formTypeAndRegistry",
        data
      );

      if (typeRegError) {
        return res
          .status(400)
          .json({ error: typeRegError.details.map((err) => err.message) });
      }

      const form = await createForm({
        formType: typeRegValue.formType,
        probateRegistry: typeRegValue.probateRegistry,
        user: req.userId,
      });

      return res.status(200).json({
        message: "FormType and Probate Registry saved successfully",
        formId: { _id: form._id },
      });
    }

    if (!formId || !mongoose.Types.ObjectId.isValid(formId)) {
      return next(apiError.badRequest(MESSEGES.INVALID_FORMID, "Add Form"));
    }

    const form = await findFormById(formId);
    if (!form) {
      return next(apiError.badRequest(MESSEGES.FORM_NOT_FOUND, "Add Form"));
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
        return res.status(400).json({ error: "Invalid form section" });
    }

    const updatedForm = await updateForm(formId, form);
    return res.status(200).json({
      message: `Successfully saved ${section} data`,
      formId: { _id: updatedForm._id },
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "submitFormSection"));
  }
};

export const viewForm = async (req, res, next) => {
  try {
    const formId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(formId)) {
      return next(apiError.badRequest(MESSEGES.INVALID_FORMID, "viewForm"));
    }

    const form = await findFormById(formId).select("-user").lean();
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

    const form = await disableFormById(id);
    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "deleteForm"));
    }

    res.status(200).json({ message: "Form deleted successfully" });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "deleteForm"));
  }
};

export default {
  submitFormSection,
  viewForm,
  userDashboard,
  deleteForm,
};
