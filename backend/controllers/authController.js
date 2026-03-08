const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const logger = require("../config/logger")

// REGISTER
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      res.status(400)
      logger.warn(`Register attempt failed: Email ${email} already exists`)
      throw new Error("User already exists")
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashedPassword })

    logger.info(`New user registered: ${email}`)
    res.status(201).json({ message: "User registered successfully" })

  } catch (error) {
    logger.error(`Register error: ${error.message}`)
    next(error)
  }
}

// LOGIN
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })

    if (!user) {
      res.status(400)
      logger.warn(`Login failed: Invalid email ${email}`)
      throw new Error("Invalid credentials")
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      res.status(400)
      logger.warn(`Login failed: Incorrect password for ${email}`)
      throw new Error("Invalid credentials")
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
    logger.info(`User logged in: ${email}`)

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (error) {
    logger.error(`Login error: ${error.message}`)
    next(error)
  }
}