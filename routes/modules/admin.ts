import express from 'express'
import { adminController } from '../../controllers/adminController'
import { authenticateAdmin } from '../../middleware/authenticateAdmin'
const router = express.Router()

router.patch('/log-level', authenticateAdmin, adminController.updateLevel)

export default router