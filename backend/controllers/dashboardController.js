const Expense = require("../models/Expense")
const Investment = require("../models/Investment")
const logger = require("../config/logger")

exports.getDashboardSummary = async (req, res, next) => {
  const userId = req.user.id

  try {
    const expenses = await Expense.find({ user: userId })
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)

    const investments = await Investment.find({ user: userId })
    const totalInvestments = investments.reduce((sum, i) => sum + i.amount, 0)

    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const monthlyExpenses = expenses.filter(e => {
      const date = new Date(e.date)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    })
    const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0)

    logger.info(`Dashboard summary fetched for user: ${userId}`)
    res.json({
      totalExpenses,
      totalInvestments,
      monthlyExpenses: monthlyTotal,
      balance: totalInvestments - totalExpenses
    })

  } catch (error) {
    logger.error(`Dashboard summary error for user ${userId}: ${error.message}`)
    next(error)
  }
}