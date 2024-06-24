import Joi from 'joi';

export const addressSchema = Joi.object({
  addressLine1: Joi.string().required(),
  island: Joi.string().required(),
  city: Joi.string().required(),
  country: Joi.string().required(),
});

export const paymentMethodSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  cardNumber: Joi.string().pattern(/^\d{4} \d{4} \d{4} \d{4}$/).required(), 
  cvc: Joi.number().integer().min(100).max(9999).required(),
  expiryMonth: Joi.number().integer().min(1).max(12).required(),
  expiryYear: Joi.number().integer().min(new Date().getFullYear()).required(),
  paymentAddress: addressSchema.required(),
});

export const paymentHistorySchema = Joi.object({
  status: Joi.string().valid('process', 'onhold', 'cancel').required(),
  amount: Joi.number().required(),
  date: Joi.date().required(),
  type: Joi.string().valid('petition form fee').required(),
  refID: Joi.string().hex().length(24).required() 
});












// import Joi = require('joi');

// export const addressSchema = Joi.object({
//   addressLine1: Joi.string().required(),
//   island: Joi.string().required(),
//   city: Joi.string().required(),
//   country: Joi.string().required(),
// });

// export const paymentMethodSchema = Joi.object({
//   firstName: Joi.string().required(),
//   lastName: Joi.string().required(),
//   cardNumber: Joi.string().pattern(/^\d{4} \d{4} \d{4} \d{4}$/).required(), 
//   cvc: Joi.number().integer().min(100).max(9999).required(),
//   expiryMonth: Joi.number().integer().min(1).max(12).required(),
//   expiryYear: Joi.number().integer().min(new Date().getFullYear()).required(),
//   paymentAddress: addressSchema.required(),
// });

// export const paymentHistorySchema = Joi.object({
//   status: Joi.string().valid('process', 'onhold', 'cancel').required(),
//   amount: Joi.number().required(),
//   date: Joi.date().required(),
//   type: Joi.string().valid('petition form fee').required(),
//   refID: Joi.string().hex().length(24).required() 
// });

// module.exports = { paymentHistorySchema, paymentMethodSchema };
