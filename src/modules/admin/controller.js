import { MESSEGES } from "../../constants/index.js";
import { apiError } from "../../utils/apiErrorHandler.js";
import Form from "../users/form/model.js"
import { generateFormNumber } from "./services.js";

export const addFeedback = async (req, res, next) => {
    try {
      const { formId, section, feedback } = req.body;
  
      const form = await Form.findById(formId);
      if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "Add-FeedBack"));

        // return res.status(404).json({ error: 'Form not found' });
      }
  
      if (!form[section]) {
      return next(apiError.notFound(MESSEGES.INVALID_FORM_SECTION, "Add-FeedBack"));

        // return res.status(400).json({ error: 'Invalid form section' });
      }
  
      if (req.user.role !== 'Admin') {
        
      return next(apiError.forbidden(MESSEGES.ACCESS_DENIED, "Add-FeedBack"));

        // return res.status(403).json({ error: 'Access denied' });
      }
  
      // Clear any existing feedback
      form[section].feedback = [];
  
      // Add new feedback
      form[section].feedback.push(feedback);
  
      await form.save();
  
      return res.status(200).send({
        isSuccess: true,
        message: MESSEGES.FEEDBACK_ADDED,
      });
      // res.status(200).json(form);
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'Add-FeedBack'));
    }
  };
  
  
  
  
  export const getFormRequests = async (req, res, next) => {
    try {
      // Fetch all forms regardless of their adminStatus
      const forms = await Form.find({}).lean();
  if(!forms){
    return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "getFormRequests"));
   }
      // Prepare the response by mapping over the fetched forms
      const response = forms.map(form => ({
        // formNo: form._id.toString(),  // Using the form's _id as the form number
        formNo: generateFormNumber(form),
        formTitle: form.probateRegistry,  // Using probateRegistry as the form title
        formType: form.formType,
        createdAt: form.createdAt,
        commencementDate: form.commencementDate || new Date(Date.now()),  // Use form.commencementDate if it exists, otherwise use current date
        formStatus: form.formStatus,
        formAction: 'Review'  // Assuming formAction is 'Review' for all forms
      }));
  
      // Send the response
      return res.status(200).send({
        isSuccess: true,
        data:response
      });
      // res.status(200).json(response);
    }  catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'getFormRequest'));
    }
  };
  
  
  export const updateFormStatus = async (req, res, next) => {
    // return res.send("Test Successfully Completed!")
    try {
      const { formId, status } = req.body;
  
      const form = await Form.findById(formId);
      if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "updateFormStatus"));

     
      
      }
      if (!['Unknown', 'Approved', 'Rejected'].includes(status)) {

      return next(apiError.notFound(MESSEGES.INVALID_STATUS, "updateFormStatus"));

      }
     
      form.formStatus = status;
      await form.save();
  
      return res.status(200).send({
        isSuccess: true,
        message: MESSEGES.FORM_STATUS,
      });
      // res.status(200).json(form);
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'Add-FeedBack'));
    }
  };
  
  export const getTotalFormsReceived = async (req, res, next) => {
  
    try {
      const totalForms = await Form.countDocuments();

      res.status(200).send({ totalForms });
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'Total-FOrms-Received'));
    }
  };
  export const getFormsApprovedPercentage = async (req, res, next) => {
    try {
      const totalForms = await Form.countDocuments();
      const approvedForms = await Form.countDocuments({ formStatus: 'Approved' });
      const percentage = (approvedForms / totalForms) * 100 || 0; // Handle division by zero
      res.status(200).send({ percentage });
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'getFormsApprovedPercentage'));
    }
  };
  export const getFormsPendingPercentage = async (req, res, next) => {
    try {
      const totalForms = await Form.countDocuments();
      const approvedForms = await Form.countDocuments({ formStatus: 'Approved' });
      const pendingForms = totalForms - approvedForms;
      const percentage = (pendingForms / totalForms) * 100 || 0; // Handle division by zero
     res.status(200).send({ percentage });
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'getFormsPendingPercentage'));
    }
  };
  
  
  
export default {
  
    getFormRequests,
    getTotalFormsReceived,
    updateFormStatus,
    addFeedback,
    getFormsApprovedPercentage,
    getFormsPendingPercentage

  
  }
  