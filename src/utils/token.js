import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';


async function generateEmailVerificationToken(payload) {
    const token = jwt.sign(payload, config.secrets.jwtSecretKey, { expiresIn: '5m' });
    return token;

}
  async function generateToken(payload, role) {


    const secretKey = role === 'admin' ? config.secrets.jwtSecretKeyAdmin : config.secrets.jwtSecretKeyUser;
    const token = jwt.sign(payload, secretKey, { expiresIn: config.secrets.jwtTokenExp });
    return token;
  }
  
  async function generateRefreshToken(payload, role) {
    console.log(config.secrets.jwtSecretKey,"test")

    const secretKey = role === 'admin' ? config.secrets.jwtSecretKeyAdmin : config.secrets.jwtSecretKeyUser;
    const token = jwt.sign(payload, secretKey, { expiresIn: config.secrets.jwtRefreshExp });
    return token;
  }

  async function verifyJwtToken(token, role) {
    const secretKey = role === 'admin' ? config.secrets.jwtSecretKeyAdmin : config.secrets.jwtSecretKeyUser;
    return jwt.verify(token, secretKey);
  }
export { generateEmailVerificationToken, generateRefreshToken, generateToken, verifyJwtToken };
