import Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().max(255).required(),
  email: Joi.string().email().required(),
  role: Joi.string().valid('employee', 'admin').required(),
  password: Joi.string().min(6).required()
});

export const insurancePlanSchema = Joi.object({
  name: Joi.string().max(255).required(),
  type: Joi.string().valid('PPO', 'HDHP').required(),
  monthly_cost: Joi.number().precision(2).required(),
  coverage_details: Joi.string().required()
});
