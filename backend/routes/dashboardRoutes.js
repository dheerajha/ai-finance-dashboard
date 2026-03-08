const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {getDashboardSummary} = require("../controllers/dashboardController")

router.get("/summary",authMiddleware,getDashboardSummary)

module.exports = router
/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Get user dashboard summary
 */

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get dashboard summary
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary returned
 */