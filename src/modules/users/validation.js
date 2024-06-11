import Joi from 'joi'
import { MESSEGES } from '../../constants/index.js'
export const validateSignUpInputs = (data) => {
  const Schema = Joi.object({
    fullName: Joi.string().required().messages({
      'string.empty': MESSEGES.FUll_NAME_INVALID,
    }),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(30).required(),
    confirmPassword: Joi.string().min(8).max(30).required()
      .valid(Joi.ref('password'))
      .messages({ 'any.only': MESSEGES.PASSWORD_MISMATCH })
    ,
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

// ******************************************Validate UserSchema**************************************************-----------
export const validateCompleteProfile = (data) => {
  // Joi Schema for Personal ID Info
  const personalIdInfoSchema = Joi.object({

    userId: Joi.string().required().messages({
      'any.required': 'User ID is required.',
      'string.empty': 'User ID cannot be empty.'
    }),
    personalIdInfo:Joi.object({
      jobTitle: Joi.string().required().messages({
        'any.required': 'Job title is required.',
        'string.empty': 'Job title cannot be empty.'
      }),
      shortJobTitle: Joi.string().required().messages({
        'any.required': 'Short job title is required.',
        'string.empty': 'Short job title cannot be empty.'
      }),
      businessPhone: Joi.number().required().messages({
        'any.required': 'Business phone number is required.',
        'string.empty': 'Business phone number cannot be empty.'
      }),
      nationality: Joi.string().required().messages({
        'any.required': 'Nationality is required.',
        'string.empty': 'Nationality cannot be empty.'
      }),
      personalIdType: Joi.string().valid('Passport', 'Driver', 'National', 'Social Security').required().messages({
        'any.required': 'Personal ID type is required.',
        'string.empty': 'Personal ID type cannot be empty.',
        'any.only': 'Invalid personal ID type.'
      }),
      personalIdNumber: Joi.number().required().messages({
        'any.required': 'Personal ID number is required.',
        'string.empty': 'Personal ID number cannot be empty.'
      }),
      uploadIdDocs: Joi.string().required().messages({
        'any.required': 'Upload ID documents is required.',
        'string.empty': 'Upload ID documents cannot be empty.'
      }),
      voterId: Joi.string().required().messages({
        'any.required': 'Voter ID is required.',
        'string.empty': 'Voter ID cannot be empty.'
      }),}),
    addresses: Joi.array().items(Joi.object({
      addressLine1: Joi.string().required().messages({
        'any.required': 'Address line 1 is required.',
        'string.empty': 'Address line 1 cannot be empty.'
      }),
      island: Joi.string().valid('Abaco', 'Acklins', 'Andros', 'Berry Islands', 'Cat Island').required().messages({
        'any.required': 'Island is required for the address.',
        'string.empty': 'Island cannot be empty.',
        'any.only': 'Invalid island name.'
      }),
      city: Joi.string().required().messages({
        'any.required': 'City is required for the address.',
        'string.empty': 'City cannot be empty.'
      }),
      postalCode: Joi.number().required().messages({
        'any.required': 'Postal code is required for the address.',
        'string.empty': 'Postal code cannot be empty.'
      }),
      country: Joi.string().valid('The Bahamas', 'Afghanistan', 'Armenia', 'Belize', 'Bangladesh').required().messages({
        'any.required': 'Country is required for the address.',
        'string.empty': 'Country cannot be empty.',
        'any.only': 'Invalid country name.'
      }),
      addressType: Joi.string().valid('Mailing', 'Office', 'Billing').required().messages({
        'any.required': 'Address type is required.',
        'string.empty': 'Address type cannot be empty.',
        'any.only': 'Invalid address type.'
      })
    })).required().messages({
      'any.required': 'Addresses array is required.',
      'array.base': 'Addresses must be an array.',
      'array.empty': 'Addresses array cannot be empty.'
    })
  });

  // Validate data against schema
  const result = personalIdInfoSchema.validate(data);

  // Return validation result
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message
  };
};

export const validateUserInputs = (data) => {
  const addressSchema = Joi.object({
    addressLine1: Joi.string().required(),
    island: Joi.string().valid("Abaco", "Acklins", "Andros", "Berry Islands", "Cat Island").required(),
    city: Joi.string().required(),
    postalCode: Joi.number().required(),
    country: Joi.string().valid("The Bahamas", "Afghanistan", "Armenia", "Belize", "Bangladesh").required(),
    addressType: Joi.string().valid("Mailing", "Office", "Billing").required(),
  });
  
  // Personal ID info schema validation
  const personalIdInfoSchema = Joi.object({
    jobTitle: Joi.string().required(),
    shortJobTitle: Joi.string().required(),
    businessPhone: Joi.number().required(),
    nationality: Joi.string().required(),
    personalIdType: Joi.string().valid("Passport", "Driver", "National", "Social Security").required(),
    personalIdNumber: Joi.number().required(),
    uploadIdDocs: Joi.string().required(),
    voterId: Joi.string().required(),
  });


const documentSchema = Joi.object({
  name: Joi.string().required(),
  format: Joi.string().required(),
  url: Joi.string().uri().required(),
});
// Joi Schema for User
const userSchema = Joi.object({
  firstName: Joi.string().messages({
    'any.required': 'First name is required. Please provide your first name.'
  }),
  lastName: Joi.string().required().messages({
    'any.required': 'Last name is required. Please provide your last name.'
  }),
  emailAddress: Joi.string().email().required().messages({
    'string.email': 'Email must be a valid email address.',
    'any.required': 'Email is required. Please provide your Email.'
  }),
  gender: Joi.string().valid('Male', 'Female', 'Non-Binary', 'Other').required().messages({
    'any.required': 'Gender is required. Please select your gender.'
  }),
  mobilePhone: Joi.number().required().integer().min(10000000).max(99999999999999999999).messages({
    'any.required': 'Mobile phone number is required. Please provide your mobile phone number.',
    'number.base': 'Mobile phone number must be a number type.',
    'number.integer': 'Mobile phone number must be an integer.',
    'number.min': 'Mobile phone number must be at least 8 digits long.',
    'number.max': 'Mobile phone number cannot be longer than 20 digits.'
  }),
  birthDate: Joi.string().required().messages({
    'any.required': 'Birth date is required. Please provide your birth date.'
  }),
  password: Joi.string().required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\W).*$'))
    .messages({
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one special character.'
    }),
  confirmPassword: Joi.string().required().valid(Joi.ref('password')).messages({
    'any.only': 'Passwords do not match.'
  }),
  emailAddressOTP: Joi.string().allow(null),
  smsOTP: Joi.string().allow(null),
  otpExpires: Joi.date().allow(null),
  userType: Joi.string().valid('Individual', 'Institution').required().messages({
    'any.required': 'User type is required. Please select your user type.',
    'any.only': 'Invalid user type selected.'
  }),
  // **********
  emailVerificationToken: Joi.string().allow(null).allow(''), // Can be null or an empty string if not verified yet
  emailVerified: Joi.boolean().default(false), // Ensure it's always a boolean
  accountStatus: Joi.string().default('PendingVerification') ,
    resetPasswordToken: Joi.string(),
    resetPasswordExpires: Joi.date(),
    // *************
  personalIdInfo: personalIdInfoSchema,
  addresses: Joi.array().items(addressSchema),
  documents: Joi.array().items(documentSchema),
  institutionDetails: Joi.any().allow(null),
  institutionCode: Joi.string().allow(null)
});

  const result = userSchema.validate(data);
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message
  };
};
export const validateInstitutionInputs = (data) => {
  // Joi Schema for Institution Detail
const institutionDetailSchema = Joi.object({
  userId: Joi.string().required(), // You might want to validate ObjectId format here
  institutionCode: Joi.string().required(),
  userType: Joi.string().valid('Institution').required(),
});
  const result = institutionDetailSchema.validate(data);
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message
  };}
