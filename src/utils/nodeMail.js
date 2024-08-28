import nodemailer from "nodemailer";

import {
  generateEmailVerificationTemplate,
  generateForgotEmailTemplate,
  generateOTPVerificationTemplate,
} from "./templates/email.js";

export const generateOtp = () => Math.floor(1000 + Math.random() * 9000);

export const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `Bahamas Judiciary <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your OTP Code",
    html: generateOTPVerificationTemplate(otp),
  };

  await transporter.sendMail(mailOptions);
};

export const sendVerifyEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `Bahamas Judiciary <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Email Verification",
    html: generateEmailVerificationTemplate(token),
  };

  return transporter.sendMail(mailOptions);
};

export const sendForgotPassEmail = async (email, resetToken) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  const mailOptions = {
    from: `Bahamas Judiciary <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Password Reset",

    html: generateForgotEmailTemplate(resetToken),
  };

  return transporter.sendMail(mailOptions);
};
