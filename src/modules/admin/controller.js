import mongoose from "mongoose";
import { MESSEGES } from "../../constants/index.js";
import { apiError } from "../../utils/apiErrorHandler.js";
import Form from "../users/form/model.js"
import { generateFormNumber } from "./services.js";
import { validateFeedback, validateUpdateFormStatus } from "./validation.js";
// import validateFeedback from "./validation.js";

export const addFeedback = async (req, res, next) => {
  try {
    const { formId, section, feedback } = req.body;

    const validation = validateFeedback(req.body);
    
    if (validation.error) {
      return next(apiError.badRequest(validation.msg, 'Add-Feedback'));
    }

    const form = await Form.findById(formId);

   
    if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "Add-FeedBack"));
    }

    if (!form[section]) {
      return next(apiError.notFound(MESSEGES.INVALID_FORM_SECTION, "Add-FeedBack"));
    }
      // Check if form is disabled
      if (form.isDisable) {
        return next(apiError.notFound(MESSEGES.FORM_DELETED, "Add-FeedBack"));
      }

    if (req.user.role !== 'Admin') {
      return next(apiError.forbidden(MESSEGES.ACCESS_DENIED, "Add-FeedBack"));
    }

    // Set new feedback
    form[section].feedback = feedback;

    await form.save();

    return res.status(200).send({
      isSuccess: true,
      message: MESSEGES.FEEDBACK_ADDED,
    });
  } catch (error) {
    console.error(error);
    return next(apiError.internal(error, 'Add-FeedBack'));
  }
};
  export const getFormRequests = async (req, res, next) => {
    try {
      // Fetch all forms
      const forms = await Form.find({isDisable: false}).lean();
  if(!forms || forms.length === 0){
    return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "getFormRequests"));
   }
      // Prepare the response by mapping over the fetched forms
      const response = forms.map(form => ({
     
        formNo: generateFormNumber(form),
        formTitle: form.probateRegistry,  
        formType: form.formType,
        createdAt: form.createdAt,
        commencementDate: form.commencementDate || new Date(Date.now()), 
        formStatus: form.formStatus,
        formAction: 'Review'  
      }));
  
      
      return res.status(200).send({
        isSuccess: true,
        data:response
      });

    }  catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'getFormRequest'));
    }
  }; 
  export const updateFormStatus = async (req, res, next) => {
    // return res.send("Test Successfully Completed!")
    try {
      const { formId, status } = req.body;

    const validation = validateUpdateFormStatus(req.body);
    
    if (validation.error) {
      return next(apiError.badRequest(validation.msg, 'Update-Form-Status'));
    }
  
      const form = await Form.findById(formId);
      if (!form) {
      return next(apiError.notFound(MESSEGES.FORM_NOT_FOUND, "updateFormStatus")); 
      }
      if (!['Unknown', 'Approved', 'Rejected'].includes(status)) {

      return next(apiError.notFound(MESSEGES.INVALID_STATUS, "updateFormStatus"));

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
      // res.status(200).json(form);
    } catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'Add-FeedBack'));
    }
  };






  // export const getTotalFormsReceived = async (req, res, next) => {
  
  //   try {
  //     const totalForms = await Form.countDocuments();

  //     res.status(200).send({ totalForms });
  //   } catch (error) {
  //     console.error(error);
  //     return next(apiError.internal(error, 'Total-FOrms-Received'));
  //   }
  // };
  // export const getFormsApprovedPercentage = async (req, res, next) => {
  //   try {
  //     const totalForms = await Form.countDocuments();
  //     const approvedForms = await Form.countDocuments({ formStatus: 'Approved' });
  //     const percentage = (approvedForms / totalForms) * 100 || 0; // Handle division by zero
  //     res.status(200).send({ percentage });
  //   } catch (error) {
  //     console.error(error);
  //     return next(apiError.internal(error, 'getFormsApprovedPercentage'));
  //   }
  // };
  // export const getFormsPendingPercentage = async (req, res, next) => {
  //   try {
  //     const totalForms = await Form.countDocuments();
  //     const approvedForms = await Form.countDocuments({ formStatus: 'Approved' });
  //     const pendingForms = totalForms - approvedForms;
  //     const percentage = (pendingForms / totalForms) * 100 || 0; // Handle division by zero
  //    res.status(200).send({ percentage });
  //   } catch (error) {
  //     console.error(error);
  //     return next(apiError.internal(error, 'getFormsPendingPercentage'));
  //   }
  // };







  export const adminDashboard =async(req,res,next)=>{

 try {
      const totalForms = await Form.countDocuments({isDisable: false});

      const approvedForms = await Form.countDocuments({ formStatus: 'Approved' });
      const Approvepercentage = (approvedForms / totalForms) * 100 || 0; // Handle division by zero
     
      const pendingForms = totalForms - approvedForms;
      const Pendingpercentage = (pendingForms / totalForms) * 100 || 0; // Handle division by zero


     

      res.status(200).send({ totalForms , Approvepercentage,Pendingpercentage});
    }catch (error) {
      console.error(error);
      return next(apiError.internal(error, 'adminDashboard'));
    }
    
  }
export default {
    getFormRequests,
    // getTotalFormsReceived,
    updateFormStatus,
    addFeedback,
    adminDashboard
    // getFormsApprovedPercentage,
    // getFormsPendingPercentage
  }
  