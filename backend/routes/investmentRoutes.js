
const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const validate = require("../middleware/validate")
const investmentSchema = require("../validators/investmentValidator")

const {
  createInvestment,
  getInvestments,
  deleteInvestment
} = require("../controllers/investmentController")

// Create investment
router.post("/", authMiddleware, validate(investmentSchema), createInvestment)

// Get all investments
router.get("/", authMiddleware, getInvestments)

// Delete investment
router.delete("/:id", authMiddleware, deleteInvestment)

module.exports = router

/**
 * @swagger
 * tags:
 *   name: Investments
 *   description: Manage user investments
 */

/**
 * @swagger
 * /api/investments/:
 *   post:
 *     summary: Create new investment
 *     tags: [Investments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               type:
 *                 type: string
 *               amount:
 *                 type: number
 *               platform:
 *                 type: string
 *             required:
 *               - name
 *               - type
 *               - amount
 *     responses:
 *       201:
 *         description: Investment created
 */

/**
 * @swagger
 * /api/investments/:
 *   get:
 *     summary: Get all investments
 *     tags: [Investments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of investments
 */

/**
 * @swagger
 * /api/investments/{id}:
 *   delete:
 *     summary: Delete an investment
 *     tags: [Investments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Investment deleted
 *       404:
 *         description: Investment not found
 */