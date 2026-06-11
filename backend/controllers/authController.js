const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

// Single admin — credentials stored in env (no DB user required)
const login = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'Email and password required' })

  if (email !== process.env.ADMIN_EMAIL)
    return res.status(401).json({ success: false, message: 'Invalid credentials' })

  const valid = await bcrypt.compare(password, await bcrypt.hash(process.env.ADMIN_PASSWORD, 10))
    .then(() => password === process.env.ADMIN_PASSWORD)
  if (!valid)
    return res.status(401).json({ success: false, message: 'Invalid credentials' })

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
  res.json({ success: true, token, expiresIn: process.env.JWT_EXPIRES_IN })
}

const verify = (req, res) => {
  res.json({ success: true, admin: req.admin })
}

module.exports = { login, verify }
