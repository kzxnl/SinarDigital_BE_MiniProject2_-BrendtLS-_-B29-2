module.exports = {
  success: (res, data, message = 'success') => {
    return res.json({ message, data });
  },
  error: (res, err, status = 500) => {
    return res.status(status).json({ message: err.message || 'error' });
  }
};
