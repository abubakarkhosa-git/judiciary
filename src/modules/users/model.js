// import bcrypt from 'bcrypt'
// import mongoose from 'mongoose'
// import { config } from '../../config/index.js'
// import { apiError } from '../../utils/index.js'

// export const userSchema = mongoose.Schema(
//   {
//     fullName: {
//       type: String,
//       required: true,
//       trim: true,
//       minlength: 2,
//       maxlength: 50,
//     },
//     username: {
//       type: String,
//       required: true,
//       unique: true
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 8
//     },
//     companyId: {
//       type: mongoose.Types.ObjectId,
//       ref: 'Company',
//       default: null
//     },
//     roleId:
//     {
//       type: mongoose.Types.ObjectId,
//       ref: 'Roles',
//       default: null
//     }
//     ,
//     accountVerificationMethods: {
//       isEmailVerified: {
//         type: Boolean,
//         default: false
//       },
//       isPhoneVerified: {
//         type: Boolean,
//         default: false
//       }
//     },
//     accountType: {
//       type: String,
//       enum: ["user", "owner"],
//       default: "owner",
//       lowercase: true
//     },
//     isAccountEnable: {
//       type: Boolean,
//       default: true
//     },
//     resetToken: { type: String, default: "" },
//     resetTokenExpiry: { type: Date, default: null },
//     accessSharedBy: {
//       type: [{
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'User'
//       }],
//       default: []
//     }
//   },
//   { timestamps: true },
// )

// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) {
//     return next();
//   }
//   try {
//     const hashedPassword = await bcrypt.hash(this.password, 10);
//     this.password = hashedPassword;
//     next();
//   } catch (error) {
//     return next(error);
//   }
// });


// userSchema.pre('findOneAndUpdate', async function () {
//   try {

//     if (!this.getUpdate().password) return;
//     const salt = await bcrypt.genSalt(config.saltWorkFactor);
//     this.getUpdate().password = await bcrypt.hash(
//       this.getUpdate().password,
//       salt
//     );
//   } catch (error) {
//     throw apiError.internal(error, 'pre findOneAndUpdate hook');
//   }
// });

// userSchema.methods.checkPassword = async function (password) {
//   try {
//     const same = await bcrypt.compare(password, this.password);
//     return same;
//   } catch (error) {
//     console.log(error, '')
//     throw apiError.internal(error, 'checkPassword');
//   }
// };

// export const UserModel = mongoose.model('User', userSchema);

const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  addressLine1: {
    type: String,
    required: true
  },
  island: {
    type: String,
    required: true,
    enum: ['Abaco', 'Acklins', 'Andros', 'Berry Islands','Cat Island'] // Replace with actual island options
  },
  city: {
    type: String,
    required: true
  },
  postalCode: {
    type: Number,
    required: true
  },
  country: {
    type: String,
    required: true,
    enum: ['The Bahamas', 'Afghanistan', 'Armenia', 'Belize', 'Bangladesh'] },
  addressType: {
    type: String,
    required: true,
    enum: ['Mailing', 'Office', 'Billing']
  }
});

const personalIdInfoSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    required: true
  },
  shortJobTitle: {
    type: String,
    required: true
  },
  businessPhone: {
    type: Number,
    required: true
  },
  nationality: {
    type: String,
    required: true
  },
  personalIdType: {
    type: String,
    required: true,
    enum: ['Passport', 'Driver', 'National', 'Social Security'] // The four options for the dropdown
  },
  personalIdNumber: {
    type: Number,
    required: true
  },
  uploadIdDocs: {
    type: String,
    required: true
  },
  voterId: {
    type: String,
    required: true
  }
});


// Password validation function
const passwordValidator = (password) => {
  // Regular expression to check for at least one uppercase letter, one lowercase letter, and one special character
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).*$/;
  return regex.test(password);
};


const documentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
    format: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    }
});
  // Other fields specific to documents...

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  emailAddress: {
    type: String,
    required: true,
    unique: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Non-Binary', 'Other'],
    required: true
  },
  mobilePhone: Number,
  birthDate: String,
  password: {
    type: String,
    required: true,
    validate: {
      validator: passwordValidator,
      message: 'Password must contain at least one uppercase letter, one lowercase letter, and one special character.'
    }
  },
  // confirmPassword: {
  //   type: String,
  //   required: true
  // },
  emailAddressOTP: {
    type: String,
    required: true
  },
  smsOTP: {
    type: String,
    required: true
  },
  otpExpires: {
    type: Date,
    required: true
  },
  userType: {
    type: String,
    required: true,
    enum: ['Individual', 'Institution']
   
  },
  personalIdInfo: personalIdInfoSchema,
  addresses: [addressSchema],
  documents: [documentSchema], // Array of document objects
  
  institution: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Institution',
    default: null
  }
});
// Institution Schema
const institutionSchema = new mongoose.Schema({
  ...userSchema.obj,
  individuals: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }] // Array of individual user references
});

const User = mongoose.model('User', userSchema);
const Institution = mongoose.model('Institution', institutionSchema);

// const User = mongoose.model('User', userSchema);

module.exports = {User,Institution};
