const Liability = require("../models/Liability")
const logger = require("../config/logger")

exports.addLiability = async (req, res, next) => {
  const userId = req.user.id
  try {
    const { name, amount } = req.body

    if (!name || !amount || amount <= 0) {
      res.status(400)
      logger.warn(`Invalid liability input by user ${userId}`)
      return next(new Error("Name and positive amount are required"))
    }

    const liability = await Liability.create({ user: userId, name, amount })
    logger.info(`Liability added by user ${userId}: ${name} - ${amount}`)
    res.status(201).json(liability)

  } catch (error) {
    logger.error(`Add liability error for user ${userId}: ${error.message}`)
    next(error)
  }
}
exports.getLiabilities = async (req, res, next) => {
  const userId = req.user.id
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit

    const filter = { user: userId }
    if (req.query.minAmount) filter.amount = { ...filter.amount, $gte: parseFloat(req.query.minAmount) }
    if (req.query.maxAmount) filter.amount = { ...filter.amount, $lte: parseFloat(req.query.maxAmount) }

    const liabilities = await Liability.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })

    const total = await Liability.countDocuments(filter)

    logger.info(`Fetched liabilities (page ${page}) for user ${userId}`)
    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      liabilities
    })
  } catch (error) {
    logger.error(`Get liabilities error for user ${userId}: ${error.message}`)
    next(error)
  }
}