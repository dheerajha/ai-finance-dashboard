const Expense = require("../models/Expense")
const Investment = require("../models/Investment")
const logger = require("../config/logger")

exports.getMonthlyReport = async (req, res, next) => {
  const userId = req.user.id
  try {
    const month = req.query.month ? parseInt(req.query.month) - 1 : new Date().getMonth()
    const year = req.query.year ? parseInt(req.query.year) : new Date().getFullYear()

    const start = new Date(year, month, 1)
    const end = new Date(year, month + 1, 0, 23, 59, 59)

    const expenses = await Expense.find({ user: userId, date: { $gte: start, $lte: end } })
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)

    const categoryMap = {}
    expenses.forEach(e => {
      categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount
    })

    const investments = await Investment.find({ user: userId })
    const totalInvestments = investments.reduce((sum, i) => sum + i.amount, 0)

    logger.info(`Monthly report generated for user ${userId} for ${month + 1}/${year}`)
    res.json({
      month: month + 1,
      year,
      totalExpenses,
      totalInvestments,
      categoryBreakdown: categoryMap
    })
  } catch (error) {
    logger.error(`Monthly report error for user ${userId}: ${error.message}`)
    next(error)
  }
}