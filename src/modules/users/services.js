import { UserModel } from "./model.js";
import { apiError } from "../../utils/index.js";
import { MESSEGES } from "../../constants/index.js";
import bcrypt from "bcrypt";



// Update user data
export const updateUser = async (userId, updateData) => {
  return await UserModel.findByIdAndUpdate(userId, updateData, { new: true });
};
export const getUserByConditions = async (condition, removeFields = "") => {
  return await UserModel.findOne({ ...condition }).select(removeFields); // .populate(populateBy)
};


export const getUserById = async (userId, fields = "") => {
  return await UserModel.findById(userId).select(fields);
};

// Fetch user by reset password token
export const getUserByResetToken = async (token) => {
  return await UserModel.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() }, // Check if token is not expired
  });
};
// Update user's password
export const updatePassword = async (userId, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  return await UserModel.findByIdAndUpdate(userId, {
    password: hashedPassword,
    resetPasswordToken: undefined,
    resetPasswordExpires: undefined,
  });
};
export const updatesUser = async (data, next) => {
  return await UserModel.findOneAndUpdate({ _id: data.userId }, data);
};

export const createUser = async (data, next) => {
  const existingUser = await getUserByConditions({
    emailAddress: data.emailAddress,
  });

  if (existingUser) {
    throw next(
      apiError.badRequest(MESSEGES.USER_ALREADY_EXIST_MESSAGE, "signup")
    );
  }

  return await UserModel.create(data);
};

export const updateUserByCondition = async (condition, data) => {
  return await UserModel.findOneAndUpdate({ ...condition }, data, {
    new: true,
  });
};
export const getUserByCompanyDetail = async (
  condition,
  removeFields = "",
  isPopulate = false
) => {
  if (isPopulate) {
    return await UserModel.findOne({ ...condition })
      .select(removeFields)
      .populate({
        path: "companyId",
      })
      .populate({
        path: "roleId",
        select: "name permissions",
      });
  } else {
    return await UserModel.findOne({ ...condition })
      .select(removeFields)
      .populate({
        path: "companyId",
      });
  }
};
export const updateUserById = async (userId, data, next) => {
  const user = await getUserById(userId);
  if (!user) {
    next(apiError.badRequest(MESSEGES.USERNAME_NOT_FOUND, "updateUser"));
  }

  const mongooseUserId = new Types.ObjectId(userId);

  return await UserModel.findOneAndUpdate({ _id: mongooseUserId }, data);
};
export const deleteUserById = async (data) => {
  return await UserModel.findOneAndDelete({ _id: data.userId });
};

export const getAllUsersByConditionsByRole = async (
  condition,
  skip,
  limit,
  removeFields = ""
) => {
  return await UserModel.find(condition)
    .skip(skip)
    .limit(limit)
    .populate("roleId", "name");
};

export const countUsersByCondition = async (condition) => {
  return await UserModel.countDocuments(condition);
};