// *******************************************VERIFY SMS*****************************************************
  export const validateSmsOTP = (data) => {
    
    const schema = Joi.object({
      userId: Joi.string().required().messages({
        'any.required': 'User ID is required',
        'string.empty': 'User ID cannot be empty',
      }),
      smsOTP: Joi.string().required().messages({
        'any.required': 'SMS OTP is required',
        'string.empty': 'SMS OTP cannot be empty',
      }),
    });
   const result = schema.validate(data);
    return {
      error: result.error,
      msg: result.error ? result.error.details[0].message : undefined
    };
};
// *******************************************VERIFY EMAIL*****************************************************
export const validateEmailOTP = (data) => {

  const schema = Joi.object({
    userId: Joi.string().required()
      .messages({
        'any.required': 'User ID is required',
        'string.empty': 'User ID cannot be empty',
        'string.objectId': 'User ID must be a valid ObjectId'
      }),
    emailAddressOTP: Joi.string().required()
      .messages({
        'any.required': 'Email Address OTP is required',
        'string.empty': 'Email Address OTP cannot be empty',
      }),
  });

  const result = schema.validate(data);
  return {
    error: result.error,
    msg: result.error ? result.error.details[0].message : undefined
  };
};
// *********************************************RESEND EMAIL****************************************************************
  export const validateEmail= (data) => {
    const Schema = Joi.object({
      emailAddress: Joi.string().email().required().messages({
        'string.email': 'Email must be a valid email address.',
        'any.required': 'Email is required. Please provide your Email.'
      }),
    })
  
    const result = Schema.validate(data)
    return {
      error: result?.error,
      msg: result?.error?.details[0]?.message,
    }
  }
// *********************************************ReSEND SMS****************************************************************
  export const validateSMSsend = (data) => {
    const Schema = Joi.object({
      mobilePhone: Joi.string().required(),
    })
  
    const result = Schema.validate(data)
    return {
      error: result?.error,
      msg: result?.error?.details[0]?.message,
    }
  }


