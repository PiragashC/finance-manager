const validateRequest = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    res.status(400);
    const errorMessage = error.details.map((details) => details.message).join(', ');
    throw new Error(`Validation Error: ${errorMessage}`);
  }
  next();
};

module.exports = validateRequest;
