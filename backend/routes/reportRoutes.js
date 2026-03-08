const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {getMonthlyReport} = require("../controllers/reportController")

router.get("/monthly",authMiddleware,getMonthlyReport)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Monthly expense reports
 */

/**
 * @swagger
 * /api/reports/monthly:
 *   get:
 *     summary: Get monthly expense report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly report returned
 */