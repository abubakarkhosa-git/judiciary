import Joi from "joi";

// Common Schemas
const addressSchema = Joi.object({
  addressLine1: Joi.string().required(),
  island: Joi.string().allow(null, ""),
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
});

const feedbackSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
});

// Validation Schemas
export const petitionSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  deceasedGender: Joi.string().valid("Male", "Female").required(),
  deceasedAddress: addressSchema.required(),
  natureOfGrant: Joi.number().valid(0, 1, 2, 3).required(),
  feedback: feedbackSchema,
});

const deceasedDomicileSchema = Joi.object({
  city: Joi.string().required(),
  country: Joi.string().required(),
});
export const oathOfExecutorSchema = Joi.object({
  noOfApplicant: Joi.number().max(4).required(),
  applicants: Joi.array()
    .items(
      Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        address: addressSchema.required(),
        occupation: Joi.string().required(),
      })
    )
    .required(),

  codicil: Joi.boolean().required(),
  deathOfDeceased: Joi.date().required(),
  placeOfDeath: addressSchema.required(),
  deceasedDomicile: deceasedDomicileSchema.required(),
  deceasedProperty: Joi.boolean().allow(null),
  descriptionOfProperty: Joi.when("deceasedProperty", {
    is: true,
    then: Joi.string().required(),
    otherwise: Joi.string().allow(null).optional(),
  }),
  chooseOption: Joi.number().required().min(1).max(5),
  noticeToExecutor: Joi.boolean().required(),
  numberOfExecutorsNotified: Joi.when("noticeToExecutor", {
    is: true,
    then: Joi.number().min(1).max(4).required(),
    otherwise: Joi.number().optional(),
  }),
  executorDetails: Joi.array().items(executorNoticeSchema).optional(),
  executorDied: Joi.boolean().default(false),
  noOfExecutorDied: Joi.number().max(4).required(),
  detailsOfExecutorDied: Joi.array()
    .items(
      Joi.object({
        nameOfExecutor: nameSchema.required(),
      })
    )
    .required(),
  executorRenounced: Joi.object({
    isExecutorRenounced: Joi.boolean().required(),
    numberOfexecutorRenounced: Joi.number().required(),
    executorNames: Joi.array().items(nameSchema).required(),
  }).required(),
  valueOfPersonalDetail: Joi.object({
    written: Joi.string().required(),
    numerical: Joi.number().required(),
  }).optional(),
  feedback: feedbackSchema,
});

export const affidavitOfAttestingSchema = Joi.object({
  affidavitOfAttesting: Joi.object({
    nameOfWitness: nameSchema.required(),
    address: addressSchema.required(),
    occupation: Joi.string().required(),
    affiantGender: Joi.string().valid("Male", "Female").required(),
    documentAffiantWitness: Joi.string()
      .valid("Codicil", "Last Will and testament")
      .required(),
    dateOfWill: Joi.date().required(),
    OtherNameOfWitness: nameSchema.required(),
  }).required(),
  feedback: feedbackSchema,
});


export const uploadDocSchema = Joi.object({
  uploadDoc: Joi.array().items(Joi.string().required()).required(),
  feedback: feedbackSchema,
});

export const validateForm = (section, data) => {
  let schema;

  switch (section) {
    case "formTypeAndRegistry":
      schema = Joi.object({
        formType: Joi.string().valid("PROBATE").required(),
        probateRegistry: Joi.string().required(),
      });
      break;
    case "petition":
      schema = petitionSchema;
      break;
    case "oathOfExecutor":
      schema = oathOfExecutorSchema;
      break;
    case "affidavitOfAttesting":
      schema = affidavitOfAttestingSchema;
      break;
    case "uploadDoc":
      schema = uploadDocSchema;
      break;
    default:
      return { error: { details: [{ message: "Invalid form section" }] } };
  }

  return schema.validate(data);
};
