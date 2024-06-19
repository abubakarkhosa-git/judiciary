// import express from 'express';

// import isAuthorized from '../middleware/auth';
// import isAdmin from '../middleware/isAdmin';








import { Router } from 'express'
import controller from './controller.js'

import isAdmin from "../../middleware/isAdmin.js"
import isAuthorized from '../../middleware/auth.js'
const router = Router()

router

.post('/forms/feedback', isAuthorized,isAdmin,controller.addFeedback)
.get('/forms/request', isAuthorized, isAdmin, controller.getFormRequests)
.post('/forms/status', isAuthorized, isAdmin, controller.updateFormStatus)
// New
.get('/forms/totalFormsReceived', isAuthorized, isAdmin,   controller.getTotalFormsReceived)
.get('/forms/formsApprovedPercentage', controller.getFormsApprovedPercentage)
.get('/forms/formsPendingPercentage', isAuthorized , isAdmin, controller.getFormsPendingPercentage)


export default router;




