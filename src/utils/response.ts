export const successResponse = (res, data, message = 'Success') => {
  return res.status(200).json({ message, data });
};

export const errorResponse = (res, error, code = 500) => {
  return res.status(code).json({ error: error.message || 'Internal Server Error' });
};