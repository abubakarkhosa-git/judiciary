import mongoose from "mongoose";

// Define sub-schema for Address
const addressSchema = new mongoose.Schema({
  addressLine1: { type: String },
  island: { type: String },
  city: { type: String },
  country: { type: String },
});

// Define sub-schema for Executor Notice
const executorNoticeSchema = new mongoose.Schema({
  nameOfExecutor: {
    firstName: { type: String },
    lastName: { type: String },
  },
  noticeDate: Date,
});

// Define sub-schema for Feedback
const feedbackSchema = new mongoose.Schema({
  title: { type: String },
  description: { type: String },
});

// Define main form schema
const formSchema = new mongoose.Schema({
  formType: { type: String },
  probateRegistry: { type: String },

  petition: {
    firstName: { type: String },
    lastName: { type: String },
    deceasedGender: {
      type: String,
      enum: ["Male", "Female"],
    },
    deceasedAddress: addressSchema,
    natureOfGrant: {
      type: Number,
      enum: [0, 1, 2, 3],
    },
    feedback: feedbackSchema,
  },

  oathOfExecutor: {
    noOfApplicant: {
      type: Number,
      max: 4,
    },
    applicants: [
      {
        firstName: { type: String },
        lastName: { type: String },
        address: addressSchema,
        occupation: { type: String },
      },
    ],
    //codicil
    codicil: Boolean,
    deathOfDeceased: Date,
    placeOfDeath: addressSchema,
    deceasedDomicile: {
      city: { type: String },
      country: { type: String },
    },
    deceasedProperty: {
      type: Boolean,
      descriptionOfProperty: { type: String },
    },
    chooseOption: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
    },
    noticeToExecutor: {
      type: Boolean,
      numberOfExecutorsNotified: {
        type: Number,
        executorDetails: [executorNoticeSchema],
      },
    },
    executorDied: {
      type: Boolean,
      default: false,
    },
    noOfExecutorDied: {
      type: Number,
      max: 4,
    },
    detailsOfExecutorDied: [
      {
        nameOfExecutor: {
          firstName: { type: String },
          lastName: { type: String },
        },
      },
    ],

    executorRenounced: {
      isExecutorRenounced: Boolean,
      numberOfexecutorRenounced: { type: Number },
      executorNames: [
        {
          firstName: { type: String },
          lastName: { type: String },
        },
      ],
    },
    valueOfPersonalDetail: {
      written: { type: String },
      numerical: Number,
    },
    feedback: feedbackSchema,
  },

  affidavitOfAttesting: {
    nameOfWitness: {
      firstName: { type: String },
      lastName: { type: String },
    },
    address: addressSchema,
    occupation: { type: String },
    affiantGender: {
      type: String,
      enum: ["Male", "Female"],
    },
    documentAffiantWitness: String,
    dateOfWill: Date,
    OtherNameOfWitness: {
      firstName: { type: String },
      lastName: { type: String },
    },
    feedback: feedbackSchema,
  },

  uploadDoc: [
    {
      upload: { type: String },
      feedback: feedbackSchema,
    },
  ],

  isDisable: {
    type: Boolean,
    default: false,
  },
  formStatus: {
    type: String,
    enum: ["Draft", "Approved", "Rejected"],
    default: "Draft",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Reference to your User model if applicable
    required: true,
  },
});

const Form = mongoose.model("Form", formSchema);

export default Form;
