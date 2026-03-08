const Joi = require("joi")

// AI expense validator
const aiExpenseSchema = Joi.object({
  amount: Joi.number().positive().required(),
  description: Joi.string().min(2).max(100).required()
})

// Manual expense validator
const manualExpenseSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  amount: Joi.number().positive().required(),
  category: Joi.string().optional()
})

module.exports = {
  aiExpenseSchema,
  manualExpenseSchema
}