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



const userSchema = new mongoose.Schema({

  firstName: { type: String, required: true },
  lastName: { type: String },
  emailAddress: { type: String, required: true, unique: true },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true,
  },
  mobilePhone: { type: Number, required: true },
  birthDate: { type: Date, required: true },
  password: {
    type: String,
    required: true,
   },
  emailAddressOTP: { type: String },
  smsOTP: { type: String },
  otpExpires: { type: Date },
  userType: {
    type: String,
    required: true,
    enum: ["Individual", "Institution"],
  },

  emailVerificationToken: { type: String },
  emailVerificationTokenExpiry:{type:String},
  
  emailVerified: { type: Boolean, default: false },
  accountStatus: { type: String, enum: ['PendingVerification', 'Active', 'Suspended'], default: 'PendingVerification' },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },

  personalIdInfo: personalIdInfoSchema,
  addresses: [addressSchema],
 
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }
});


export const UserModel = mongoose.model("User", userSchema);
