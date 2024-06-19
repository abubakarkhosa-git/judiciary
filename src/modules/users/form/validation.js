import Joi from 'joi';

// Common Schemas
const addressSchema = Joi.object({
  addressLine1: Joi.string().required(),
  island: Joi.string().allow(null, ''),
  city: Joi.string().required(),
  country: Joi.string().required(),
});

const nameSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
});

const executorNoticeSchema = Joi.object({
  nameOfExecutor: nameSchema.required(),
  noticeDate: Joi.date().required(),
  executorDied: Joi.boolean().default(false),
  detailsOfExecutorDied: Joi.array().items(Joi.object({
    nameOfExecutor: nameSchema.required(),
  })),
});

const feedbackSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  createdAt: Joi.date().default(Date.now),
});

// Validation Schemas
export const petitionSchema = Joi.object({
  formType: Joi.string().valid('Petition').required(),
  
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  deceasedGender: Joi.string().valid('Male', 'Female').required(),
  deceasedAddress: addressSchema.required(),
  natureOfGrant: Joi.number().valid(0, 1, 2, 3).required(),
  feedback: Joi.array().items(feedbackSchema),
});

export const oathOfExecutorSchema = Joi.object({
  formType: Joi.string().valid('OathOfExecutor').required(),
  noOfApplicant: Joi.number().max(4).required(),
  applicants: Joi.array().items(Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    address: addressSchema.required(),
    occupation: Joi.string().required(),
    codicil: Joi.boolean().required(),
    deathOfDeceased: Joi.date().required(),
    placeOfDeath: addressSchema.required(),
    deceasedDomicile: addressSchema.required(),
    deceasedProperty: Joi.boolean().allow(null),
    descriptionOfProperty: Joi.when('deceasedProperty', {
      is: true,
      then: Joi.string().required(),
      otherwise: Joi.string().allow(null).optional(),
    }),
    chooseOption: Joi.number().required().min(0).max(4),
    noticeToExecutor: Joi.boolean().optional(),
    numberOfExecutorsNotified: Joi.when('noticeToExecutor', {
      is: true,
      then: Joi.number().min(1).max(4).required(),
      otherwise: Joi.number().optional(),
    }),
    executorDetails: Joi.array().items(executorNoticeSchema).optional(),
  })).required(),
  executorRenounced: Joi.object({
    type: Joi.boolean().required(),
    numberOfexecutorRenounced: Joi.number().required(),
    executorNames: Joi.array().items(nameSchema).required(),
  }).optional(),
  valueOfPersonalDetail: Joi.object({
    written: Joi.string().required(),
    numerical: Joi.number().required(),
  }).optional(),
  feedback: Joi.array().items(feedbackSchema),
});

export const affidavitOfAttestingSchema = Joi.object({
  formType: Joi.string().valid('AffidavitOfAttesting').required(),
  affidavitOfAttesting: Joi.object({
    nameOfWitness: nameSchema.required(),
    address: addressSchema.required(),
    occupation: Joi.string().required(),
    affiantGender: Joi.string().valid('Male', 'Female').required(),
    documentAffiantWitness: Joi.string().required(),
    dateOfWill: Joi.date().required(),
    OtherNameOfWitness: nameSchema.required(),
  }).required(),
  feedback: Joi.array().items(feedbackSchema),
});

export const uploadDocSchema = Joi.object({
  formType: Joi.string().valid('UploadDocument').required(),
  uploadDoc: Joi.string().required(),
  feedback: Joi.array().items(feedbackSchema),
});

export const validateForm = (section, data) => {
  let schema;

  switch (section) {
    case 'formTypeAndRegistry':
      schema = Joi.object({
        formType: Joi.string().valid('PROBATE').required(),
        probateRegistry: Joi.string().required(),
      });
      break;
    case 'petition':
      schema = petitionSchema;
      break;
    case 'oathOfExecutor':
      schema = oathOfExecutorSchema;
      break;
    case 'affidavitOfAttesting':
      schema = affidavitOfAttestingSchema;
      break;
    case 'uploadDoc':
      schema = uploadDocSchema;
      break;
    default:
      return { error: { details: [{ message: 'Invalid form section' }] } };
  }

  return schema.validate(data);
};
// Validation Function
// export const validateForm = (data) => {
//   let schema;
//   if (data.formType === 'Petition') {
//     schema = petitionSchema;
//   } else if (data.formType === 'OathOfExecutor') {
//     schema = oathOfExecutorSchema;
//   } else if (data.formType === 'AffidavitOfAttesting') {
//     schema = affidavitOfAttestingSchema;
//   } else if (data.formType === 'UploadDocument') {
//     schema = uploadDocSchema;
//   } else {
//     return { error: { details: [{ message: 'Invalid formType' }] } };
//   }
//   return schema.validate(data, { abortEarly: false });
// };

// export const validateForm = (section, data) => {
//   let schema;
//   switch (section) {
//     case 'petition':
//       schema = petitionSchema;
//       break;
//     case 'oathOfExecutor':
//       schema = oathOfExecutorSchema;
//       break;
//     case 'affidavitOfAttesting':
//       schema = affidavitOfAttestingSchema;
//       break;
//     case 'uploadDoc':
//       schema = uploadDocSchema;
//       break;
//     default:
//       return { error: { details: [{ message: 'Invalid form section' }] } };
//   }
//   return schema.validate(data, { abortEarly: false });
// };