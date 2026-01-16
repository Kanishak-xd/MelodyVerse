export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // At least 6 characters, one uppercase, one lowercase, one number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
  return passwordRegex.test(password);
};

export const getPasswordStrength = (password) => {
  if (password.length < 6) return 'weak';
  if (password.length < 8) return 'medium';
  if (validatePassword(password)) return 'strong';
  return 'medium';
};

export const sanitizeInput = (input) => {
  return input.trim().replace(/[<>]/g, '');
};
