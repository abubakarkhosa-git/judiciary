import { Router } from 'express'
import controller from './controller.js'
import { isAuthorized } from '../../../middleware/index.js'

const router = Router()
router.use(isAuthorized)
router
.post('/submit-section', controller.submitFormSection)
.get('/view/:id',controller.viewForm)
.get('/dashboard', controller.userDashboard)
.patch("/deleteForm/:id", controller.deleteForm)


export default router







