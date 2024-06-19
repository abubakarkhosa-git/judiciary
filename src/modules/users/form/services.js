// import Joi from '@hapi/joi';

// // Custom validation function for MongoDB ObjectId
// const objectId = Joi.extend(joi => ({
//   type: 'objectId',
//   base: joi.string(),
//   validate(value, helpers) {
//     if (!value.match(/^[0-9a-fA-F]{24}$/)) { // Check if it's a valid ObjectId
//       return { value, errors: helpers.error('objectId') };
//     }
//     return value;
//   },
// }));

// export default objectId;
