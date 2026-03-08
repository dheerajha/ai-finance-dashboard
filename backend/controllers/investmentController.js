const Investment = require("../models/Investment")
const logger = require("../config/logger")

// CREATE INVESTMENT
exports.createInvestment = async (req, res, next) => {
  const userId = req.user.id
  try {
    const { name, type, amount, platform } = req.body
    if (amount <= 0) {
      res.status(400)
      logger.warn(`Invalid investment input by user ${userId}`)
      return next(new Error("Amount must be greater than 0"))
    }

    const investment = await Investment.create({ user: userId, name, type, amount, platform })
    logger.info(`Investment created by user ${userId}: ${name} - ${amount}`)
    res.status(201).json(investment)

  } catch (error) {
    logger.error(`Create investment error for user ${userId}: ${error.message}`)
    next(error)
  }
}

// GET INVESTMENTS
exports.getInvestments = async (req, res, next) => {
  const userId = req.user.id
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit

    const filter = { user: userId }
    if (req.query.type) filter.type = req.query.type
    if (req.query.platform) filter.platform = req.query.platform
    if (req.query.minAmount) filter.amount = { ...filter.amount, $gte: parseFloat(req.query.minAmount) }
    if (req.query.maxAmount) filter.amount = { ...filter.amount, $lte: parseFloat(req.query.maxAmount) }

    const investments = await Investment.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })

    const total = await Investment.countDocuments(filter)

    logger.info(`Fetched investments (page ${page}) for user ${userId}`)
    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      investments
    })
  } catch (error) {
    logger.error(`Get investments error for user ${userId}: ${error.message}`)
    next(error)
  }
}

// DELETE INVESTMENT
exports.deleteInvestment = async (req, res, next) => {
  const userId = req.user.id
  try {
    const investment = await Investment.findById(req.params.id)
    if (!investment) {
      res.status(404)
      logger.warn(`Investment not found for deletion by user ${userId}`)
      return next(new Error("Investment not found"))
    }
    if (investment.user.toString() !== userId) {
      res.status(401)
      logger.warn(`Unauthorized investment deletion attempt by user ${userId}`)
      return next(new Error("Not authorized to delete this investment"))
    }

    await investment.deleteOne()
    logger.info(`Investment deleted by user ${userId}: ${investment.name}`)
    res.json({ message: "Investment deleted" })

  } catch (error) {
    logger.error(`Delete investment error for user ${userId}: ${error.message}`)
    next(error)
  }
}