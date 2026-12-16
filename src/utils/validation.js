const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Email is not valid';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  }

  return errors;
}

export function validateRegister(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Email is not valid';
  }

  // password has more than one rule
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (!/\d/.test(values.password)) {
    errors.password = 'Password must contain at least one number';
  }

  if (!values.rePassword) {
    errors.rePassword = 'Please repeat your password';
  } else if (values.rePassword !== values.password) {
    errors.rePassword = 'Passwords do not match';
  }

  return errors;
}
