const { createLogger, format, transports } = require("winston")

const logger = createLogger({
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.errors({ stack: true }),
    format.splat(),
    format.json()
  ),
  defaultMeta: { service: "finance-dashboard" },
  transports: [
    // Log errors to error.log
    new transports.File({ filename: "logs/error.log", level: "error" }),
    // Log all messages to combined.log
    new transports.File({ filename: "logs/combined.log" })
  ]
})

// Console logging in development
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new transports.Console({
      format: format.combine(format.colorize(), format.simple())
    })
  )
}

module.exports = logger