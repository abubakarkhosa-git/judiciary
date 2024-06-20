
import Form from './model.js'; 
import mongoose from "mongoose";
import { validateForm } from './validation.js';

export const submitFormSection = async (req, res, next) => {
  try {
    const { formId, section, data } = req.body;
    const userId = req.user._id;

    const { error, value } = validateForm(section, data);
    if (error) {
      return res.status(400).json({ error: error.details.map(err => err.message) });
    }

    let form;

    if (section === 'formTypeAndRegistry') {
      // Validate formType and probateRegistry before proceeding to other sections
      const { error: typeRegError, value: typeRegValue } = validateForm('formTypeAndRegistry', data);

      if (typeRegError) {
        return res.status(400).json({ error: typeRegError.details.map(err => err.message) });
      }

      // Create a new Form instance with formType, probateRegistry, and userId
      form = new Form({
        formType: typeRegValue.formType,
        probateRegistry: typeRegValue.probateRegistry,
        user: userId,
      });

      await form.save(); // Save the initial form with formType and probateRegistry

      return res.status(200).json({ message: 'FormType and Probate Registry saved successfully', data: form });
    }
    // For other sections, formId must be provided and valid
    if (!formId || !mongoose.Types.ObjectId.isValid(formId)) {
      return res.status(400).json({ error: 'Invalid formId format' });
    }

    form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ error: 'Form not found' });
    }

    // Update the specific section based on the section type
    switch (section) {
      case 'petition':
        form.petition = value;
        break;
      case 'oathOfExecutor':
        form.oathOfExecutor = value;
        break;
      case 'affidavitOfAttesting':
        form.affidavitOfAttesting = value.affidavitOfAttesting;
        break;
      case 'uploadDoc':
        form.uploadDoc = value;
        break;
      default:
        return res.status(400).json({ error: 'Invalid form section' });
    }

    console.log(`Updating section ${section} with data:`, value);

    await form.save(); 
 
    return res.status(200).json({ message: `Successfully saved ${section} data` });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'submitFormSection'));
  }
};
export const viewForm = async (req, res, next) => {
  try {
    // Find the form by ID and exclude the 'user' field
    const form = await Form.findById(req.params.id).select('-user').lean();
    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "viewForm"));

    }
    res.status(200).json(form);
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'viewForm'));
  }
};

export const getTotalFormsFilled = async (req, res, next) => {
  try {
    const userId = req.user._id; 
    const totalForms = await Form.countDocuments({ user: userId });
    res.status(200).json({ totalForms });
  }catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'getTotalFormsFilled'));
  }
};

export const getApprovedForms = async (req, res, next) => {
  try {
    const userId = req.user._id; 
    const approvedForms = await Form.countDocuments({ user: userId, formStatus: 'Approved' });
    res.status(200).json({ approvedForms });
  }catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'getApprovedForms'));
  }
};
export const getRejectedForms = async (req, res, next) => {
  try {
    const userId = req.user._id; 
    const rejectedForms = await Form.countDocuments({ user: userId, formStatus: 'Rejected' });
    res.status(200).json({ rejectedForms });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'getRejectedForms'));
  }
};
export default {
  submitFormSection,
  viewForm,
  getTotalFormsFilled,
  getApprovedForms,
  getRejectedForms,
}
