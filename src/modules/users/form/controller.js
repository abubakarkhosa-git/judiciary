const Form = require('./model');
const multer = require('multer');
const path=require('path')
const fs=require('fs')
const validationForm=require('./validation')


// const uploadFolder = path.resolve(__dirname, '../uploads');

// const ensureDirExists = (dir) => {
//     if (!fs.existsSync(dir)) {
//         fs.mkdirSync(dir, { recursive: true });
//     }
// };

// ensureDirExists(uploadFolder);
// ensureDirExists(path.join(uploadFolder, 'images'));
// ensureDirExists(path.join(uploadFolder, 'documents'));

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         let uploadPath = uploadFolder;
//         if (file.mimetype === 'image/jpeg') {
//             uploadPath = path.join(uploadFolder, 'images');
//         } else if (file.mimetype === 'application/pdf') {
//             uploadPath = path.join(uploadFolder, 'documents');
//         }
//         console.log('Uploading to:', uploadPath);
//         cb(null, uploadPath);
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + '-' + file.originalname);
//     }
// });

// const upload = multer({ storage });


// exports.addForm = async (req, res, next) => {
    
//       // upload.single('uploadDoc')(req, res, async (err) => {
//       //   if (err instanceof multer.MulterError) {
//       //     return res.status(400).json({ error: err.message });
//       //   } else if (err) {
//       //     return res.status(500).json({ error: err.message });
//       //   }
  
//       //   if (!req.file) {
//       //     return res.status(400).json({ error: 'No file uploaded' });
//       //   }
  
     
//       //   const filePath = `/uploads/${req.file.filename}`;
  
      
//       //   req.body.uploadDoc = filePath;
//       try {
//         const { error } = validationForm(req.body);
//       if (error) {
//         return res.status(400).json({ error: error.details[0].message });
//       }
//         const form = new Form(req.body);
  
//         const savedForm = await form.save();
  
       
//         res.status(201).json(savedForm);
      
//     } catch (error) {
      
//       res.status(400).json({ error: error.message });
//     }
//   };





exports.addForm = async (req, res, next) => {
  try {
    const { error } = validationForm(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const formSection = new Form(req.body);
    const savedFormSection = await formSection.save();

    res.status(201).json(savedFormSection);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}








exports.viewForm = async (req, res, next) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ error: 'Form not found' });
    }
    res.status(200).json(form);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.requestFormsCount = async (req, res, next) => {
  try {
    const formsCount = await Form.countDocuments({ isDisable: false }); // Count documents where isDisable is false
    res.status(200).json({ count: formsCount });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateForm = async (req, res, next) => {
  try {
    const formId = req.params.id;
    const { error } = validationForm(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const updatedFormSection = await Form.findByIdAndUpdate(formId, req.body, { new: true, runValidators: true });
    if (!updatedFormSection) {
      return res.status(404).json({ error: 'Form section not found' });
    }

    res.status(200).json(updatedFormSection);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// exports.updateForm = async (req, res, next) => {
//     const { id } = req.params;
//     try {
       
//         const form = await Form.findById(id);

//         if (!form) {
//             return res.status(404).json({ error: 'Form not found' });
//         }
//         const { error } = validationForm(req.body);
//         if (error) {
//           return res.status(400).json({ error: error.details[0].message });
//         }
//         Object.assign(form, req.body);
//         form.formType = req.body.formType;
//         form.probateRegistry = req.body.probateRegistry;
//         form.firstName = req.body.firstName;
//         form.lastName = req.body.lastName;
//         form.deceasedGender = req.body.deceasedGender;
//         form.deceasedAddress = req.body.deceasedAddress;
//         form.natureOfGrant = req.body.natureOfGrant;
//         form.noOfApplicant = req.body.noOfApplicant;
//         form.applicants = req.body.applicants;
//         form.executorRenounced = req.body.executorRenounced;
//         form.stateOfValue = req.body.stateOfValue;
//         form.affidavitOfAttesting = req.body.affidavitOfAttesting;
//         form.uploadDoc = req.body.uploadDoc;

//         const updatedForm = await form.save();

   
//         res.status(200).json(updatedForm);
//     } catch (error) {
   
//         res.status(400).json({ error: error.message });
//     }
// };

exports.deleteForm = async (req, res, next) => {
    const { id } = req.params;
    try {
    
        // const deletedForm = await Form.findByIdAndDelete(id);

  
        // if (!deletedForm) {
        //     return res.status(404).json({ error: 'Form not found' });
        // }

        const form =await Form.findById(id)
        if (!form) {
              return res.status(404).json({ error: 'Form not found' });
          }
          form.isDisable= true;
         await form.save()

        
        res.status(200).json({ message: 'Form deleted successfully' });
    } catch (error) {
      
        res.status(400).json({ error: error.message });
    }
};