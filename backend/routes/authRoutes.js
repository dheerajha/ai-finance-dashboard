/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: User authentication
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: User already exists
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       400:
 *         description: Invalid credentials or too many attempts
 */
const express = require("express")
const router = express.Router()

const rateLimit = require("express-rate-limit") // <-- import it
const validate = require("../middleware/validate")
const { registerSchema, loginSchema } = require("../validators/authValidator")
const { register, login } = require("../controllers/authController")

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 5, // Only 5 login attempts per IP
  message: { message: "Too many login attempts, try again later." }
})

router.post("/register", validate(registerSchema), register)
router.post("/login", loginLimiter, validate(loginSchema), login)

module.exports = router