
import {getPaymentMethodById,createPaymentHistory,createPaymentMethod,getPaymentHistoryById} from './service.js';
import { paymentHistorySchema, paymentMethodSchema } from './validation.js';

 const createPaymentsMethod = async (req, res) => {
  const { error } = paymentMethodSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const paymentMethod = await createPaymentMethod(req.body);
    res.status(201).json(paymentMethod);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

 const getPaymentsMethod = async (req, res) => {
  try {
    const paymentMethod = await getPaymentMethodById(req.params.id);
    res.status(200).json(paymentMethod);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

 const createPaymentsHistory = async (req, res) => {
  const { error } = paymentHistorySchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const paymentHistory = await createPaymentHistory(req.body);
    res.status(201).json(paymentHistory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

 const getPaymentsHistory = async (req, res) => {
  try {
    const paymentHistory = await getPaymentHistoryById(req.params.id);
    res.status(200).json(paymentHistory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export default {
  createPaymentsMethod,
  getPaymentsMethod,
  createPaymentsHistory,
  getPaymentsHistory,
}


































// import { PaymentHistory, PaymentMethod } from './model.js';
// import { paymentHistorySchema, paymentMethodSchema } from './validation.js';

// export const createPaymentMethod = async (req, res) => {
//   const { error } = paymentMethodSchema.validate(req.body);
//   if (error) return res.status(400).json({ message: error.details[0].message });

//   try {
//     const paymentMethod = new PaymentMethod(req.body);
//     await paymentMethod.save();
//     res.status(201).json(paymentMethod);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// export const getPaymentMethod = async (req, res) => {
//   try {
//     const paymentMethod = await PaymentMethod.findById(req.params.id);
//     if (!paymentMethod) {
//       return res.status(404).json({ message: 'Payment method not found' });
//     }
//     res.status(200).json(paymentMethod);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// export const createPaymentHistory = async (req, res) => {
//   const { error } = paymentHistorySchema.validate(req.body);
//   if (error) return res.status(400).json({ message: error.details[0].message });

//   try {
//     const paymentHistory = new PaymentHistory(req.body);
//     await paymentHistory.populate('refID')
//     await paymentHistory.save();
//     res.status(201).json(paymentHistory);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// export const getPaymentHistory = async (req, res) => {
//   try {
//     const paymentHistory = await PaymentHistory.findById(req.params.id).populate('refID');
//     if (!paymentHistory) {
//       return res.status(404).json({ message: 'Payment history not found' });
//     }
//     res.status(200).json(paymentHistory);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

