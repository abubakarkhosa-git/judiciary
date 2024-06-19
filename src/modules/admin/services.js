export const generateFormNumber = (form) => {
    const createdAt = new Date(form.createdAt);  // Convert to Date object
    const year = createdAt.getFullYear();  // Extract the year
    const sequenceNumber = form._id.toString().slice(-4);  // Use the last 4 digits of the _id as a sequence number
    return `${year}/CLE/GEN/${sequenceNumber}`;
  };