const { GoogleGenerativeAI } = require("@google/generative-ai")
const Expense = require("../models/Expense")
const logger = require("../config/logger")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

exports.predictExpenses = async (req, res, next) => {
  const userId = req.user.id
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit

    const expenses = await Expense.find({ user: userId })
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 })

    const formattedExpenses = expenses.map(e => ({
      amount: e.amount,
      category: e.category,
      date: e.date
    }))

    const prompt = `
Analyze the following expense history and predict next month's spending.
Expense Data:
${JSON.stringify(formattedExpenses)}
Return:
- Total predicted spending
- Category trends
- Financial advice
`

    const result = await model.generateContent(prompt)
    const prediction = result.response.text()

    const total = await Expense.countDocuments({ user: userId })

    logger.info(`Expense prediction generated for user ${userId}`)
    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      prediction
    })
  } catch (error) {
    logger.error(`Expense prediction error for user ${userId}: ${error.message}`)
    next(error)
  }
}