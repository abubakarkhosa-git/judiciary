import mongoose from 'mongoose';

export const addressSchema = new mongoose.Schema({
  addressLine1: { type: String, required: true },
  island: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true },
});

export const paymentMethodSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  cardNumber: { type: String, required: true },
  cvc: { type: Number, required: true },
  expiryMonth: { type: Number, required: true },
  expiryYear: { type: Number, required: true },
  paymentAddress: { type: addressSchema, required: true },
});

export const paymentHistorySchema = new mongoose.Schema({
  status: { 
    type: String, 
    enum: ['process', 'onhold', 'cancel'], 
    required: true 
  },
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  type: { 
    type: String, 
    enum: ['petition form fee'], 
    required: true 
  },
  refID: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PaymentMethod', 
    required: true 
  },
});

const PaymentMethod = mongoose.model('PaymentMethod', paymentMethodSchema);
const PaymentHistory = mongoose.model('PaymentHistory', paymentHistorySchema);

export { PaymentHistory, PaymentMethod };








































// const mongoose = require('mongoose');

// const addressSchema = new mongoose.Schema({
//   addressLine1: { type: String, required: true },
//   island: { type: String, required: true },
//   city: { type: String, required: true },
//   country: { type: String, required: true },
// });

// const paymentMethodSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: true
//   },
//   lastName: {
//     type: String,
//     required: true
//   },
//   cardNumber: {
//     type: String, 
//     required: true
//   },
//   cvc: {
//     type: Number,
//     required: true
//   },
//   expiryMonth: {
//     type: Number,
//     required: true
//   },
//   expiryYear: {
//     type: Number,
//     required: true
//   },
//   paymentAddress: {
//     type: addressSchema,
//     required: true
//   }
// });

// const paymentHistorySchema = new mongoose.Schema({
//   status: {
//     type: String, 
//     enum: ['process', 'onhold', 'cancel'], 
//     required: true
//   },
//   amount: {
//     type: Number, 
//     required: true
//   },
//   date: {
//     type: Date,
//     required: true
//   },
//   type: {
//     type: String, 
//     enum: ['petition form fee'], 
//     required: true
//   },
//   refID: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'PaymentMethod', 
//     required: true
//   }
// });

// const PaymentMethod = mongoose.model('PaymentMethod', paymentMethodSchema);
// const PaymentHistory = mongoose.model('PaymentHistory', paymentHistorySchema);

// module.exports = { PaymentHistory, PaymentMethod };
