/**
 * @swagger
 * tags:
 *   name: Expenses
 *   description: Manage user expenses
 */

/**
 * @swagger
 * /api/expenses/ai:
 *   post:
 *     summary: Add AI-categorized expense
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Expense added successfully
 */

/**
 * @swagger
 * /api/expenses/:
 *   post:
 *     summary: Add manual expense
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               amount:
 *                 type: number
 *               category:
 *                 type: string
 *     responses:
 *       201:
 *         description: Expense added successfully
 */

/**
 * @swagger
 * /api/expenses/:
 *   get:
 *     summary: Get all expenses
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of expenses
 */
const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const validate = require("../middleware/validate")

const { aiExpenseSchema, manualExpenseSchema } = require("../validators/expenseValidator")

const {
  addExpense,
  createExpense,
  getExpenses,
  deleteExpense
} = require("../controllers/expenseController")

// AI categorized expense
router.post(
  "/ai",
  authMiddleware,
  validate(aiExpenseSchema),
  addExpense
)

// Manual expense
router.post(
  "/",
  authMiddleware,
  validate(manualExpenseSchema),
  createExpense
)

router.get("/", authMiddleware, getExpenses)

router.delete("/:id", authMiddleware, deleteExpense)

module.exports = router