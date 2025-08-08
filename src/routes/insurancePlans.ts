import express from 'express';
import { getAllInsurancePlans, addInsurancePlan } from '../services/insurancePlanService';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Retrieve all insurance plans
router.get('/', async (req, res) => {
  try {
    const plans = await getAllInsurancePlans();
    res.json(plans);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Add a new insurance plan
router.post('/', [
  body('name').isString(),
  body('type').isIn(['PPO', 'HDHP']),
  body('monthlyCost').isDecimal(),
  body('coverageDetails').isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, type, monthlyCost, coverageDetails } = req.body;

  try {
    const plan = await addInsurancePlan({ name, type, monthlyCost, coverageDetails });
    res.status(201).json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;