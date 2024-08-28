import Joi from "joi";

const feedbackSchema = Joi.object({
  formId: Joi.string()
    .required()
    .length(24)
    .pattern(/^[0-9a-fA-F]{24}$/),
  section: Joi.string()
    .valid("uploadDoc", "oathOfExecutor", "affidavitOfAttesting", "petition")
    .required(),
  feedback: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
  }).required(),
});
const updateFormStatusSchema = Joi.object({
  formId: Joi.string().required(),
  status: Joi.string().valid("Draft", "Approved", "Rejected").required(),
});
export const validateFeedback = (data) => {
  const result = feedbackSchema.validate(data, { abortEarly: false });

  return {
    error: result.error,
    msg: result.error ? result.error.details[0].message : null,
  };
};
export const validateUpdateFormStatus = (data) => {
  const result = updateFormStatusSchema.validate(data);

  return {
    error: result.error,
    msg: result.error ? result.error.details[0].message : null,
  };
};
