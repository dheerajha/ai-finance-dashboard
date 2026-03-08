const { GoogleGenerativeAI } = require("@google/generative-ai")
const logger = require("../config/logger")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

exports.generateBudget = async (req, res, next) => {
  try {
    const { income } = req.body
    const userId = req.user.id

    if (!income || income <= 0) {
      res.status(400)
      logger.warn(`Invalid income input for budget by user: ${userId}`)
      return next(new Error("Income must be a positive number"))
    }

    const prompt = `
Create a monthly budget plan using the 50/30/20 rule.
Monthly Income: ${income}
Return response in JSON format with:
Needs
Wants
Savings
Financial advice
`

    const result = await model.generateContent(prompt)
    const response = result.response.text()

    logger.info(`Budget generated for user: ${userId}`)
    res.json({ income, budgetPlan: response })

  } catch (error) {
    logger.error(`Budget generation error for user ${req.user.id}: ${error.message}`)
    next(error)
  }
}