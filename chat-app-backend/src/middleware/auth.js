import jwt from 'jsonwebtoken'
import { TOKEN_COOKIE_NAME } from '../utils/token.js'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'

export function requireAuth(req, res, next) {
  try {
    const token = req.cookies[TOKEN_COOKIE_NAME]
    if (!token) return res.status(401).json({ message: 'Unauthorized' })
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}


