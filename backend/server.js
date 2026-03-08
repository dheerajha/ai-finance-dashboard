require("dotenv").config()

const express = require("express")
const cors = require("cors")

const morgan = require("morgan")
const logger = require("./config/logger")

const connectDB = require("./config/db")
const errorHandler = require("./middleware/authMiddleware")

const helmet = require("helmet")

const authRoutes = require("./routes/authRoutes")
const expenseRoutes = require("./routes/expenseRoutes")
const investmentRoutes = require("./routes/investmentRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")
const sipRoutes = require("./routes/sipRoutes")
const aiRoutes = require("./routes/aiRoutes")
const reportRoutes = require("./routes/reportRoutes")
const budgetRoutes = require("./routes/budgetRoutes")
const predictionRoutes = require("./routes/predictionRoutes")
const liabilityRoutes = require("./routes/liabilityRoutes")
const netWorthRoutes = require("./routes/netWorthRoutes")

const rateLimiter = require("./middleware/rateLimiter")

const setupSwagger = require("./config/swagger")

const app = express()

// connect database
connectDB()

// middlewares
app.use(cors())
app.use(helmet())
app.use(express.json())

setupSwagger(app)
// routes
app.use("/api/auth", authRoutes)
app.use("/api/expenses", expenseRoutes)
app.use("/api/investments", investmentRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/sip", sipRoutes)
app.use("/api/ai", aiRoutes)
app.use("/api/reports", reportRoutes)
app.use("/api/budget", budgetRoutes)
app.use("/api/predictions", predictionRoutes)
app.use("/api/liabilities", liabilityRoutes)
app.use("/api/networth", netWorthRoutes)

// test route
app.get("/", (req, res) => {
  res.send("Finance Dashboard API Running")
})

// logger middleware
app.use(
  morgan("combined", {
    stream: {
      write: message => logger.info(message.trim())
    }
  })
)

// error middleware (ALWAYS LAST)
app.use(errorHandler)

// rate limiter (ALWAYS LAST)
app.use("/api", rateLimiter)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})