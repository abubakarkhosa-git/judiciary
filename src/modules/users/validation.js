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

// Validate UserSchema-------------------------------------
export const validateUserInputs = (data) => {
  // Joi Schema for Address
const addressSchema = Joi.object({
  addressLine1: Joi.string().required(),
  island: Joi.string().valid('Abaco', 'Acklins', 'Andros', 'Berry Islands', 'Cat Island').required(),
  city: Joi.string().required(),
  postalCode: Joi.number().required(),
  country: Joi.string().valid('The Bahamas', 'Afghanistan', 'Armenia', 'Belize', 'Bangladesh').required(),
  addressType: Joi.string().valid('Mailing', 'Office', 'Billing').required()
});

// Joi Schema for Personal ID Info
const personalIdInfoSchema = Joi.object({
  jobTitle: Joi.string().required(),
  shortJobTitle: Joi.string().required(),
  businessPhone: Joi.number().required(),
  nationality: Joi.string().required(),
  personalIdType: Joi.string().valid('Passport', 'Driver', 'National', 'Social Security').required(),
  personalIdNumber: Joi.number().required(),
  uploadIdDocs: Joi.string().required(),
  voterId: Joi.string().required()
});

// Joi Schema for Document
const documentSchema = Joi.object({
  name: Joi.string().required(),
  format: Joi.string().required(),
  url: Joi.string().required()
});

// Joi Schema for User
const userSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  emailAddress: Joi.string().email().required(),
  gender: Joi.string().valid('Male', 'Female', 'Non-Binary', 'Other').required(),
  mobilePhone: Joi.number().required(),
  birthDate: Joi.string().required(),
  password: Joi.string().required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\W).*$'))
    .messages({
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one special character.'
    }),
  confirmPassword: Joi.string().required().valid(Joi.ref('password')).messages({ 'any.only': 'Passwords do not match' }),
  emailAddressOTP: Joi.string().allow(null),
  smsOTP: Joi.string().allow(null),
  otpExpires: Joi.date().allow(null),
  userType: Joi.string().valid('Individual', 'Institution').required(),
  personalIdInfo: personalIdInfoSchema,
  addresses: Joi.array().items(addressSchema).unique((a, b) => a.addressType === b.addressType)
    .messages({
      'array.unique': 'Duplicate addressType values found'
    }),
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
  export const validateEmailsend = (data) => {
    const Schema = Joi.object({
      emailAddress: Joi.string().required(),
    })
  
    const result = Schema.validate(data)
    return {
      error: result?.error,
      msg: result?.error?.details[0]?.message,
    }
  }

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
// ................................................................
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


export const validateResetToken = (data) => {
  const Schema = Joi.object({
    refreshToken: Joi.string().required(),
  })

  const result = Schema.validate(data)
  return {
    error: result?.error,
    msg: result?.error?.details[0]?.message,
  }
}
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
