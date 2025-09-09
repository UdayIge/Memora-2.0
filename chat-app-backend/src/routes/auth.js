import { Router } from 'express'
import User from '../models/User.js'
import { signUserToken, setAuthCookie, clearAuthCookie } from '../utils/token.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ message: 'Email already in use' })
    const user = await User.create({ email, password, name })
    const token = signUserToken(user)
    setAuthCookie(res, token)
    res.status(201).json({ user: { id: user._id, email: user.email, name: user.name } })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })
    const match = await user.comparePassword(password)
    if (!match) return res.status(401).json({ message: 'Invalid credentials' })
    const token = signUserToken(user)
    setAuthCookie(res, token)
    res.json({ user: { id: user._id, email: user.email, name: user.name } })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/signout', async (_req, res) => {
  clearAuthCookie(res)
  res.json({ message: 'Signed out' })
})

router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('_id email name')
    if (!user) return res.status(401).json({ message: 'Unauthorized' })
    res.json({ user: { id: user._id, email: user.email, name: user.name } })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router


