import { PaymentHistory, PaymentMethod } from './model.js';

export const createPaymentMethod = async (data) => {
  const paymentMethod = new PaymentMethod(data);
  await paymentMethod.save();
  return paymentMethod;
};

export const getPaymentMethodById = async (id) => {
  const paymentMethod = await PaymentMethod.findById(id);
  if (!paymentMethod) {
    throw new Error('Payment method not found');
  }
  return paymentMethod;
};

export const createPaymentHistory = async (data) => {
  const paymentHistory = new PaymentHistory(data);
  await paymentHistory.populate('refID');
  await paymentHistory.save();
  return paymentHistory;
};

export const getPaymentHistoryById = async (id) => {
  const paymentHistory = await PaymentHistory.findById(id).populate('refID');
  if (!paymentHistory) {
    throw new Error('Payment history not found');
  }
  return paymentHistory;
};
