import express from 'express'
import passport from 'passport'
import userController from '../../controllers/userController.js'
import authenticateToken from '../../middleware/authenticateToken.js'
import verifyCsrfToken from '../../middleware/verifyCsrfToken.js'
import { UpdatePasswordDataSchema, UpdateProfileDataSchema, SignInSchema, SignUpSchema } from '../../utils/zodSchema.js'
import { validateRequestBody } from '../../middleware/verifyInputSchema.js'
import { addUserIdToLogger } from '../../middleware/addUserIdToLogger.js'

const router = express.Router()

// password signup/signin
router.post('/signup', verifyCsrfToken, validateRequestBody(SignUpSchema), userController.signUp)
router.post(
    '/signin',
    verifyCsrfToken,
    validateRequestBody(SignInSchema),
    passport.authenticate('local', {
        session: false 
    }),
    addUserIdToLogger,
    userController.signIn
)

// Google signin
router.get(
    '/google/signin', 
    passport.authenticate('google-signin', {
        scope: ['profile', 'email'],
        prompt: 'select_account',
        session: false 
    })
)
router.get(
    '/google/signin/callback',
    passport.authenticate('google-signin', {
        session: false 
    }),
    addUserIdToLogger,
    userController.oauthSigninCallback
)

// Google connect
router.get(
    '/google/connect',
    authenticateToken,
    addUserIdToLogger,
    userController.saveConnectInitiator('google'),
    passport.authenticate('google-connect', {
        scope: ['profile'],
        prompt: 'select_account',
        session: false 
    })
)
router.get(
    '/google/connect/callback', 
    authenticateToken,
    addUserIdToLogger,
    passport.authenticate('google-connect', {
        session: false, 
        assignProperty: 'oauthUser' 
    }),
    userController.oauthConnectCallback('google')
)

// Facebook signin
router.get(
    '/facebook/signin',
    passport.authenticate('facebook-signin', {
        scope: ['email'], 
        session: false 
    })
)
router.get(
    '/facebook/signin/callback',
    passport.authenticate('facebook-signin', {
        session: false 
    }),
    addUserIdToLogger,
    userController.oauthSigninCallback
)

// Facebook connect
router.get(
    '/facebook/connect',
    authenticateToken,
    addUserIdToLogger,
    userController.saveConnectInitiator('facebook'),
    passport.authenticate('facebook-connect', {
        session: false 
    })
)
router.get(
    '/facebook/connect/callback',
    authenticateToken,
    addUserIdToLogger,
    passport.authenticate('facebook-connect', {
        session: false, 
        assignProperty: 'oauthUser' 
    }),
    userController.oauthConnectCallback('facebook')
)

// Disconnect account
router.post('/oauth/disconnect', verifyCsrfToken, authenticateToken, addUserIdToLogger, userController.oauthDisconnect)

router.post('/signout', verifyCsrfToken, addUserIdToLogger, userController.signOut)

router.get('/csrf_token', userController.getCsrfToken)
router.get('/current_user', authenticateToken, addUserIdToLogger, userController.getCurrentUser)
router.put('/profile', verifyCsrfToken, authenticateToken, addUserIdToLogger, validateRequestBody(UpdateProfileDataSchema), userController.updateProfile)
router.put('/password', verifyCsrfToken, authenticateToken, addUserIdToLogger, validateRequestBody(UpdatePasswordDataSchema), userController.updatePassword)

export default router
