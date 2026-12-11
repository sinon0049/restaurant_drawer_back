import express from 'express'
import restaurantController from '../../controllers/restaurantController.js'
import placesRateLimit from '../../middleware/placesRateLimit.js'
import authenticateToken from '../../middleware/authenticateToken.js'
import verifyCsrfToken from '../../middleware/verifyCsrfToken.js'
import { validateRequestBody } from '../../middleware/verifyInputSchema.js'
import { DrawRestaurantDataSchema } from '../../utils/zodSchema.js'
import { addUserIdToLogger } from '../../middleware/addUserIdToLogger.js'

const router = express.Router()

router.get('/', authenticateToken, addUserIdToLogger, restaurantController.getRecord)
router.delete('/:restaurantId', verifyCsrfToken, authenticateToken, addUserIdToLogger, restaurantController.deleteRecord)
router.post('/draw', 
    verifyCsrfToken, 
    authenticateToken, 
    addUserIdToLogger,
    placesRateLimit, 
    validateRequestBody(DrawRestaurantDataSchema), 
    restaurantController.drawRandomRestaurant
)

export default router
