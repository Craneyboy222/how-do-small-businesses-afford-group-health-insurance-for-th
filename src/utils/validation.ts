import { checkSchema, validationResult } from 'express-validator';

export const userValidationRules = checkSchema({
  email: {
    isEmail: {
      errorMessage: 'Please provide a valid email address'
    }
  },
  password: {
    isLength: {
      options: { min: 8 },
      errorMessage: 'Password must be at least 8 characters long'
    }
  }
});

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};