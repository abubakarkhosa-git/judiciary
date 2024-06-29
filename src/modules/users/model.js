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
import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  addressLine1: { type: String, required: true },
  island: {
    type: String,
    required: true,
    enum: ["Abaco", "Acklins", "Andros", "Berry Islands", "Cat Island"],
  },
  city: { type: String, required: true },
  postalCode: { type: Number, required: true },
  country: {
    type: String,
    required: true,
    enum: ["The Bahamas", "Afghanistan", "Armenia", "Belize", "Bangladesh"],
  },
  addressType: {
    type: String,
    required: true,
    enum: ["Mailing", "Office", "Billing"],
  },
});

const personalIdInfoSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    required: true,
  },
  shortJobTitle: { type: String },
  businessPhone: { type: Number, required: true },
  nationality: { type: String, required: true },
  personalIdType: {
    type: String,
    required: true,
    enum: ["Passport", "Driver", "National", "Social Security"],
  },
  personalIdNumber: { type: Number, required: true },
  uploadIdDocs: { type: String, required: true },
  voterId: { type: String, required: true },
});

const passwordValidator = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).*$/;
  return regex.test(password);
};

const documentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  format: { type: String, required: true },
  url: { type: String, required: true },
});

const userSchema = new mongoose.Schema({

  firstName: { type: String, required: true },
  lastName: { type: String },
  emailAddress: { type: String, required: true, unique: true },
  gender: {
    type: String,
    enum: ["Male", "Female", "Non-Binary", "Other"],
    required: true,
  },
  mobilePhone: { type: Number, required: true },
  birthDate: { type: String, required: true },
  password: {
    type: String,
    required: true,
    validate: {
      validator: passwordValidator,
      message:
        "Password must contain at least one uppercase letter, one lowercase letter, and one special character.",
    },
  },
  emailAddressOTP: { type: String },
  smsOTP: { type: String },
  otpExpires: { type: Date },
  userType: {
    type: String,
    required: true,
    enum: ["Individual", "Institution"],
  },
  // ***********************************************
  emailVerificationToken: { type: String },
  emailVerificationTokenExpiry:{type:String},
  
  emailVerified: { type: Boolean, default: false },
  accountStatus: { type: String, enum: ['PendingVerification', 'Active', 'Suspended'], default: 'PendingVerification' },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
  // ***********************************************
  personalIdInfo: personalIdInfoSchema,
  addresses: [addressSchema],
  documents: [documentSchema],
  // institutionDetails: { type: mongoose.Schema.Types.Mixed, default: null },
  // institutionCode: { type: String }, // Add institution code
  
  // Different Roles for the User:-
  role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User"
  }
});

// const institutionDetailSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   institutionCode: { type: String, required: true, unique: true },
//   userType: {
//     type: String,
//     required: true,
//     enum: ["Institution"],
//   },
// });

export const UserModel = mongoose.model("User", userSchema);
// export const InstitutionDetail = mongoose.model(
//   "InstitutionDetail",
//   institutionDetailSchema
// );
