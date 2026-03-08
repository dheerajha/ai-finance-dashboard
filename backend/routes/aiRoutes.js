const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const {getFinancialAdvice} = require("../controllers/aiController")

router.get("/advice",authMiddleware,getFinancialAdvice)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: AI
 *   description: Financial advice using Gemini AI
 */

/**
 * @swagger
 * /api/ai/advice:
 *   get:
 *     summary: Get financial advice
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: AI-generated financial advice
 */