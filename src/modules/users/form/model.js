import mongoose from 'mongoose';

// Define sub-schema for Address
const addressSchema = new mongoose.Schema({
  addressLine1: String,
  island: String,
  city: String,
  country: String,
});

// Define sub-schema for Executor Notice
const executorNoticeSchema = new mongoose.Schema({
  nameOfExecutor: {
    firstName: String,
    lastName: String,
  },
  noticeDate: Date,
  executorDied: {
    type: Boolean,
    default: false,
  },
  detailsOfExecutorDied: [{
    nameOfExecutor: {
      firstName: String,
      lastName: String,
    }
  }]
});

// Define sub-schema for Feedback
const feedbackSchema = new mongoose.Schema({
  title: String,
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Define main form schema
const formSchema = new mongoose.Schema({
 
  formType: String,
  probateRegistry: String,

  petition: {
    firstName: String,
    lastName: String,
    deceasedGender: {
      type: String,
      enum: ['Male', 'Female'],
    },
    deceasedAddress: addressSchema,
    natureOfGrant: {
      type: Number,
      enum: [0, 1, 2, 3],
    },
    feedback: [feedbackSchema],
  },

  oathOfExecutor: {
    noOfApplicant: {
      type: Number,
      max: 4,
    },
    applicants: [{
      firstName: String,
      lastName: String,
      address: addressSchema,
      occupation: String,
      codicil: Boolean,
      deathOfDeceased: Date,
      placeOfDeath: addressSchema,
      deceasedDomicile: {
        city: String,
        country: String,
      },
      deceasedProperty: {
        type: Boolean,
        descriptionOfProperty: String,
      },
      chooseOption: {
        type: Number,
        enum: [0, 1, 2, 3, 4],
      },
      noticeToExecutor: {
        type: Boolean,
        numberOfExecutorsNotified: {
          type: Number,
          executorDetails: [executorNoticeSchema],
        }
      }
    }],
    executorRenounced: {
      type: Boolean,
      numberOfexecutorRenounced: { type: Number },
      executorNames: [{
        firstName: String,
        lastName: String,
      }],
    },
    valueOfPersonalDetail: {
      written: String,
      numerical: Number,
    },
    feedback: [feedbackSchema],
  },

  affidavitOfAttesting: {
    nameOfWitness: {
      firstName: String,
      lastName: String,
    },
    address: addressSchema,
    occupation: String,
    affiantGender: {
      type: String,
      enum: ['Male', 'Female'],
    },
    documentAffiantWitness: String,
    dateOfWill: Date,
    OtherNameOfWitness: {
      firstName: String,
      lastName: String,
    },
    feedback: [feedbackSchema],
  },

  uploadDoc: {
  
    uploadDoc:{type:String},
    feedback: [feedbackSchema],
  },
  formStatus: {
    type: String,
    enum: ['Unknown', 'Approved', 'Rejected'],
    default: 'Unknown'
  },
  createdAt:{
    type: Date,
       default: Date.now
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Assuming 'User' is your user model
    required: true,
  },
});

const Form = mongoose.model('Form', formSchema);


export default Form;