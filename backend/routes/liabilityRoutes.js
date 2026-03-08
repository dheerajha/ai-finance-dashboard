const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const validate = require("../middleware/validate")
const liabilitySchema = require("../validators/liabilityValidator")

const { addLiability } = require("../controllers/liabilityController")

router.post("/add", authMiddleware, validate(liabilitySchema), addLiability)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: Liabilities
 *   description: Add user liabilities
 */

/**
 * @swagger
 * /api/liabilities/add:
 *   post:
 *     summary: Add a liability
 *     tags: [Liabilities]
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
 *               amount:
 *                 type: number
 *             required:
 *               - name
 *               - amount
 *     responses:
 *       201:
 *         description: Liability added
 */