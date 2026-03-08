const Joi = require("joi")

const liabilitySchema = Joi.object({

name: Joi.string()
.required(),

amount: Joi.number()
.positive()
.required()

})

module.exports = liabilitySchema