import Document from './model.js'

export const uploadSingle=async (file) =>{
  const document=new Document({
    filename:file.filename,
    originalname:file.originalname,
    path: file.path,
    size: file.size
  })
  return await document.save()
}

export const uploadMultiple=async(files)=>{
    const documents=files.map(file=>({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      size: file.size
    }))
    return await Document.insertMany(documents)
  
}



export const getAllDocuments=async()=>{
  return await Document.find()
}


export const getDocuments=async()=>{
  return await Document.findById(id)
}


export const deleteSingle=async(id)=>{
  const document=await Document.findById(id)
  document.isDisable= true;
  await document.save()
  return document
}


export const deleteMultiple=async(ids)=>{
  const document=await Document.find({ _id: { $in: ids } })
  document.isDisable=true;
  await document.save()
  return document
}
