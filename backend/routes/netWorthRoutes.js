const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {getNetWorth} = require("../controllers/netWorthController")

router.get("/",authMiddleware,getNetWorth)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: NetWorth
 *   description: Calculate user net worth
 */

/**
 * @swagger
 * /api/networth/:
 *   get:
 *     summary: Get user's net worth
 *     tags: [NetWorth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns total assets, liabilities, and net worth
 */