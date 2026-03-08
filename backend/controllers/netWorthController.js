const Investment = require("../models/Investment")
const Liability = require("../models/Liability")
const logger = require("../config/logger")

exports.getNetWorth = async (req, res, next) => {
  const userId = req.user.id
  try {
    const investments = await Investment.find({ user: userId })
    const liabilities = await Liability.find({ user: userId })

    const totalAssets = investments.reduce((sum, i) => sum + i.amount, 0)
    const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0)
    const netWorth = totalAssets - totalLiabilities

    logger.info(`Net worth calculated for user ${userId}`)
    res.json({ totalAssets, totalLiabilities, netWorth })

  } catch (error) {
    logger.error(`Net worth error for user ${userId}: ${error.message}`)
    next(error)
  }
}