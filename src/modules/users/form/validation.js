const Joi = require('joi');

const addressSchema = Joi.object({
    addressLine1: Joi.string().required(),
    island: Joi.string(),
    city: Joi.string().required(),
    country: Joi.string().required(),
  });
const executorNoticeSchema = Joi.object({
    nameOfExecutor: Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
    }),
    noticeDate: Joi.date().required(),
    executorDied: Joi.boolean().default(false),
    detailsOfExecutorDied: Joi.array().items(Joi.object({
      nameOfExecutor: Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
      }),
    })),
  });
const formSchema = Joi.object({
    formType: Joi.string(),
    probateRegistry: Joi.string(),
  
    firstName: Joi.string(),
    lastName: Joi.string(),
    deceasedGender: Joi.string().valid('Male', 'Female'),
    deceasedAddress: addressSchema,
    natureOfGrant: Joi.number().valid(0, 1, 2, 3),
  
    noOfApplicant: Joi.number().max(4).required(),
    applicants: Joi.array().items(Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
      address: addressSchema.required(),
      occupation: Joi.string().required(),
      codicil: Joi.boolean().required(),
      deathOfDeceased: Joi.date().required(),
      placeOfDeath: addressSchema.required(),
      deceasedDomicile: Joi.object({
        city: Joi.string().required(),
        country: Joi.string().required(),
      }),
      deceasedProperty: Joi.string(),
      descriptionOfProperty: Joi.string(),
      noticeToExecutor: Joi.boolean(),
      numberOfExecutorsNotified:   Joi.number().required(),
      executorDetails: Joi.array().items(executorNoticeSchema),
    })),
  
    executorRenounced: Joi.object({
      optionType: Joi.boolean().required(),
      executorNames: Joi.array().items(Joi.object({
          firstName: Joi.string().required(),
          lastName: Joi.string().required()
      })).required()
  }),
  
    stateOfValue: Joi.object({
      written: Joi.string(),
      numerical: Joi.number(),
    }),
  
    affidavitOfAttesting: Joi.object({
      nameOfWitness: Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
      }),
      address: addressSchema.required(),
      occupation: Joi.string().required(),
      affiantGender: Joi.string().valid('Male', 'Female').required(),
      documentAffiantWitness: Joi.string().required(),
      dateOfWill: Joi.date().required(),
      OtherNameOfWitness: Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
      }),
    }),
  
    // uploadDoc: Joi.string().required(),
    isDisable: Joi.boolean().default(false)
  });
  
  module.exports=formSchema
  function validationForm(data) {
    const { error, value } = formSchema.validate(data, { abortEarly: false });
    return { error, value };
}

module.exports = { validationForm };

  