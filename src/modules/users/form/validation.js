import Joi from 'joi';


export const executorNoticeSchema = Joi.object({
  nameOfExecutor: Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    noticeDate: Joi.date().required(),
  }).required(),
  executorDied: Joi.boolean().default(false),
  detailsOfExecutorDied: Joi.array().items(Joi.object({
    nameOfExecutor: Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
    }).required(),
  })),
});




export const commonSchema = Joi.object({
  formType: Joi.string().required(),
  probateRegistry: Joi.string().required(),
});

export const petitionSchema = commonSchema.keys({
  Type: Joi.string().valid('Petition').required(),
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  deceasedGender: Joi.string().valid('Male', 'Female').required(),
  deceasedAddress: Joi.object({
    addressLine1: Joi.string().required(),
    island: Joi.string().allow(null, ''),
    city: Joi.string().required(),
    country: Joi.string().required(),
  }).required(),
  natureOfGrant: Joi.number().valid(0, 1, 2, 3).required(),
});

export const oathOfExecutorSchema = Joi.object({
  Type: Joi.string().valid('OathOfExecutor').required(),
  noOfApplicant: Joi.number().max(4).required(),
  applicants: Joi.array().items(Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    address: Joi.object({
      addressLine1: Joi.string().required(),
      island: Joi.string().allow(null, ''),
      city: Joi.string().required(),
      country: Joi.string().required(),
    }).required(),
    occupation: Joi.string().required(),
    codicil: Joi.boolean().required(),
    deathOfDeceased: Joi.date().required(),
    placeOfDeath: Joi.object({
      addressLine1: Joi.string().required(),
      island: Joi.string().allow(null, ''),
      city: Joi.string().required(),
      country: Joi.string().required(),
    }).required(),
    deceasedDomicile: Joi.object({
      city: Joi.string().required(),
      country: Joi.string().required(),
    }).required(),

    deceasedProperty: Joi.boolean().allow(null, ''),
    descriptionOfProperty: Joi.when('deceasedProperty', {
      is: true,
      then: Joi.string().required(),
      otherwise: Joi.string().allow(null, '')
    }),

    chooseOption:Joi.number().required().max(6).min(1),
    noticeToExecutor: Joi.boolean().allow(null, ''),
    numberOfExecutorsNotified: Joi.when('noticeToExecutor', {
      is: true,
      then: Joi.number().max(4).min(1).required(),
      otherwise: Joi.number().optional()
    }),
    executorDetails: Joi.when('noticeToExecutor', {
      is: true,
      then: Joi.array().items(executorNoticeSchema).required(),
      otherwise: Joi.array().items(executorNoticeSchema).optional()
    }),
  })).required(),
});
export const executorRenouncedSchema = Joi.object({
  Type: Joi.string().valid('ExecutorRenounced').required(),
  executorRenounced: Joi.object({
    optionType: Joi.boolean(),
    executorNames: Joi.array().items(Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
    })),
  }).required(),
  stateOfValue: Joi.object({
    written: Joi.string().required(),
    numerical: Joi.number().required(),
  }).required(),
});

export const affidavitOfAttestingSchema = Joi.object({
  Type: Joi.string().valid('AffidavitOfAttesting').required(),
  affidavitOfAttesting: Joi.object({
    nameOfWitness: Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
    }).required(),
    address: Joi.object({
      addressLine1: Joi.string().required(),
      island: Joi.string().allow(null, ''),
      city: Joi.string().required(),
      country: Joi.string().required(),
    }).required(),
    occupation: Joi.string().required(),
    affiantGender: Joi.string().valid('Male', 'Female').required(),
    documentAffiantWitness: Joi.string().required(),
    dateOfWill: Joi.date().required(),
    OtherNameOfWitness: Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
    }).required(),
  }).required(),
});


export const validationForm = (data) => {
  let schema;
  if (data.Type === 'Petition') {
    schema = petitionSchema;
  } else if (data.Type === 'OathOfExecutor') {
    schema = oathOfExecutorSchema;
  } else if (data.Type === 'ExecutorRenounced') {
    schema = executorRenouncedSchema;
  } else if (data.Type === 'AffidavitOfAttesting') {
    schema = affidavitOfAttestingSchema;
  } else {
    return { error: { details: [{ message: 'Invalid Type' }] } };
  }

  return schema.validate(data);
};

<<<<<<< HEAD
module.exports = validationForm;
=======


>>>>>>> khosa-dev
