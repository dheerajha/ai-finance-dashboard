const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")
const {calculateSIP} = require("../controllers/sipController")

router.post("/calculate",authMiddleware,calculateSIP)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: SIP
 *   description: SIP calculations
 */

/**
 * @swagger
 * /api/sip/calculate:
 *   post:
 *     summary: Calculate SIP future value
 *     tags: [SIP]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               monthlyInvestment:
 *                 type: number
 *               annualReturn:
 *                 type: number
 *               years:
 *                 type: number
 *             required:
 *               - monthlyInvestment
 *               - annualReturn
 *               - years
 *     responses:
 *       200:
 *         description: SIP future value returned
 */