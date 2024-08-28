import { MESSEGES } from "../../constants/index.js";
import { apiError } from "../../utils/apiErrorHandler.js";
import { countForms, findAllForms, findFormById } from "./services.js";
import { validateFeedback, validateUpdateFormStatus } from "./validation.js";

export const addFeedback = async (req, res, next) => {
  try {
    const validation = validateFeedback(req.body);
    if (validation.error) {
      return next(apiError.badRequest(validation.msg, "Add-Feedback"));
    }

    const { formId, section, feedback } = req.body;

    const form = await findFormById(formId);

    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "Add-FeedBack"));
    }

    if (!form[section]) {
      return next(
        apiError.notFound(MESSEGES.INVALID_FORM_SECTION, "Add-FeedBack")
      );
    }

    if (form.isDisable) {
      return next(apiError.notFound(MESSEGES.FORM_DELETED, "Add-FeedBack"));
    }

    form[section].feedback = feedback;

    await form.save();

    return res.status(200).send({
      isSuccess: true,
      message: MESSEGES.FEEDBACK_ADDED,
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "Add-FeedBack"));
  }
};
export const getFormRequests = async (req, res, next) => {
  try {
    const forms = await findAllForms();
    if (!forms || forms.length === 0) {
      return next(
        apiError.notFound(MESSEGES.FORM_NOT_FOUND, "getFormRequests")
      );
    }
    const generateFormNumber = (form) => {
      const createdAt = new Date(form.createdAt);
      const year = createdAt.getFullYear();
      const sequenceNumber = form._id.toString().slice(-4);
      return `${year}/CLE/GEN/${sequenceNumber}`;
    };

    const response = forms.map((form) => ({
      formNo: generateFormNumber(form),
      formTitle: form.probateRegistry,
      formType: form.formType,
      createdAt: form.createdAt,
      commencementDate: form.commencementDate || new Date(Date.now()),
      formStatus: form.formStatus,
      formAction: "Review",
    }));

    return res.status(200).send({
      isSuccess: true,
      data: response,
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "getFormRequest"));
  }
};
export const updateFormStatus = async (req, res, next) => {
  try {
    const { formId, status } = req.body;

    const validation = validateUpdateFormStatus(req.body);

    if (validation.error) {
      return next(apiError.badRequest(validation.msg, "Update-Form-Status"));
    }

    const form = await findFormById(formId);
    if (!form) {
      return next(
        apiError.notFound(MESSEGES.FORM_NOT_FOUND, "updateFormStatus")
      );
    }
    if (!["Draft", "Approved", "Rejected"].includes(status)) {
      return next(
        apiError.notFound(MESSEGES.INVALID_STATUS, "updateFormStatus")
      );
    }
    if (form.isDisable) {
      return next(apiError.notFound(MESSEGES.FORM_DELETED, "Add-FeedBack"));
    }

    form.formStatus = status;
    await form.save();

    return res.status(200).send({
      isSuccess: true,
      message: MESSEGES.FORM_STATUS,
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "Add-FeedBack"));
  }
};

export const adminDashboard = async (req, res, next) => {
  try {
    const totalForms = await countForms({ isDisable: false });
    const approvedForms = await countForms({ formStatus: "Approved" });

    const Approvepercentage = (approvedForms / totalForms) * 100 || 0;

    const pendingForms = totalForms - approvedForms;
    const Pendingpercentage = (pendingForms / totalForms) * 100 || 0;

    res.status(200).send({ totalForms, Approvepercentage, Pendingpercentage });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "adminDashboard"));
  }
};
export default {
  getFormRequests,
  updateFormStatus,
  addFeedback,
  adminDashboard,
};
