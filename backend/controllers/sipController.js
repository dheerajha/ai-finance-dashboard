const logger = require("../config/logger")

exports.calculateSIP = async (req, res, next) => {
  const userId = req.user.id
  try {
    const { monthlyInvestment, annualReturn, years } = req.body

    if (!monthlyInvestment || !annualReturn || !years) {
      res.status(400)
      logger.warn(`Invalid SIP input by user ${userId}`)
      return next(new Error("All fields (monthlyInvestment, annualReturn, years) are required"))
    }

    const r = annualReturn / 12 / 100
    const n = years * 12

    const futureValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)

    logger.info(`SIP calculated for user ${userId}: FV=${Math.round(futureValue)}`)
    res.json({
      monthlyInvestment,
      annualReturn,
      years,
      futureValue: Math.round(futureValue)
    })

  } catch (error) {
    logger.error(`SIP calculation error for user ${userId}: ${error.message}`)
    next(error)
  }
}