export const validateVerifysend = (data) => {
  const Schema = Joi.object({
    token: Joi.string().required(), // Adjust validation rules as needed
  });

  const result = Schema.validate(data);
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  };
};

// Define the validation function
export const validateResetToken = (data) => {
  const Schema = Joi.object({
    token: Joi.string().required(),         // Adjust validation rules as needed
    newPassword: Joi.string().required(),   // Adjust validation rules as needed
  });

  const result = Schema.validate(data);
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  };
};
// .............................************************************************...................................
export const validateSignInInputs = (data) => {
  const Schema = Joi.object({
    emailAddress: Joi.string().required(),
    password: Joi.string().min(8).max(30).required(),
  });


  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }

}
export const validateForgotPassword = (data) => {
  const Schema = Joi.object({
    username: Joi.string().required(),
  });

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}


export const validateResetPassword = (data) => {
  const Schema = Joi.object({
    token: Joi.string().required(),
    password: Joi.string().min(8).max(30).required(),
    confirmPassword: Joi.string().min(8).max(30).required()
      .valid(Joi.ref('password'))
      .messages({ 'any.only': MESSEGES.PASSWORD_MISMATCH })
    ,
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateUpdatePassword = (data) => {
  const Schema = Joi.object({
    newPassword: Joi.string()
      .length(5)
      .pattern(/^[0-9]{5,}$/)
      .required()
      .messages({ 'string.pattern.base': MESSEGES.PASSWORD_INVALID }),

    confirmPassword: Joi.string()
      .length(5)
      .pattern(/^[0-9]{5,}$/)
      .valid(Joi.ref('newPassword'))
      .required()
      .messages({ 'any.only': MESSEGES.PASSWORD_MISMATCH }),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

const MESSAGES = {
  PASSWORD_MISMATCH: "New password cannot be the same as the old password.",
};

const validatePasswordChange = (value, helpers) => {
  if (value === helpers.state.ancestors[0].password) {
    return helpers.error('any.invalid');
  }
  return value;
};

export const validateChangePassword = (data) => {
  const Schema = Joi.object({
    password: Joi.string().min(8).max(30).required(),
    newPassword: Joi.string().min(8).max(30).required().custom(validatePasswordChange),
    confirmPassword: Joi.string().min(8).max(30).required()
      .valid(Joi.ref('newPassword'))
      .messages({ 'any.only': MESSEGES.PASSWORD_MISMATCH })
    ,
  }).messages({ 'any.invalid': MESSAGES.PASSWORD_MISMATCH });

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}


// export const validateResetToken = (data) => {
//   const Schema = Joi.object({
//     refreshToken: Joi.string().required(),
//   })

//   const result = Schema.validate(data)
//   return {
//     error: result?.error,
//     msg: result?.error?.details[0]?.message,
//   }
// }
export const validateCheckoutSession = (data) => {
  const Schema = Joi.object({
    lookupKey: Joi.string().required(),
  })
  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validatePortalSession = (data) => {
  const Schema = Joi.object({
    customerId: Joi.string().required(),
  })
  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateResendEmailVerify = (data) => {
  const Schema = Joi.object({
    customerId: Joi.string().required(),
  })
  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateCreateOrder = (data) => {
  const Schema = Joi.object({
    sessionId: Joi.string().required(),
  })
  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateSubscription = (data) => {
  const Schema = Joi.object({
    billingCycleStartDate: Joi.number().required(),
    billingCycleEndDate: Joi.number().required(),
    stripeSubscriptionId: Joi.string().required(),
    planId: Joi.string().required(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateTeamSignUp = (data) => {
  const Schema = Joi.object({
    fullName: Joi.string().optional().messages({
      'string.empty': MESSEGES.FUll_NAME_INVALID,
    }),
    email: Joi.string().email().optional(),
    role: Joi.string().optional()
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateDeleteUserRole = (data) => {
  const Schema = Joi.object({
    role: Joi.string().required()
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}
export const validateCompanyUserStatus = (data) => {
  const Schema = Joi.object({
    email: Joi.string().email().required(),
    status: Joi.boolean().required(),

  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateUpdateUserRole = (data) => {
  const Schema = Joi.object({
    fullName: Joi.string().optional().messages({
      'string.empty': MESSEGES.FUll_NAME_INVALID,
    }),
    email: Joi.string().email().required(),
    role: Joi.string().optional()
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}
export const validateDeleteCompanyUser = (data) => {
  const Schema = Joi.object({
    userId: Joi.string().required(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateEmailVerificationResend = (data) => {
  const Schema = Joi.object({
    email: Joi.string().required(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateEmailResend = (data) => {
  const Schema = Joi.object({
    email: Joi.string().required(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}

export const validateStripeCustomerUpdate = (data) => {
  const Schema = Joi.object({
    address1: Joi.string().allow('').optional(),
    address2: Joi.string().allow('').optional(),
    city: Joi.string().allow('').optional(),
    postalCode: Joi.string().allow('').optional(),
    country: Joi.string().allow('').optional(),
    state: Joi.string().allow('').optional(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}
