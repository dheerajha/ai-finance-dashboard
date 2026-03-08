const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {predictExpenses} = require("../controllers/predictionController")

router.get("/expenses",authMiddleware,predictExpenses)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: Predictions
 *   description: Expense predictions using Gemini AI
 */

/**
 * @swagger
 * /api/predictions/expenses:
 *   get:
 *     summary: Predict next month expenses
 *     tags: [Predictions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Predicted expenses returned
 */