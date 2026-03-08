const Joi = require("joi")

const investmentSchema = Joi.object({

name: Joi.string()
.required(),

amount: Joi.number()
.positive()
.required(),

type: Joi.string()
.required(),

platform: Joi.string().optional()
})

module.exports = investmentSchema