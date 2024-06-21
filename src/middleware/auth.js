import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import { UserModel } from '../modules/users/model.js'

import { apiError, verifyJwtToken } from '../utils/index.js'
import { MESSEGES } from '../constants/index.js'
import { getUserByConditions } from '../modules/users/services.js'

// const isAuthorized = async (req, res, next) => {
//     try {
//         const bearer = req?.headers?.authorization;
//         if (!bearer) {
//             res.status(404);
//             return next(apiError.badRequest(MESSEGES.AUTHORIZATION_INVALID, 'isAuthorized'))
//         }

//         const token = bearer.split(' ')[1] || ''

//         if (!token) {
//             return next(apiError.badRequest(MESSEGES.AUTHORIZATION_TOKEN_NOT_FOUND, 'isAuthorized'))
//         }

//         const decodeUser = await verifyJwtToken(token)
//         console.log(`Decode User is:${decodeUser}`);

//         if (!decodeUser) return next(apiError.badRequest(MESSEGES.TOKEN_NOT_VERIFIED, 'isAuthorized'))

//         const email = decodeUser?.email
//         // const isAdmin = decodeUser?.isAdmin

//         console.log(` Email is:${email}`);


//         const user = await getUserByConditions({ email })
//         console.log(` User is:${user}`);


//         if (!user) {
//             return next(apiError.badRequest(MESSEGES.USERNAME_NOT_FOUND, 'isAuthorized'))
//         }

//         req.userId = new mongoose.Types.ObjectId(user?._id)
//         // req.companyId = new mongoose.Types.ObjectId(user.companyId)
        
//         req.user = user
//         // req.isAdmin = isAdmin
       

//         next()
//     } catch (error) {
//         console.log(error, 'errror')
//         return next(apiError.badRequest(error?.message === 'jwt expired' ? MESSEGES.TOKEN_EXPIRED : MESSEGES.TOKEN_INVALID, 'verifyRefreshToken'))
//     }
// };

// export default isAuthorized;
const isAuthorized = async (req, res, next) => {
  try {
    const bearer = req?.headers?.authorization;
    if (!bearer) {
      res.status(404);
      return next(apiError.badRequest(MESSEGES.AUTHORIZATION_INVALID, 'isAuthorized'));
    }

    const token = bearer.split(' ')[1] || '';
    if (!token) {
      return next(apiError.badRequest(MESSEGES.AUTHORIZATION_TOKEN_NOT_FOUND, 'isAuthorized'));
    }

    const decodeUser = await verifyJwtToken(token);
    // console.log('Decode User:', decodeUser);

    if (!decodeUser) return next(apiError.badRequest(MESSEGES.TOKEN_NOT_VERIFIED, 'isAuthorized'));

    const email = decodeUser?.email;
    // console.log('Email:', email);

    if (!email) return next(apiError.badRequest(MESSEGES.EMAIL_NOT_FOUND, 'isAuthorized'));

    // Fetch user by email using UserModel
    const user = await UserModel.findOne({ emailAddress: email });
    // console.log('User:', user);

    if (!user) {
      return next(apiError.badRequest(MESSEGES.USERNAME_NOT_FOUND, 'isAuthorized'));
    }

    req.userId = new mongoose.Types.ObjectId(user._id);
    req.user = user;

    next();
  } catch (error) {
    console.log('Error:', error);
    return next(apiError.badRequest(error?.message === 'jwt expired' ? MESSEGES.TOKEN_EXPIRED : MESSEGES.TOKEN_INVALID, 'verifyRefreshToken'));
  }
};

export default isAuthorized;