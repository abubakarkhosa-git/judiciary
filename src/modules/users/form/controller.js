
import Form from "./model";
import validationForm from "./validation";



export const addForm = async (req, res, next) => {
  return res.send("Success")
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

export const viewForm = async (req, res, next) => {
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

export const requestFormsCount = async (req, res, next) => {
  try {
    const formsCount = await Form.countDocuments({ isDisable: false }); // Count documents where isDisable is false
    res.status(200).json({ count: formsCount });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateForm = async (req, res, next) => {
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



export const deleteForm = async (req, res, next) => {
    const { id } = req.params;
    try {
    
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
export default {
  addForm,
  viewForm,
  requestFormsCount,
  updateForm,
  deleteForm

}