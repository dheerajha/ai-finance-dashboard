const Expense = require("../models/Expense")
const { GoogleGenerativeAI } = require("@google/generative-ai")
const logger = require("../config/logger")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

// ADD EXPENSE WITH AI CATEGORY
exports.addExpense = async (req, res, next) => {
  const userId = req.user.id
  try {
    const { amount, description } = req.body
    if (!amount || !description || amount <= 0) {
      res.status(400)
      logger.warn(`Invalid expense input by user ${userId}`)
      return next(new Error("Amount must be positive and description is required"))
    }

    const prompt = `
Categorize this expense into ONE word category.
Possible categories: Food, Transport, Shopping, Bills, Entertainment, Health, Travel, Other
Expense: ${description}
Return only the category name.
`
    const result = await model.generateContent(prompt)
    const category = result.response.text().trim()

    const expense = await Expense.create({ user: userId, amount, description, category })
    logger.info(`Expense added by user ${userId}: ${description} - ${amount} (${category})`)
    res.status(201).json(expense)

  } catch (error) {
    logger.error(`Add expense error for user ${userId}: ${error.message}`)
    next(error)
  }
}

// CREATE EXPENSE
exports.createExpense = async (req, res, next) => {
  const userId = req.user.id
  try {
    const { title, amount, category } = req.body
    if (!title || !amount || amount <= 0) {
      res.status(400)
      logger.warn(`Invalid createExpense input by user ${userId}`)
      return next(new Error("Title and positive amount are required"))
    }

    const expense = await Expense.create({ user: userId, title, amount, category })
    logger.info(`Expense created by user ${userId}: ${title} - ${amount} (${category})`)
    res.status(201).json(expense)

  } catch (error) {
    logger.error(`Create expense error for user ${userId}: ${error.message}`)
    next(error)
  }
}

// GET ALL EXPENSES
exports.getExpenses = async (req, res, next) => {
  const userId = req.user.id
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit

    const filter = { user: userId }
    if (req.query.category) filter.category = req.query.category
    if (req.query.minAmount) filter.amount = { ...filter.amount, $gte: parseFloat(req.query.minAmount) }
    if (req.query.maxAmount) filter.amount = { ...filter.amount, $lte: parseFloat(req.query.maxAmount) }
    if (req.query.month && req.query.year) {
      const start = new Date(req.query.year, req.query.month - 1, 1)
      const end = new Date(req.query.year, req.query.month, 0, 23, 59, 59)
      filter.date = { $gte: start, $lte: end }
    }

    const expenses = await Expense.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 })

    const total = await Expense.countDocuments(filter)

    logger.info(`Fetched expenses (page ${page}) for user ${userId}`)
    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      expenses
    })
  } catch (error) {
    logger.error(`Get expenses error for user ${userId}: ${error.message}`)
    next(error)
  }
}

// DELETE EXPENSE
exports.deleteExpense = async (req, res, next) => {
  const userId = req.user.id
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: userId })
    if (!expense) {
      res.status(404)
      logger.warn(`Expense not found for deletion by user ${userId}`)
      return next(new Error("Expense not found"))
    }
    logger.info(`Expense deleted by user ${userId}: ${expense.title || expense.description}`)
    res.json({ message: "Expense deleted" })
  } catch (error) {
    logger.error(`Delete expense error for user ${userId}: ${error.message}`)
    next(error)
  }
}