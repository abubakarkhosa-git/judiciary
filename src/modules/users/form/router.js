import { Router } from 'express'
import controller from './controller.js'
import { isAuthorized } from '../../../middleware/index.js'
const router = Router()

router
.post('/addForm', isAuthorized,controller.addForm)
.get('/viewForm/:id', isAuthorized,controller.viewForm)
.get('/requestForms',isAuthorized, controller.requestFormsCount)
.put('/updateForm/:id', isAuthorized,controller.updateForm)
.delete("/deleteForm/:id",isAuthorized,controller.deleteForm)

    

export default router




