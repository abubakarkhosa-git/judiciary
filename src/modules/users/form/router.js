import { Router } from 'express'
import controller from './controller.js'
import { isAuthorized } from '../../../middleware/index.js'

const router = Router()

router
.post('/submit-section',isAuthorized, controller.submitFormSection)
.get('/view/:id', isAuthorized,controller.viewForm)
// New
.get('/totalFormsFilled',isAuthorized, controller.getTotalFormsFilled)
.get('/approvedForms',isAuthorized, controller.getApprovedForms)
.get('/rejectedForms',isAuthorized, controller.getRejectedForms)


export default router







