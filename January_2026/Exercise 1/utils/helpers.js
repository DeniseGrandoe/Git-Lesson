// Utility functions to reduce code duplication

// Common error handler
const handleError = (res, statusCode, message, error = null) => {
  res.status(statusCode).json({
    success: false,
    message,
    ...(error && { error: error.message })
  });
};

// Common success handler
const handleSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    ...data
  });
};

// Validate required fields
const validateFields = (data, requiredFields) => {
  const missing = requiredFields.filter(field => !data[field]);
  return missing.length === 0 ? null : `Required fields: ${missing.join(', ')}`;
};

// Find by ID helper
const findById = (array, id) => array.find(item => item.id === parseInt(id));

// Find index by ID helper
const findIndexById = (array, id) => array.findIndex(item => item.id === parseInt(id));

// Wrap async routes with error handling
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  handleError,
  handleSuccess,
  validateFields,
  findById,
  findIndexById,
  asyncHandler
};
