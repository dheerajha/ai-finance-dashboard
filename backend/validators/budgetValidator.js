const Joi = require("joi")

const budgetSchema = Joi.object({

income: Joi.number()
.positive()
.required()

})

module.exports = budgetSchema