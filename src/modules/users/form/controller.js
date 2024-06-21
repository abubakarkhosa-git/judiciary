import Form from "./model.js";
import mongoose from "mongoose";
import { validateForm } from "./validation.js";
import { apiError } from "../../../utils/apiErrorHandler.js";
import { MESSEGES } from "../../../constants/index.js";
import { reservationsUrl } from "twilio/lib/jwt/taskrouter/util.js";

export const submitFormSection = async (req, res, next) => {
  try {
    const { formId, section, data } = req.body;
   const { error, value } = validateForm(section, data);
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((err) => err.message) });
    }

    let form;

    if (section === "formTypeAndRegistry") {
      // Validate formType and probateRegistry before proceeding to other sections
      const { error: typeRegError, value: typeRegValue } = validateForm(
        "formTypeAndRegistry",
        data
      );

      if (typeRegError) {
        return res
          .status(400)
          .json({ error: typeRegError.details.map((err) => err.message) });
      }

      // Create a new Form instance with formType, probateRegistry, and userId
      form = new Form({
        formType: typeRegValue.formType,
        probateRegistry: typeRegValue.probateRegistry,
        user: req.userId 
      });

      await form.save(); // Save the initial form with formType and probateRegistry

      return res
        .status(200)
        .json({
          message: "FormType and Probate Registry saved successfully",
          formId:{_id: form._id}

        
        });
    }
    // For other sections, formId must be provided and valid
    if (!formId || !mongoose.Types.ObjectId.isValid(formId)) {
      return res.status(400).json({ error: "Invalid formId format" });
    }

    form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ error: "Form not found" });
    }

    // Update the specific section based on the section type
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

    // console.log(`Updating section ${section} with data:`);

    await form.save();

    return res
      .status(200)
      .json({ message: `Successfully saved ${section} data`,
        formId:{_id: form._id}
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
    
      return next(apiError.badRequest('Invalid formId format', 'viewForm'));
    }

    const form = await Form.findById(formId).select('-user').lean();
   

    if (!form) {
    
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, 'viewForm'));
    }

    if (form.isDisable) {
    return next(apiError.badRequest(MESSEGES.FORM_DELETED, 'viewForm'));
    }

    res.status(200).json({
      isSuccess: true,
      data: form,
    });
  } catch (error) {
    console.error('Error in viewForm:', error);
    return next(apiError.internal(error, 'viewForm'));
  }
};

export const userDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalForms = await Form.countDocuments({ user: userId ,isDisable: false});

    const approvedForms = await Form.countDocuments({
      user: userId,
      formStatus: "Approved",
      isDisable: false
    });
    const rejectedForms = await Form.countDocuments({
      user: userId,
      formStatus: "Rejected",
      isDisable: false
    });

    res.status(200).send({ totalForms, approvedForms, rejectedForms });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "userDashboard"));
  }
};
export const deleteForm = async (req, res, next) => {
  const { id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid formId format' });
    }
      const form =await Form.findById(id)
      if (!form) {
            return res.status(404).json({ error: 'Form not found' });
        }
        form.isDisable= true;
       await form.save()

      res.status(200).json({ message: 'Form deleted successfully' });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, "userDashboard"));
  }
};
export default {
  submitFormSection,
  viewForm,
  userDashboard,
  deleteForm
};
