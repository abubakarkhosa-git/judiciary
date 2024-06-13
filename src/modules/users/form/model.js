const mongoose = require('mongoose');


const addressSchema = new mongoose.Schema({
  addressLine1: { type: String, required: true },
  island: String,
  city: { type: String, required: true },
  country: { type: String, required: true },
});


const executorNoticeSchema = new mongoose.Schema({
  nameOfExecutor: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
  },
  noticeDate: { type: Date, required: true },
  executorDied: {
    type: Boolean,
    default: false,
  },
  detailsOfExecutorDied: [{
    nameOfExecutor: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
    },
  }],
});


const formSchema = new mongoose.Schema({

  formType: { type: String, 
    required: true
 },
  probateRegistry: { type: String, 
    required: true
 },

  // THE PETITION
  firstName: { type: String,
     required: true
     },
  lastName: { type: String, 
    required: true
 },
  deceasedGender: {
    type: String,
    enum: ['Male', 'Female'],
    required: true,
  },
  deceasedAddress: { type: addressSchema, 
    required: true
 },
  natureOfGrant: {
    type: Number,
    enum: [0, 1, 2, 3], 
    required: true,
  },

  // OATH OF AN EXECUTOR
  noOfApplicant: {
    type: Number,
    max: 4,
    required: true,
  },
  applicants: [{
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    address: { type: addressSchema, required: true },
    occupation: { type: String, required: true },
    codicil: { type: Boolean, required: true },
    deathOfDeceased: { type: Date, required: true },
    placeOfDeath: { type: addressSchema, required: true },
    deceasedDomicile: {
      city: { type: String, required: true },
      country: { type: String, required: true },
    },
    deceasedProperty: {
      type: String,},
      descriptionOfProperty: {
        type: String
      },
    noticeToExecutor: {
      type: Boolean, },
      numberOfExecutorsNotified: {
        type: Number,
        executorDetails: [executorNoticeSchema],
      },
   
  }],

  // EXECUTOR RENOUNCED
  executorRenounced: {
    optionType: Boolean,
    executorNames: [{
      firstName: { type: String, 
        required: true
     },
      lastName: { type: String,
         required: true
     },
    }],
  },
  stateOfValue: {
    written: { type: String,
         required: true 
        },
    numerical: { type: Number,
         required: true 
        },
  },

  // AFFIDAVIT OF ATTESTING
  affidavitOfAttesting: {
    nameOfWitness: {
      firstName: { type: String,
         required: true
         },
      lastName: { type: String,
         required: true 
        },
    },
    address: { type: addressSchema, required: true },
    occupation: { type: String,
        required: true
         },
    affiantGender: {
      type: String,
      enum: ['Male', 'Female'],
     required: true,
    },
    documentAffiantWitness: { type: String,
        required: true 
        },
    dateOfWill: { type: Date,
        required: true
         },
    OtherNameOfWitness: {
      firstName: { type: String,
         required: true 
    },
      lastName: { type: String, 
         required: true
     },
    },
  },

  // UPLOAD DOCUMENT
  uploadDoc: { type: String, 
    // required: true 
},
isDisable: {
  type: Boolean,
  default: false
}

});

const Form = mongoose.model('Form', formSchema);

module.exports = Form;
