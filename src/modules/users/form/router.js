const express = require('express');
const { addForm, viewForm, requestFormsCount,updateForm,deleteForm } = require('./controller');

const router = express.Router();

router.post('/addForm', addForm);
router.get('/viewForm/:id', viewForm);
router.get('/requestForms', requestFormsCount);
router.put('/updateForm/:id', updateForm)
router.delete("/deleteForm/:id", deleteForm)

module.exports = router;
