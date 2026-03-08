const { GoogleGenerativeAI } = require("@google/generative-ai")
const Expense = require("../models/Expense")
const Investment = require("../models/Investment")
const logger = require("../config/logger")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

exports.getFinancialAdvice = async (req, res, next) => {
  const userId = req.user.id

  try {
    const expenses = await Expense.find({ user: userId })
    const investments = await Investment.find({ user: userId })

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
    const totalInvestments = investments.reduce((sum, i) => sum + i.amount, 0)

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })
    const prompt = `
You are a professional financial advisor.
User Financial Data:
Total Expenses: ${totalExpenses}
Total Investments: ${totalInvestments}
Give 3–5 practical financial suggestions to improve savings and investments.
`
    const result = await model.generateContent(prompt)
    const text = result.response.text()

    logger.info(`Financial advice generated for user: ${userId}`)
    res.json({ advice: text })

  } catch (error) {
    logger.error(`Financial advice error for user ${userId}: ${error.message}`)
    next(error)
  }
}