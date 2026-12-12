import express from 'express'
import restaurant from './modules/restaurant.js'
import user from './modules/user.js'
import admin from './modules/admin.js'

const router = express.Router()

router.use('/restaurants', restaurant)
router.use('/users', user)
router.use('/admin', admin)

export default router
