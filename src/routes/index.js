import express from 'express'
import roles from '../modules/users/roles-permissions/router.js'
import form  from "../modules/users/form/router.js"
import users from '../modules/users/router.js'
import adminRoutes from "../modules/admin/router.js"
import uploadRoutes from "../modules/users/Upload/router.js"

export default (app) => {
    const apiV1Router = express.Router()
    apiV1Router.use('/users', users)
    // apiV1Router.use('/users', roles)
    apiV1Router.use('/users', form)
    apiV1Router.use('/admin', adminRoutes);
    apiV1Router.use('/upload', uploadRoutes);


    app.use('/api/v1', apiV1Router)
}
