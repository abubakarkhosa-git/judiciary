const Joi = require('joi');


const executorNoticeSchema = Joi.object({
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




const commonSchema = Joi.object({
  formType: Joi.string().required(),
  probateRegistry: Joi.string().required(),
});

const petitionSchema = commonSchema.keys({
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

const oathOfExecutorSchema = Joi.object({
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
const executorRenouncedSchema = Joi.object({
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

const affidavitOfAttestingSchema = Joi.object({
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


const validationForm = (data) => {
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

module.exports = validationForm;













// const Joi = require('joi');

// const addressSchema = Joi.object({
//     addressLine1: Joi.string().required(),
//     island: Joi.string(),
//     city: Joi.string().required(),
//     country: Joi.string().required(),
//   });
// const executorNoticeSchema = Joi.object({
//     nameOfExecutor: Joi.object({
//       firstName: Joi.string().required(),
//       lastName: Joi.string().required(),
//     }),
//     noticeDate: Joi.date().required(),
//     executorDied: Joi.boolean().default(false),
//     detailsOfExecutorDied: Joi.array().items(Joi.object({
//       nameOfExecutor: Joi.object({
//         firstName: Joi.string().required(),
//         lastName: Joi.string().required(),
//       }),
//     })),
//   });
// const formSchema = Joi.object({
//     formType: Joi.string(),
//     probateRegistry: Joi.string(),
  
//     firstName: Joi.string(),
//     lastName: Joi.string(),
//     deceasedGender: Joi.string().valid('Male', 'Female'),
//     deceasedAddress: addressSchema,
//     natureOfGrant: Joi.number().valid(0, 1, 2, 3),
  
//     noOfApplicant: Joi.number().max(4).required(),
//     applicants: Joi.array().items(Joi.object({
//       firstName: Joi.string().required(),
//       lastName: Joi.string().required(),
//       address: addressSchema.required(),
//       occupation: Joi.string().required(),
//       codicil: Joi.boolean().required(),
//       deathOfDeceased: Joi.date().required(),
//       placeOfDeath: addressSchema.required(),
//       deceasedDomicile: Joi.object({
//         city: Joi.string().required(),
//         country: Joi.string().required(),
//       }),
//       deceasedProperty: Joi.string(),
//       descriptionOfProperty: Joi.string(),
//       noticeToExecutor: Joi.boolean(),
//       numberOfExecutorsNotified:   Joi.number().required(),
//       executorDetails: Joi.array().items(executorNoticeSchema),
//     })),
  
//     executorRenounced: Joi.object({
//       optionType: Joi.boolean().required(),
//       executorNames: Joi.array().items(Joi.object({
//           firstName: Joi.string().required(),
//           lastName: Joi.string().required()
//       })).required()
//   }),
  
//     stateOfValue: Joi.object({
//       written: Joi.string(),
//       numerical: Joi.number(),
//     }),
  
//     affidavitOfAttesting: Joi.object({
//       nameOfWitness: Joi.object({
//         firstName: Joi.string().required(),
//         lastName: Joi.string().required(),
//       }),
//       address: addressSchema.required(),
//       occupation: Joi.string().required(),
//       affiantGender: Joi.string().valid('Male', 'Female').required(),
//       documentAffiantWitness: Joi.string().required(),
//       dateOfWill: Joi.date().required(),
//       OtherNameOfWitness: Joi.object({
//         firstName: Joi.string().required(),
//         lastName: Joi.string().required(),
//       }),
//     }),
  
//     // uploadDoc: Joi.string().required(),
//     isDisable: Joi.boolean().default(false)
//   });
  
//   module.exports=formSchema
//   function validationForm(data) {
//     const { error, value } = formSchema.validate(data, { abortEarly: false });
//     return { error, value };
// }

// module.exports = { validationForm };

  

