import { UserModel } from './model.js'
import { apiError, generateToken } from '../../utils/index.js'
import { MESSEGES } from '../../constants/index.js'
import { config } from '../../config/index.js'

import nodemailer from 'nodemailer';
import { generateEmailVerificationTemplate, generateForgotEmailTemplate } from '../../utils/templates/email.js';


export const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP code is ${otp}`,

  };

  await transporter.sendMail(mailOptions);
};

export const sendVerifyEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${token}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Email Verification',
    // html: `<h1>Please verify your email by clicking on the link below:</h1>
    //  <a href="${verificationUrl}">Verify Email</a>`,
   html:generateEmailVerificationTemplate(token)
  };

  return transporter.sendMail(mailOptions);
};

export const sendForgotPassEmail = async (email, resetToken) => {
  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Reset',
    // html: `
    //   <!DOCTYPE html>
    //   <html lang="en">
    //   <head>
    //       <meta charset="UTF-8">
    //       <meta name="viewport" content="width=device-width, initial-scale=1.0">
    //       <title>Password Reset</title>
    //   </head>
    //   <body>
    //       <h1>Password Reset</h1>
    //       <p>Hello,</p>
    //       <p>You have requested to reset your password. Please click the link below to reset your password:</p>
    //       <a href="${resetUrl}">Reset Password</a>
    //       <p>If you did not request this password reset, please ignore this email.</p>
    //   </body>
    //   </html>
    // `
    html:generateForgotEmailTemplate(resetToken)
  };

  return transporter.sendMail(mailOptions);
};













export const getUserByConditions = async (condition, removeFields = '') => {
  return await UserModel.findOne({ ...condition }).select(removeFields); // .populate(populateBy)
}
export const updateUserByCondition = async (condition, data) => {
  return await UserModel.findOneAndUpdate({ ...condition }, data, { new: true })
}


export const getUserByCompanyDetail = async (condition, removeFields = '', isPopulate = false) => {

  if (isPopulate) {
    return await UserModel.findOne({ ...condition }).select(removeFields).populate(({
      path: "companyId",
    })).populate({
      path: "roleId",
      select: 'name permissions'
    });
  } else {
    return await UserModel.findOne({ ...condition }).select(removeFields).populate(({
      path: "companyId",
    }))
  }
}

export const createUser = async (
  data,
  next
) => {
  const existingUser = await getUserByConditions({ emailAddress: data.emailAddress })

  if (existingUser) {
    throw next(apiError.badRequest(MESSEGES.USER_ALREADY_EXIST_MESSAGE, 'signup'))
  }
  // const existingPhone = await getUserByConditions({ mobilePhone:data.mobilePhone });
  // if (existingPhone) {
  //   // return res.status(400).send({ message: 'Mobile phone number already in use' });
  //   throw next(apiError.badRequest(MESSEGES.MOBILE_ALREADY_USE, 'signup'))

  // }

  return await UserModel.create(data)
}


export const updateUser = async (
  data,
  next
) => {
  return await UserModel.findOneAndUpdate({ _id: data.userId }, data)
}

export const updateUserById = async (userId, data, next) => {
  const user = await getUserById(userId)
  if (!user) {
    next(apiError.badRequest(MESSEGES.USERNAME_NOT_FOUND, 'updateUser'))
  }

  const mongooseUserId = new Types.ObjectId(userId)

  return await UserModel.findOneAndUpdate({ _id: mongooseUserId }, data)
}
export const deleteUserById = async (data) => {

  return await UserModel.findOneAndDelete({ _id: data.userId })

}

export const getAllUsersByConditionsByRole = async (condition, skip, limit, removeFields = '') => {
  return await UserModel.find(condition)
    .skip(skip)
    .limit(limit)
    .populate('roleId', 'name');
}

export const countUsersByCondition = async (condition) => {
  return await UserModel.countDocuments(condition);
}
