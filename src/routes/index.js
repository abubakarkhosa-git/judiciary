import express from 'express'
<<<<<<< HEAD
import roles from '../modules/users/roles-permissions/router.js'
import form from "../modules/users/form/router.js"
import users from '../modules/users/router.js'

=======
import form from "../modules/users/form/router.js"
import roles from '../modules/users/roles-permissions/router.js'
import users from '../modules/users/router.js'
>>>>>>> khosa-dev
export default (app) => {
    const apiV1Router = express.Router()
    apiV1Router.use('/users', users)
    apiV1Router.use('/users', roles)
    apiV1Router.use('/users', form)
    app.use('/api/v1', apiV1Router)
}
