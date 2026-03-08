const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const validate = require("../middleware/validate")
const budgetSchema = require("../validators/budgetValidator")

const { generateBudget } = require("../controllers/budgetController")

router.post("/plan", authMiddleware, validate(budgetSchema), generateBudget)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: Budget
 *   description: Budget planning using Gemini AI
 */

/**
 * @swagger
 * /api/budget/plan:
 *   post:
 *     summary: Generate a monthly budget plan
 *     tags: [Budget]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               income:
 *                 type: number
 *             required:
 *               - income
 *     responses:
 *       200:
 *         description: Budget plan generated
 */